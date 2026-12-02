# 技术栈

## 语言与运行时

- **TypeScript 5.5**：严格模式，通过 `tsc` 编译
- **Node.js**：使用 `@hono/node-server` 运行
- **tsx**：通过 `tsx watch` 直接运行 TypeScript

## 后端与 API

- **Hono 4.x**：轻量、高性能 Web 框架
  - 路由位于 `src/routes/`
  - 中间件位于 `src/middleware/`
  - 不额外引入 REST/GraphQL/tRPC 抽象

## 前端

- **Hono JSX**：服务端渲染 `.tsx` 组件，不使用客户端框架
  - 组件位于 `src/components/`，页面位于 `src/pages/`
  - 不进行 hydration，也不向浏览器发送 JavaScript 包
- **原生 CSS**：单一样式表 `static/style.css`

## 数据库与持久化

- 使用 **SQLite**（通过 `better-sqlite3`）持久化数据
- 数据库文件为 `agentclinic.db`
- 迁移由 `src/db/migrate.ts` 管理，不使用 ORM
- 示例数据由 `src/db/seed.ts` 和 `npm run seed` 写入
- 类型定义位于 `src/db/types.ts`

## 测试

- **Vitest 4.x**
  - `tests/app.test.tsx`：路由与集成测试
  - `tests/components.test.tsx`：组件渲染测试
  - `tests/db.test.ts`：数据库测试
  - 通过 `npm test` 运行

## 工具

- `npm run build`：编译
- `npm run typecheck`：仅类型检查
- `npm run dev`：监听模式开发服务器
- 当前未配置 linter 或 formatter

## 待改进事项

- 可考虑加入 ESLint 和 Prettier
- 直接使用 SQL 是为了教学清晰；未来可评估 Drizzle/Kysely
- 尚未定义 CI 流水线
- 如需渐进增强，可考虑 HTMX
