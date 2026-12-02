import { describe, it, expect } from "vitest";
import { createDb } from "../src/db/index";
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

  it.each(["agents", "ailments", "agent_ailments", "therapies", "ailment_therapies", "appointments"])(
    "创建 %s 表",
    (table) => {
      const db = freshDb();
      const row = db
        .prepare(
          "SELECT name FROM sqlite_master WHERE type='table' AND name=?"
        )
        .get(table);
      expect(row).toBeDefined();
    }
  );
});

describe("示例数据", () => {
  it("智能体和病症各不少于 5 条", () => {
    const db = freshDb();
    seed(db);
    const agents = db.prepare("SELECT COUNT(*) as count FROM agents").get() as {
      count: number;
    };
    const ailments = db
      .prepare("SELECT COUNT(*) as count FROM ailments")
      .get() as { count: number };
    expect(agents.count).toBeGreaterThanOrEqual(5);
    expect(ailments.count).toBeGreaterThanOrEqual(5);
  });

  it("创建智能体—病症和病症—疗法关联", () => {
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
  });

  it("疗法和预约数据充足", () => {
    const db = freshDb();
    seed(db);
    const therapies = db
      .prepare("SELECT COUNT(*) as count FROM therapies")
      .get() as { count: number };
    const appointments = db
      .prepare("SELECT COUNT(*) as count FROM appointments")
      .get() as { count: number };
    expect(therapies.count).toBeGreaterThanOrEqual(5);
    expect(appointments.count).toBeGreaterThanOrEqual(2);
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
