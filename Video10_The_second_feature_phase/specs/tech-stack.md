# 技术栈

AgentClinic 是一个服务端 TypeScript 应用。所有内容都在服务器渲染，浏览器只接收普通 HTML。

## 核心技术

| 层次 | 选择 | 理由 |
|---|---|---|
| 语言 | TypeScript | 端到端类型安全，满足 Mary 的要求 |
| 运行时 | Node.js | 稳定、支持完善、生态丰富 |
| 服务端框架 | **Hono** | 轻量、TypeScript 优先、开发体验好 |
| 模板 | Hono JSX（服务端） | 组件就是函数，无需 React |
| CSS | 原生 CSS + CSS 自定义属性 | 无构建步骤，采用移动优先响应式布局 |

## 为什么选择 Hono

- 原生 TypeScript 支持，无需额外配置
- 内置服务端 JSX 渲染器
- 中间件简单且可组合
- 可跨 Node、Deno、Bun 和边缘运行时

## 数据

- 使用 **SQLite**（通过 `better-sqlite3`）：简单、嵌入式、无需基础设施
- 使用原生 SQL 文件管理迁移，初期不引入 ORM

## 测试

- **Vitest**：快速且原生支持 TypeScript
- 测试可以放在源码旁，或统一放在 `tests/` 目录
- 通过 `npm test` 运行，合并前必须通过 CI

## 工具

- `tsx` 用于开发，`tsc` 用于生产构建，`prettier` 用于格式化

## CSS 策略

所有 CSS 采用移动优先：基础样式面向小屏，`min-width` 媒体查询逐步增强大屏。CSS 自定义属性统一管理间距、颜色和尺寸；应用只需加载一份平面样式表，无 CSS 框架或构建步骤。

## 不采用的方案

- 不使用 React、Vue 或 Svelte
- 不使用 ORM
- 暂不使用 Docker
