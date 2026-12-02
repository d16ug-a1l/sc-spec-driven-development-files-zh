import { serve } from "@hono/node-server";
import app from "./app";

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`服务器已启动：http://localhost:${info.port}`);
});
