# 第一阶段验收——Hello Hono

## 完成定义

合并前以下条件必须全部成立。

### 1. TypeScript 编译通过

```bash
npm run typecheck
```

必须返回 0，且没有错误或警告。

### 2. 服务器可以启动

```bash
npm run dev
```

服务器应无错误启动并显示监听端口。

### 3. 首页返回 HTML

```bash
curl -s http://localhost:3000
```

状态必须为 `200 OK`，且包含文本为 `AgentClinic` 的 `<h1>` 和一段简短标语。

### 4. 依赖版本和 TypeScript 配置正确

- `package.json` 中的 `hono` 不带 `^` 或 `~`
- `tsconfig.json` 包含 `"strict": true`

### 5. 响应式设计已就位

HTML 必须包含 `<meta name="viewport" content="width=device-width, initial-scale=1.0">`，`static/style.css` 必须使用 CSS 自定义属性，并至少包含一个 `min-width` 媒体查询。

### 6. 测试脚本已接通

```bash
npm test
```

必须返回 0。此阶段不要求测试文件，但脚本必须存在，且已安装 Vitest。

## 不要求

- 除上述内容外不要求额外测试
- 无需 CI
- 无需浏览器检查
