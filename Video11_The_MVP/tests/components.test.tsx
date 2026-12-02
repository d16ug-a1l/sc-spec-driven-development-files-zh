import { describe, it, expect } from "vitest";
import { Header } from "../src/components/Header";
import { Footer } from "../src/components/Footer";
import { Main } from "../src/components/Main";
import { Layout } from "../src/components/Layout";

describe("Header", () => {
  it("渲染页头元素", () => {
    const html = Header({}).toString();
    expect(html).toContain("<header");
  });

  it("链接到首页", () => {
    const html = Header({}).toString();
    expect(html).toContain('href="/"');
  });

  it("显示站点名称", () => {
    const html = Header({}).toString();
    expect(html).toContain("AgentClinic");
  });
});

describe("Footer", () => {
  it("渲染页脚元素", () => {
    const html = Footer({}).toString();
    expect(html).toContain("<footer");
  });

  it("显示当前年份", () => {
    const html = Footer({}).toString();
    expect(html).toContain(String(new Date().getFullYear()));
  });

  it("显示站点名称", () => {
    const html = Footer({}).toString();
    expect(html).toContain("AgentClinic");
  });
});

describe("Main", () => {
  it("渲染主内容元素", () => {
    const html = Main({ children: "内容" }).toString();
    expect(html).toContain("<main");
  });

  it("渲染子内容", () => {
    const html = Main({ children: "你好，世界" }).toString();
    expect(html).toContain("你好，世界");
  });
});

describe("Layout", () => {
  it("渲染带语言属性的 HTML 元素", () => {
    const html = Layout({ children: "" }).toString();
    expect(html).toContain('<html lang="zh-CN"');
  });

  it("包含页面标题", () => {
    const html = Layout({ children: "" }).toString();
    expect(html).toContain("<title>AgentClinic · AI 智能体诊所</title>");
  });

  it("链接样式表", () => {
    const html = Layout({ children: "" }).toString();
    expect(html).toContain('href="/static/style.css"');
  });

  it("渲染子内容", () => {
    const html = Layout({ children: "页面内容" }).toString();
    expect(html).toContain("页面内容");
  });

  it("包含页头和页脚", () => {
    const html = Layout({ children: "" }).toString();
    expect(html).toContain("<header");
    expect(html).toContain("<footer");
  });

  it("包含响应式 viewport 元标签", () => {
    const html = Layout({ children: "" }).toString();
    expect(html).toContain('name="viewport"');
    expect(html).toContain("width=device-width");
  });
});
