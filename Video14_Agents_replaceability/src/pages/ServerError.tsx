import { FC } from "hono/jsx";
import { Layout } from "../components/Layout";

export const ServerError: FC = () => (
  <Layout>
    <article>
      <header>
        <h1>出了点问题</h1>
      </header>
      <p>发生了意外错误，请稍后重试。</p>
      <a href="/">← 返回首页</a>
    </article>
  </Layout>
);
