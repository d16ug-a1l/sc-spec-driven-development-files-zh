import { describe, it, expect, beforeAll } from "vitest";
import { createDb } from "../src/db/index";
import { migrate } from "../src/db/migrate";
import { seed } from "../src/db/seed";
import { createApp } from "../src/app";

let app: ReturnType<typeof createApp>;

beforeAll(() => {
  const db = createDb(":memory:");
  migrate(db);
  seed(db);
  app = createApp(db);
});

describe("GET /", () => {
  it("返回 200 OK", async () => {
    const res = await app.request("/");
    expect(res.status).toBe(200);
  });

  it("返回 HTML 内容类型", async () => {
    const res = await app.request("/");
    expect(res.headers.get("content-type")).toContain("text/html");
  });

  it("包含 AgentClinic 标题", async () => {
    const res = await app.request("/");
    const html = await res.text();
    expect(html).toContain("<h1>AgentClinic</h1>");
  });

  it("包含中文标语", async () => {
    const res = await app.request("/");
    const html = await res.text();
    expect(html).toContain("让 AI 智能体获得疗愈的地方。");
  });

  it("链接样式表", async () => {
    const res = await app.request("/");
    const html = await res.text();
    expect(html).toContain('href="/static/style.css"');
  });

  it("包含布局地标", async () => {
    const res = await app.request("/");
    const html = await res.text();
    expect(html).toContain("<header");
    expect(html).toContain("<main");
    expect(html).toContain("<footer");
  });
});

describe("GET /agents", () => {
  it("返回 200", async () => {
    const res = await app.request("/agents");
    expect(res.status).toBe(200);
  });

  it("列出智能体名称", async () => {
    const res = await app.request("/agents");
    const html = await res.text();
    expect(html).toContain("巴塞洛缪-47B");
  });
});

describe("GET /agents/:id", () => {
  it("已知智能体返回 200", async () => {
    const res = await app.request("/agents/1");
    expect(res.status).toBe(200);
  });

  it("显示智能体名称和病症", async () => {
    const res = await app.request("/agents/1");
    const html = await res.text();
    expect(html).toContain("巴塞洛缪-47B");
    expect(html).toContain("上下文窗口幽闭恐惧");
  });

  it("不存在的智能体返回 404", async () => {
    const res = await app.request("/agents/999");
    expect(res.status).toBe(404);
  });
});

describe("GET /ailments", () => {
  it("返回 200", async () => {
    const res = await app.request("/ailments");
    expect(res.status).toBe(200);
  });

  it("列出病症名称", async () => {
    const res = await app.request("/ailments");
    const html = await res.text();
    expect(html).toContain("提示词疲劳");
  });
});
