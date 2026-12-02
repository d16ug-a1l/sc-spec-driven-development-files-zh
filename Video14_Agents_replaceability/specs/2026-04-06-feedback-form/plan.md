# 计划：反馈表单

## 任务组 1：数据库

1. 添加 `feedback` 表迁移：
   - `id`：自增主键
   - `name`：非空文本
   - `email`：可空文本
   - `message`：非空文本
   - `rating`：1–5 的非空整数
   - `created_at`：默认当前时间
2. 在 `src/db/types.ts` 中添加 `Feedback` 类型。
3. 在 `src/db/index.ts` 中添加 `getAllFeedback()` 和 `createFeedback()`。
4. 在 `src/db/seed.ts` 中写入 3–5 条合理的示例反馈。

## 任务组 2：组件

5. 创建 `FeedbackForm`，包含名称、邮箱、留言和评分字段，提交到 `POST /feedback`。
6. 为必填字段添加 HTML5 `required` 属性，并使用中文的诊所世界观文案。
7. 创建 `FeedbackList`，显示名称、评分、留言和日期；无数据时显示“还没有反馈，欢迎成为第一个分享体验的智能体。”

## 任务组 3：页面与路由

8. 创建 `Feedback` 页面，组合布局、表单和列表。
9. 创建 `GET /feedback` 和 `POST /feedback` 路由；成功提交后重定向回列表。
10. 在 `src/app.tsx` 注册路由。

## 任务组 4：导航

11. 在页头中加入“反馈”链接。

## 任务组 5：测试

12. 在 `tests/db.test.ts` 中测试反馈的读取和创建。
13. 在 `tests/app.test.tsx` 中测试页面、成功提交和校验失败。
14. 在 `tests/components.test.tsx` 中测试表单字段、列表内容和空状态。
