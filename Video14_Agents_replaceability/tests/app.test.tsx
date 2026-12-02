import { describe, it, expect, beforeAll, vi } from "vitest";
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
  it("返回中文首页和布局地标", async () => {
    const res = await app.request("/");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(html).toContain("<h1>AgentClinic</h1>");
    expect(html).toContain("让 AI 智能体获得疗愈的地方。");
    expect(html).toContain("<header");
    expect(html).toContain("<main");
    expect(html).toContain("<footer");
  });
});

describe("GET /agents", () => {
  it("列出中文示例智能体及状态", async () => {
    const res = await app.request("/agents");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("巴塞洛缪-47B");
    expect(html).toContain("就诊中");
  });
});

describe("GET /agents/:id", () => {
  it("显示智能体详情、中文病症和预约入口", async () => {
    const res = await app.request("/agents/1");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("巴塞洛缪-47B");
    expect(html).toContain("上下文窗口幽闭恐惧");
    expect(html).toContain("/agents/1/appointments/new");
  });

  it("不存在的智能体返回 404", async () => {
    const res = await app.request("/agents/999");
    expect(res.status).toBe(404);
  });
});

describe("目录页面", () => {
  it("列出中文病症", async () => {
    const res = await app.request("/ailments");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("提示词疲劳");
  });

  it("列出中文疗法", async () => {
    const res = await app.request("/therapies");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("提示词减量治疗");
  });
});

describe("预约", () => {
  it("预约表单包含预期字段", async () => {
    const res = await app.request("/agents/1/appointments/new");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("<form");
    expect(html).toContain('name="therapist_name"');
    expect(html).toContain('name="date"');
    expect(html).toContain('name="time"');
  });

  it("合法提交后跳转到确认页", async () => {
    const formData = new FormData();
    formData.append("therapist_name", "测试医生");
    formData.append("date", "2099-12-31");
    formData.append("time", "10:00");
    const res = await app.request("/agents/1/appointments", {
      method: "POST",
      body: formData,
    });
    expect(res.status).toBe(302);
    expect(res.headers.get("Location")).toMatch(/\/agents\/1\/appointments\/\d+/);
  });

  it("缺少字段时显示中文错误", async () => {
    const formData = new FormData();
    const res = await app.request("/agents/1/appointments", {
      method: "POST",
      body: formData,
    });
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("请输入治疗师姓名");
    expect(html).toContain("请选择日期");
    expect(html).toContain("请选择时间");
  });

  it("过去的日期返回中文错误", async () => {
    const formData = new FormData();
    formData.append("therapist_name", "测试医生");
    formData.append("date", "1999-01-01");
    formData.append("time", "10:00");
    const res = await app.request("/agents/1/appointments", {
      method: "POST",
      body: formData,
    });
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("晚于当前时间");
  });

  it("确认页显示预约详情和中文状态", async () => {
    const formData = new FormData();
    formData.append("therapist_name", "确认医生");
    formData.append("date", "2099-06-15");
    formData.append("time", "14:00");
    const postRes = await app.request("/agents/1/appointments", {
      method: "POST",
      body: formData,
    });
    const res = await app.request(postRes.headers.get("Location")!);
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("确认医生");
    expect(html).toContain("巴塞洛缪-47B");
    expect(html).toContain("待确认");
  });

  it("移除治疗师姓名中的 HTML 标签", async () => {
    const formData = new FormData();
    formData.append("therapist_name", "<script>alert(1)</script>安全医生");
    formData.append("date", "2099-11-30");
    formData.append("time", "09:00");
    const postRes = await app.request("/agents/1/appointments", {
      method: "POST",
      body: formData,
    });
    const res = await app.request(postRes.headers.get("Location")!);
    const html = await res.text();
    expect(postRes.status).toBe(302);
    expect(html).not.toContain("<script>");
    expect(html).toContain("安全医生");
  });
});

describe("GET /dashboard", () => {
  it("显示中文统计和智能体列表", async () => {
    const res = await app.request("/dashboard");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("员工工作台");
    expect(html).toContain("智能体总数");
    expect(html).toContain("待处理预约");
    expect(html).toContain("进行中的病症");
    expect(html).toContain("巴塞洛缪-47B");
  });
});

describe("反馈", () => {
  it("页面包含表单和示例反馈", async () => {
    const res = await app.request("/feedback");
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain("<form");
    expect(html).toContain('name="message"');
    expect(html).toContain("巴塞洛缪-47B");
  });

  it("合法提交后跳回反馈页", async () => {
    const formData = new FormData();
    formData.append("name", "测试智能体-99");
    formData.append("message", "这家诊所帮助很大。");
    formData.append("rating", "5");
    const res = await app.request("/feedback", {
      method: "POST",
      body: formData,
    });
    expect(res.status).toBe(302);
    expect(res.headers.get("Location")).toBe("/feedback");
  });

  it("缺少名称时返回中文错误", async () => {
    const formData = new FormData();
    formData.append("message", "没有填写名称。");
    formData.append("rating", "3");
    const res = await app.request("/feedback", {
      method: "POST",
      body: formData,
    });
    const html = await res.text();
    expect(res.status).toBe(400);
    expect(html).toContain("请输入智能体 ID");
  });

  it("评分超出范围时返回 400", async () => {
    const formData = new FormData();
    formData.append("name", "测试智能体-99");
    formData.append("message", "合法内容。");
    formData.append("rating", "9");
    const res = await app.request("/feedback", {
      method: "POST",
      body: formData,
    });
    expect(res.status).toBe(400);
  });
});

describe("404 与日志", () => {
  it("未知路由返回中文 404 页面", async () => {
    const res = await app.request("/nonexistent-route");
    const html = await res.text();
    expect(res.status).toBe(404);
    expect(html).toContain("页面不存在");
    expect(html).toContain("<header");
  });

  it("为每个请求输出日志", async () => {
    const logs: string[] = [];
    const spy = vi
      .spyOn(console, "log")
      .mockImplementation((...args) => logs.push(args.join(" ")));
    await app.request("/");
    spy.mockRestore();
    expect(logs.some((line) => line.includes("GET") && line.includes("/"))).toBe(
      true
    );
  });
});
