# 第一阶段计划——Hello Hono

## 任务组 1——项目配置

1. 安装 `hono`，固定精确版本，不使用 `^` 前缀
2. 将 `tsx` 安装为开发依赖
3. 确认 `tsconfig.json` 设置了 `"strict": true`，并采用适合 Node 的 `target`/`module`

## 任务组 2——应用入口

4. 用最小 Hono 应用替换 `src/index.ts` 中的占位代码
5. 添加单个 `GET /` 路由，返回 `"AgentClinic is open for business"`
6. 调用 `serve()` 绑定端口，默认 3000

## 任务组 3——开发脚本

7. 在 `package.json` 中添加 `"dev": "tsx src/index.ts"`（或 `tsx watch`）
8. 添加 `"typecheck": "tsc --noEmit"`

## 任务组 4——首页

9. 在 `src/pages/Home.tsx` 创建 Hono JSX 首页组件
10. 页面渲染包含 `AgentClinic` 的 `<h1>` 和简短标语
11. 更新 `GET /`，让它返回 JSX 渲染结果，而不是普通字符串

## 任务组 5——布局组件

12. 创建 `src/components/Layout.tsx` 作为页面外壳，并从独立文件导入 `<Header>`、`<Main>`、`<Footer>`
13. 分别创建 `Header.tsx`、`Main.tsx` 和 `Footer.tsx`
14. 在 `<head>` 中链接 `/static/style.css`
15. 创建移动优先的基础样式：用 CSS 自定义属性管理间距和颜色，并为较大视口添加 `min-width` 媒体查询
16. 使用 `@hono/node-server/serve-static` 提供 `static/` 目录
17. 让 `Home.tsx` 使用 `<Layout>`，并将内容放入 `<Main>`

## 任务组 6——验证

18. 运行 `npm run typecheck`，必须以 0 状态退出
19. 运行 `npm run dev`，确认 `curl localhost:3000` 返回包含标题的 HTML
20. 确认 `curl localhost:3000/static/style.css` 返回 CSS 文件
21. 运行 `npm test`，必须以 0 状态退出；此时不要求已有测试文件
