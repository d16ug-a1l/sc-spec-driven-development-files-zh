# 第一阶段需求——Hello Hono

## 范围

安装并配置 Hono 与 `tsx` 开发服务器，提供单个 `/` 路由，通过 Hono JSX 渲染最小 HTML 首页，并确认 TypeScript 类型可端到端工作。

## 不在范围内

- 不实现共享布局或导航（第二阶段）
- 本阶段不编写 Vitest 测试；框架安装后从第二阶段开始测试
- 不实现数据库或额外路由
- 不建立 CI/CD

## 决策

### 固定 Hono 版本

在 `package.json` 中记录精确版本，例如 `"hono": "4.x.y"`，不得静默升级。

### 启用严格 TypeScript

`tsconfig.json` 必须包含 `"strict": true`，从第一次提交起执行。

### 移动优先响应式设计

所有 CSS 必须移动优先：基础样式面向小屏，`min-width` 媒体查询增强大屏。间距和颜色使用 CSS 自定义属性，布局必须包含 `<meta name="viewport">`。该基线适用于后续所有阶段。

## 背景

本阶段验证 Node、TypeScript、Hono 和开发循环。首页应包含 `AgentClinic` 标题和简短标语，并由 Hono JSX 渲染 HTML。

## 利益相关者备注

- **Mary**：需要端到端 TypeScript 支持。
- **Steve**：需要现代浏览器中的响应式设计，本阶段起通过移动优先 CSS 和 viewport 元标签满足。
