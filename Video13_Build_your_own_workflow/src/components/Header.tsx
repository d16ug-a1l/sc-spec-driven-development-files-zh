import { FC } from "hono/jsx";

export const Header: FC = () => (
  <header aria-label="站点页头">
    <nav aria-label="主导航">
      <a href="/">AgentClinic</a>
      <ul>
        <li>
          <a href="/agents">智能体</a>
        </li>
        <li>
          <a href="/ailments">病症</a>
        </li>
        <li>
          <a href="/therapies">疗法</a>
        </li>
        <li>
          <a href="/dashboard">工作台</a>
        </li>
        <li>
          <a href="/feedback">反馈</a>
        </li>
      </ul>
    </nav>
  </header>
);
