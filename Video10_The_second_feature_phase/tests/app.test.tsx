import { describe, it, expect } from "vitest";
import app from "../src/app";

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
});
