# 计划——第二阶段：智能体与病症

以下任务组按实现顺序排列，每组都可独立评审。

## 任务组 1——共享布局

1. 安装 `@picocss/pico` 或引用 CDN，并在 `package.json` 中确认版本
2. 创建 `Layout.tsx`，接收 `title` 和 `children`，渲染完整的 HTML 外壳、导航和页脚，并链接 Pico 样式
3. 创建项目自定义样式表，并通过 Hono 静态中间件提供
4. 让现有 `/` 路由在 `Layout` 内渲染
5. 启动开发服务器，确认 Pico 基础样式、页头、导航和页脚可见

## 任务组 2——数据库初始化

6. 安装 `better-sqlite3` 和 `@types/better-sqlite3`
7. 创建数据库连接模块，打开或创建 `agentclinic.db`
8. 创建迁移模块，按文件名排序读取 `migrations/` 中的 SQL 文件，在事务中执行，并用 `_migrations` 表避免重复执行
9. 在服务器启动时调用迁移

## 任务组 3——智能体表与示例数据

10. 创建 `001_create_agents.sql`，定义 `id`、`name`、`model_type`、`status`、`created_at`
11. 创建种子脚本，用 `INSERT OR IGNORE` 写入 5–8 个虚构智能体
12. 通过 `npm run seed` 调用种子脚本

## 任务组 4——病症表与示例数据

13. 创建 `002_create_ailments.sql`，定义 `id`、`name`、`description`
14. 创建 `003_create_agent_ailments.sql`，用联合主键连接智能体与病症
15. 写入 5–8 个虚构病症及简短说明
16. 扩展种子脚本，同时写入病症和关联记录

## 任务组 5——智能体路由

17. 创建智能体路由：`GET /agents` 列出全部智能体，`GET /agents/:id` 查询智能体及其病症
18. 创建 `AgentsList` 和 `AgentDetail` 服务端 JSX 组件
19. 注册智能体路由
20. 在导航中添加 `/agents` 链接

## 任务组 6——病症路由

21. 创建 `GET /ailments` 路由，查询全部病症
22. 创建 `AilmentsList` 组件
23. 注册病症路由，并在导航中添加链接

## 任务组 7——CSS 打磨

24. 智能体列表使用 Pico 的语义化 `<article>` 或 `<table>`
25. 智能体详情使用卡片模式，病症列表使用 `<ul>` 或表格
26. 在 375px 和 1280px 宽度下检查布局，确认自定义样式没有破坏响应式效果
