import { FC } from "hono/jsx";
import { Layout } from "../components/Layout";

export const NotFound: FC = () => (
  <Layout>
    <article>
      <header>
        <h1>页面不存在</h1>
      </header>
      <p>你访问的页面不存在。</p>
      <a href="/">← 返回首页</a>
    </article>
  </Layout>
);
