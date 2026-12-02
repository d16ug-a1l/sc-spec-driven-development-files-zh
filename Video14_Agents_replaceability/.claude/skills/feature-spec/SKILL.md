---
name: feature-spec
description: 启动新的 AgentClinic 功能时，在 specs/roadmap.md 中查找下一个未完成阶段，创建 Git 分支，就范围、决策和背景访谈用户，并在 specs/ 下创建带日期的规格目录，包含 plan.md、requirements.md 和 validation.md。当用户提到“功能规格”“下一阶段”“开始下一个功能”或调用 /feature-spec 时使用。
---

# 功能规格技能

## 工作流

### 1. 查找下一阶段

读取 `specs/roadmap.md`。下一阶段是第一个所有条目均为 `[ ]` 的章节。使用其名称生成分支和目录名。

### 2. 创建分支

```bash
git checkout -b phase-N-<kebab-name>
```

### 3. 访谈用户——写文件之前

只调用一次 `AskUserQuestion`，其中包含恰好 **3 个问题**：

| 标题 | 关注点 |
|---|---|
| **范围** | 功能收集、展示或执行什么，包括字段、页面行为和数据形状 |
| **决策** | 存储、可见性、校验、交互模式等关键实现选择 |
| **背景** | 语气、限制以及影响规格的其他因素，包括讽刺文案程度、技术栈边界和未决问题 |

用户回答全部三个问题之前，**不得写入任何文件**。

### 4. 阅读指导文档

起草前阅读 `specs/mission.md` 和 `specs/tech-stack.md`。

### 5. 创建规格目录

使用当天日期，命名为 `specs/YYYY-MM-DD-<feature-name>/`。

#### `requirements.md`

- 范围：明确包含和不包含的内容，适用时提供字段/数据表
- 决策：所做选择及原因，来自用户回答
- 背景：语气规则、技术栈提示和可复用的现有模式

#### `plan.md`

- 编号任务组：数据库 → 组件 → 页面与路由 → 导航 → 测试
- 每组包含编号子任务，可独立实现

#### `validation.md`

- 自动化：`npm test` 和 `npm run typecheck` 通过，并列出必需断言
- 手工：浏览器操作、表单行为和边界情况
- 如有用户文案，进行语气检查
- 明确完成定义

## 技术栈约束

- Hono 4.x + Hono JSX（SSR）+ `better-sqlite3` + Vitest，未经用户同意不增加依赖
- POST 表单使用 POST/重定向/GET
- 不使用客户端 JavaScript
- 迁移位于 `src/db/migrations/`，使用编号 `.sql` 文件
- 讽刺语气只用于标签和占位文字，不进入结构与逻辑
