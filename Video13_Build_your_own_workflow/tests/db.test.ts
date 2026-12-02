import { describe, it, expect } from "vitest";
import { createDb, getAllFeedback, createFeedback } from "../src/db/index";
import { migrate } from "../src/db/migrate";
import { seed } from "../src/db/seed";

function freshDb() {
  const db = createDb(":memory:");
  migrate(db);
  return db;
}

describe("迁移", () => {
  it("可在新数据库上运行", () => {
    expect(() => freshDb()).not.toThrow();
  });

  it("重复运行不会报错", () => {
    const db = freshDb();
    expect(() => migrate(db)).not.toThrow();
  });

  it.each([
    "agents",
    "ailments",
    "agent_ailments",
    "therapies",
    "ailment_therapies",
    "appointments",
    "feedback",
  ])("创建 %s 表", (table) => {
    const db = freshDb();
    const row = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?")
      .get(table);
    expect(row).toBeDefined();
  });
});

describe("示例数据", () => {
  it("写入智能体、病症、疗法和预约", () => {
    const db = freshDb();
    seed(db);
    const count = (table: string) =>
      (
        db.prepare(`SELECT COUNT(*) as count FROM ${table}`).get() as {
          count: number;
        }
      ).count;
    expect(count("agents")).toBeGreaterThanOrEqual(5);
    expect(count("ailments")).toBeGreaterThanOrEqual(5);
    expect(count("therapies")).toBeGreaterThanOrEqual(5);
    expect(count("appointments")).toBeGreaterThanOrEqual(2);
  });

  it("创建关联和反馈记录", () => {
    const db = freshDb();
    seed(db);
    const agentLinks = db
      .prepare("SELECT COUNT(*) as count FROM agent_ailments")
      .get() as { count: number };
    const therapyLinks = db
      .prepare("SELECT COUNT(*) as count FROM ailment_therapies")
      .get() as { count: number };
    expect(agentLinks.count).toBeGreaterThan(0);
    expect(therapyLinks.count).toBeGreaterThan(0);
    expect(getAllFeedback(db).length).toBeGreaterThanOrEqual(1);
  });

  it("重复写入不会产生重复记录", () => {
    const db = freshDb();
    seed(db);
    const count = () =>
      (
        db.prepare("SELECT COUNT(*) as count FROM agents").get() as {
          count: number;
        }
      ).count;
    const first = count();
    seed(db);
    expect(count()).toBe(first);
  });
});

describe("反馈数据", () => {
  it("创建并返回带 ID 和时间的中文反馈", () => {
    const db = freshDb();
    const feedback = createFeedback(db, {
      name: "测试智能体-1",
      email: null,
      message: "经过了完整测试。",
      rating: 4,
    });
    expect(feedback.id).toBeGreaterThan(0);
    expect(feedback.message).toBe("经过了完整测试。");
    expect(feedback.created_at).toBeDefined();
  });

  it("保存可选邮箱", () => {
    const db = freshDb();
    const feedback = createFeedback(db, {
      name: "测试智能体-2",
      email: "test@clinic.ai",
      message: "带有邮箱。",
      rating: 3,
    });
    expect(feedback.email).toBe("test@clinic.ai");
  });

  it("按最新优先返回反馈", () => {
    const db = freshDb();
    createFeedback(db, {
      name: "第一条",
      email: null,
      message: "较早内容",
      rating: 1,
    });
    createFeedback(db, {
      name: "第二条",
      email: null,
      message: "较新内容",
      rating: 2,
    });
    expect(getAllFeedback(db)[0].name).toBe("第二条");
  });
});
