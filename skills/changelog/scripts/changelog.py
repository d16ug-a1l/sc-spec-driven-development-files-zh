#!/usr/bin/env python3
"""根据 Git 提交历史维护 CHANGELOG.md。"""

import subprocess
import sys
from collections import defaultdict
from datetime import datetime
from pathlib import Path


def git_log(since_date=None):
    """返回按日期分组、最新优先的提交：{日期: [标题, ...]}。"""
    cmd = ["git", "log", "--format=%ad|%s", "--date=short"]
    if since_date:
        cmd.append(f"--after={since_date}")
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    by_date = defaultdict(list)
    for line in result.stdout.strip().splitlines():
        if "|" in line:
            date, subject = line.split("|", 1)
            by_date[date.strip()].append(subject.strip())
    return by_date


def last_date_in_changelog(path):
    """返回找到的第一个 ## YYYY-MM-DD 日期标题，不存在时返回 None。"""
    for line in path.read_text().splitlines():
        if line.startswith("## "):
            candidate = line[3:].strip()
            try:
                datetime.strptime(candidate, "%Y-%m-%d")
                return candidate
            except ValueError:
                continue
    return None


def render_sections(by_date):
    lines = []
    for date in sorted(by_date, reverse=True):
        lines.append(f"\n## {date}\n")
        for subject in by_date[date]:
            lines.append(f"- {subject}\n")
    return lines


def main():
    changelog = Path("CHANGELOG.md")

    if not changelog.exists():
        by_date = git_log()
        if not by_date:
            print("没有找到提交，无需写入。")
            sys.exit(0)
        content = ["# 变更日志\n"] + render_sections(by_date)
        changelog.write_text("".join(content))
        total = sum(len(v) for v in by_date.values())
        print(f"已创建 CHANGELOG.md，共 {total} 条记录，覆盖 {len(by_date)} 个日期。")
    else:
        last = last_date_in_changelog(changelog)
        by_date = git_log(since_date=last)
        # --after 为排他条件；为稳妥起见，仍移除最后记录的日期
        by_date.pop(last, None)
        if not by_date:
            print("最后一条记录之后没有新提交，CHANGELOG.md 已是最新。")
            sys.exit(0)
        existing = changelog.read_text()
        lines = existing.splitlines(keepends=True)
        # 在标题行之后插入新章节
        insert_at = 1 if lines and lines[0].startswith("# ") else 0
        updated = "".join(lines[:insert_at] + render_sections(by_date) + lines[insert_at:])
        changelog.write_text(updated)
        total = sum(len(v) for v in by_date.values())
        print(f"已向 CHANGELOG.md 添加 {total} 条新记录。")


if __name__ == "__main__":
    main()
