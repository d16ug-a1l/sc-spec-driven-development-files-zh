# 兼顾本地开发体验的 Vercel 数据库方案

**背景：** 需要关系型 SQL，允许在本地使用兼容替代方案，不要求严格一致；可以接受 Vercel 原生服务。

## 首选方案

### 1. Neon（推荐）

Vercel 官方 Postgres 集成，提供支持分支、快速冷启动和较充足免费额度的无服务器 Postgres。

- **生产：** Neon，通过 Vercel 集成部署
- **本地：** `docker run postgres` 或 `brew install postgresql`，SQL 方言和 ORM 相同
- **开发体验：** 通过 Vercel 仪表盘集成，环境变量自动注入连接字符串
- **注意：** 高并发场景需使用 `@neondatabase/serverless` 或 PgBouncer 等连接池

### 2. Vercel Postgres（由 Neon 提供）

与 Neon 基本一致，但可直接从 Vercel 仪表盘创建，无需额外配置。本地仍可使用标准 Postgres，并替换 `DATABASE_URL`。

### 3. Turso（libSQL / SQLite 兼容）

边缘原生 SQLite，支持 HTTP 复制；适合本地也继续使用 SQLite 的项目。

- **生产：** Turso 托管 libSQL
- **本地：** SQLite 文件，使用同一引擎，无需额外基础设施
- **开发体验：** `turso dev` 启动本地副本，Drizzle 提供良好支持
- **注意：** 不是标准 Postgres，生态范围较小

### 4. Supabase

托管 Postgres，并提供身份验证、存储和实时功能。`supabase start` 可通过 Docker 启动完整本地栈，但只使用数据库时会显得较重。

## ORM 建议

Postgres 方案均可配合 **Drizzle ORM** 或 **Prisma**。Drizzle 更轻量，也对 Turso/libSQL 支持良好。

## 建议

从 **Vercel Postgres（Neon）** 开始，在仪表盘创建生产数据库，本地使用 Docker Postgres，并通过 Drizzle 或 Prisma 连接。标准 SQL 便于后续迁移。
