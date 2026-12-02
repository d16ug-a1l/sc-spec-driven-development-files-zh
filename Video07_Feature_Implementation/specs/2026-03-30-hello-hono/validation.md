# 第一阶段验收——Hello Hono

## 完成定义

合并分支前，以下条件必须全部成立。

### 1. TypeScript 编译通过

```bash
npm run typecheck
```

必须返回 0，且没有错误或警告。

### 2. 服务器可以启动

```bash
npm run dev
```

服务器必须无错误启动，终端应显示监听端口（3000 或日志中的实际端口）。

### 3. 路由返回 HTML 首页

```bash
curl -s http://localhost:3000
```

HTTP 状态必须为 `200 OK`，响应应包含：

- 文本为 `AgentClinic` 的 `<h1>`
- 一段简短描述；具体措辞由实现决定

### 4. Hono 版本已固定

`package.json` 中的 `hono` 不得带 `^` 或 `~` 范围前缀。

### 5. 严格 TypeScript 已启用

`tsconfig.json` 必须包含 `"strict": true`。

## 不要求

- 本阶段无需自动化测试
- 无需 CI 流水线
- 无需检查浏览器渲染，使用 `curl` 即可
