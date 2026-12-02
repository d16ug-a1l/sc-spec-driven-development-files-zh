import {FC} from "hono/jsx";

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
      </ul>
    </nav>
  </header>
);
