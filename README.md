# 使用 AI 编码智能体进行规格驱动开发

本仓库是 DeepLearning.AI《Spec-Driven Development》课程的配套代码。每个视频目录都保存了对应阶段的完整项目状态，便于学习者从任意一集开始跟练。

## 其他 DeepLearning.AI 学习资源

> :mortar_board: **继续学习** → [浏览全部 DeepLearning.AI 课程](https://www.deeplearning.ai/courses/)。
>
> :computer: **查看更多课程资料** → [访问 DeepLearning.AI 课程资料仓库](https://github.com/https-deeplearning-ai/deeplearning-ai)，查看其他课程中的 Notebook、项目和笔记。

## 如何使用本仓库

建议从第 5 个视频开始，按照视频顺序逐步构建 AgentClinic。

每个 `VideoNN_*` 目录都包含对应视频**开始时**的项目快照。你不需要逐集复制项目；它们的作用是让你不必完成前面的视频，也能直接进入任意阶段。若要从某一集重新开始：

```bash
cp -r Video06_Feature_Specification/ my-agentclinic/
cd my-agentclinic
npm install
```

## 视频概览

每个视频目录都包含该集的**完整起始代码**和**全部提示词**。

| 目录 | 视频主题 | 起始状态 |
|------|---------|---------|
| Video05_Creating_the_Constitution | 创建项目章程 | 空项目骨架（`package.json`、`tsconfig.json`、`src/index.ts`） |
| Video06_Feature_Specification | 编写功能规格 | 已完成章程（`specs/mission.md`、`tech-stack.md`、`roadmap.md`） |
| Video07_Feature_Implementation | 实现功能 | 章程 + 第一阶段功能规格 |
| Video08_Feature_Validation | 验证功能 | “Hello Hono”布局页面已完成 |
| Video09_Project_Replanning | 重新规划项目 | 第一阶段已合并到 `main` |
| Video10_The_second_feature_phase | 第二阶段功能 | 已重新规划，并加入测试、响应式设计和变更日志技能 |
| Video11_The_MVP | 最小可用产品 | “智能体与病症”功能已完成 |
| Video12_Legacy_support | 支持既有项目 | MVP 已完成，准备引入遗留项目规格化流程 |
| Video13_Build_your_own_workflow | 构建自己的工作流 | 已重建章程并实现反馈表单 |
| Video14_Agents_replaceability | 智能体可替换性 | 已实现 feature-spec 技能、下一功能规格和调研 backlog |

第 2–4 个视频介绍理念和工作流，不附带起始代码。

## 其他目录

- **`prompts/`**：集中存放各视频的中文提示词；每个视频目录也有一份对应的 `prompts.md`。
- **`skills/`**：课程中开发的可复用智能体技能，包括 `changelog` 和 `feature-spec`。
- **`example_specs/`**：中文示例规格文档。

## 前置条件

- Node.js 18+
- Git
- AI 编码智能体（课程演示使用 Claude Code，但工作流不绑定具体工具）
- IDE 或编辑器（课程演示使用 [WebStorm](https://www.jetbrains.com/webstorm/download/)）
