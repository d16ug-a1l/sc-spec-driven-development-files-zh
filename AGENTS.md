# 仓库贡献指南

## 项目结构与模块组织

- 每个 `VideoNN_*` 目录都是 AgentClinic 的独立可运行快照，应视为历史检查点；除非任务明确要求，否则只修改相关快照。
- 源码位于各快照的 `src/`。Hono JSX 页面和组件分别位于 `src/pages/`、`src/components/`，路由位于 `src/routes/`，SQLite 代码和迁移位于 `src/db/`。
- 测试位于 `tests/`，静态资源位于 `static/`，功能规格位于 `specs/YYYY-MM-DD-feature-name/`。
- 根目录的 `prompts/`、`skills/` 和 `example_specs/` 保存共享课程资料。
- 生成目录 `dist/`、`node_modules/` 以及 `agentclinic.db` 不应手动修改或提交。

## 构建、测试与开发命令

请在目标快照目录内执行命令。不同视频的脚本可能不同，应先查看对应 `package.json`。

```bash
cd Video14_Agents_replaceability
npm install          # 根据 package-lock.json 安装依赖
npm run dev          # 启动 tsx 监听服务（Video08+）
npm run build        # 使用 tsc 编译到 dist/
npm run typecheck    # 仅类型检查（Video08+）
npm test             # 单次运行 Vitest（Video10+）
npm run seed         # 写入 SQLite 示例数据（Video11+）
```

## 编码风格与命名约定

使用两空格缩进、分号和双引号字符串，并与 `Video10`–`Video14` 的现有代码保持一致。保持 TypeScript 严格模式。变量和函数使用 `camelCase`，组件及组件文件名使用 `PascalCase`，SQL 表和字段使用 `snake_case`。迁移文件使用连续编号，例如 `008_create_example.sql`。项目未配置 linter 或 formatter；请遵循周围代码，并将改动限制在任务范围内。

除代码标识符、命令、文件路径和技术专名外，面向学习者的文档与界面文案应使用简体中文。HTML 根元素使用 `lang="zh-CN"`，数据库中的稳定状态值通过界面映射为中文。修改界面或示例数据时，应同步更新测试。

## 测试指南

使用 Vitest，将测试放在 `tests/` 下，命名为 `*.test.ts` 或 `*.test.tsx`。按路由、组件或数据库行为组织测试套件，并采用清晰的中文 `describe`/`it` 名称。数据库测试应使用内存 SQLite。项目没有覆盖率阈值；请覆盖变更行为、错误路径和回归场景，然后运行 `npm test` 与 `npm run typecheck`。

## 提交与合并请求

近期提交使用简洁的祈使句标题，例如 `Add prompts to all lessons`，项目尚未采用约定式提交前缀。每次提交应聚焦一个目的。合并请求应说明改动与动机、关联相关 Issue、列出验证命令、标明受影响的视频快照或规格，并为可见界面变更附截图。项目目前没有 PR 模板或 CI 流水线。

## 规格驱动工作流

实现功能前，先阅读 `specs/mission.md`、`specs/roadmap.md` 和 `specs/tech-stack.md`。新功能文档放在 `specs/YYYY-MM-DD-feature-name/`，包含 `plan.md`、`requirements.md` 和 `validation.md`，并确保代码、测试和规格保持同步。
