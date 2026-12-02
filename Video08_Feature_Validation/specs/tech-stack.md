# 技术栈

AgentClinic 是一个服务端 TypeScript 应用。所有内容都在服务器渲染，浏览器只接收普通 HTML，既可靠又美观。

## 核心技术

| 层次 | 选择 | 理由 |
|---|---|---|
| 语言 | TypeScript | 端到端类型安全，满足 Mary 的要求 |
| 运行时 | Node.js | 稳定、支持完善、生态丰富 |
| 服务端框架 | **Hono** | 轻量、TypeScript 优先、速度快、开发体验好，路由和中间件直观 |
| 模板 | Hono JSX（服务端） | 无需承担 React 运行时开销，组件就是函数 |
| CSS | 原生 CSS + CSS 自定义属性 | 无需构建步骤，同时满足 Steve 对现代界面的要求 |

## 为什么选择 Hono

相比 Express/Fastify，本项目选择 [Hono](https://hono.dev)，原因包括：

- 原生支持 TypeScript，无需额外配置
- 内置服务端 HTML 的 JSX 渲染器
- 中间件模型简单且易于组合
- 可运行于 Node、Deno、Bun 和边缘运行时

## 数据

- 使用 **SQLite**（通过 `better-sqlite3`）支持本地开发和早期生产环境：简单、嵌入式、无需基础设施
- 使用原生 SQL 文件管理迁移，初期不引入 ORM

## 测试

- **Vitest**：快速、原生支持 TypeScript，并与其余技术栈兼容

## 工具

- `tsx`：开发时直接运行 TypeScript，无需构建
- `tsc`：生产构建
- `prettier`：格式化

## 不采用的方案

- 不使用 React、Vue 或 Svelte；服务端渲染让技术栈更简单
- 不使用 ORM；在当前规模下 SQL 足够
- 暂不使用 Docker；留待后续阶段考虑
