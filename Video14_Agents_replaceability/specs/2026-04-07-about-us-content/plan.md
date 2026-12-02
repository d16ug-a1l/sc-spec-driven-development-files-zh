# 计划：关于我们页面——内容

本阶段不需要数据库，全部内容为静态文本。

## 任务组 1：页面组件

1. 创建 `src/pages/AboutUs.tsx`：
   - 使用 `<Layout>` 包裹
   - 依次渲染使命、历史、员工、联系方式与营业时间
   - 全部文案符合诊所世界观
   - 员工简介包含种子数据中的伊芙琳·瓦茨医生和马库斯·陈医生

## 任务组 2：路由

2. 创建 `src/routes/about.tsx`，`GET /` 渲染 `<AboutUs />`，无需数据库参数
3. 在 `src/app.tsx` 注册 `app.route("/about", aboutRouter())`

## 任务组 3：导航

4. 在页头加入 `<a href="/about">关于我们</a>`

## 任务组 4：测试

5. 在 `tests/app.test.tsx` 中测试：
   - 返回 200
   - 包含 `<h1>`
   - 包含使命相关内容
   - 包含至少一位员工姓名
   - 包含联系方式或营业时间
6. 在 `tests/components.test.tsx` 中测试 `AboutUs` 渲染四个部分，并包含页头与页脚
