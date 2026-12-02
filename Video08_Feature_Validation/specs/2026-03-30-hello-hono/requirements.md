# 第一阶段需求——Hello Hono

## 范围

安装并配置 Hono 与 `tsx` 开发服务器，提供单个 `/` 路由，通过 Hono JSX 渲染最小 HTML 首页，并确认 TypeScript 类型可端到端工作。

## 不在范围内

- 不实现共享布局或导航（第二阶段）
- 不配置测试框架（Vitest 留到后续阶段）
- 不实现数据库或额外路由
- 不建立 CI/CD

## 决策

### 固定 Hono 版本

在 `package.json` 中记录精确的 Hono 版本，不加范围前缀，例如 `"hono": "4.x.y"`。后续阶段不得未经评审就静默升级。

### 启用严格 TypeScript

`tsconfig.json` 必须包含 `"strict": true`。从第一次提交起就执行这一要求，避免代码中积累宽松类型。

## 背景

本阶段用于验证基础链路：Node 能运行 TypeScript，Hono 能返回响应，开发循环可用。除此之外不增加功能。

首页应渲染包含 `AgentClinic` 的 `<h1>` 和体现使命的简短标语。路由返回 HTML，而不是普通字符串；渲染由 Hono JSX 完成。这是开发者克隆并运行项目后看到的第一个页面。

## 利益相关者备注

- **Mary** 需要端到端 TypeScript：由 `strict: true` 和成功执行 `tsc --noEmit` 满足。
- **Steve** 本阶段尚无可执行要求；本阶段只搭建基础管道。
