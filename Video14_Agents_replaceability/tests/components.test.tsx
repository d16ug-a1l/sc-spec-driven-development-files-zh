import { describe, it, expect } from "vitest";
import { Header } from "../src/components/Header";
import { Footer } from "../src/components/Footer";
import { Main } from "../src/components/Main";
import { Layout } from "../src/components/Layout";
import { FeedbackForm } from "../src/components/FeedbackForm";
import { FeedbackList } from "../src/components/FeedbackList";
import type { Feedback } from "../src/db/types";

describe("布局组件", () => {
  it("渲染包含中文导航和页脚的页面", () => {
    const html = Layout({ children: "页面内容" }).toString();
    expect(html).toContain('<html lang="zh-CN"');
    expect(html).toContain("<title>AgentClinic · AI 智能体诊所</title>");
    expect(html).toContain("智能体");
    expect(html).toContain("反馈");
    expect(html).toContain("页面内容");
    expect(html).toContain("<footer");
  });

  it("渲染可访问的主内容区", () => {
    const html = Main({ children: "你好，世界" }).toString();
    expect(html).toContain('aria-label="主要内容"');
    expect(html).toContain("你好，世界");
  });

  it("页头链接首页，页脚显示当前年份", () => {
    expect(Header({}).toString()).toContain('href="/"');
    expect(Footer({}).toString()).toContain(String(new Date().getFullYear()));
  });
});

describe("FeedbackForm", () => {
  it("渲染全部四个字段和中文标签", () => {
    const html = FeedbackForm({}).toString();
    expect(html).toContain('name="name"');
    expect(html).toContain('name="email"');
    expect(html).toContain('name="message"');
    expect(html).toContain('name="rating"');
    expect(html).toContain("智能体 ID");
    expect(html).toContain("本次治疗评分");
  });

  it("提交到 /feedback", () => {
    const html = FeedbackForm({}).toString();
    expect(html).toContain('action="/feedback"');
    expect(html).toContain('method="post"');
  });

  it("显示传入的中文错误", () => {
    const html = FeedbackForm({
      errors: { name: "请输入智能体 ID。" },
    }).toString();
    expect(html).toContain("请输入智能体 ID。");
  });
});

describe("FeedbackList", () => {
  const sampleItem: Feedback = {
    id: 1,
    name: "测试智能体-1",
    email: null,
    message: "非常有帮助。",
    rating: 5,
    created_at: "2026-04-06 12:00:00",
  };

  it("渲染反馈内容", () => {
    const html = FeedbackList({ items: [sampleItem] }).toString();
    expect(html).toContain("测试智能体-1");
    expect(html).toContain("非常有帮助。");
    expect(html).toContain("5");
  });

  it("空数组时显示中文空状态", () => {
    const html = FeedbackList({ items: [] }).toString();
    expect(html).toContain("还没有反馈");
  });
});
