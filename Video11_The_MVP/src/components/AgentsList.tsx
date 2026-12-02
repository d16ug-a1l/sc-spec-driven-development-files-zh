import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Agent } from "../db/types";
import { statusLabel } from "../status";

type AgentsListProps = { agents: Agent[] };

export const AgentsList: FC<AgentsListProps> = ({ agents }) => (
  <Layout>
    <h1>智能体</h1>
    <table>
      <thead>
        <tr>
          <th scope="col">名称</th>
          <th scope="col">模型</th>
          <th scope="col">状态</th>
        </tr>
      </thead>
      <tbody>
        {agents.map((a) => (
          <tr key={a.id}>
            <td>
              <a href={`/agents/${a.id}`}>{a.name}</a>
            </td>
            <td>{a.model_type}</td>
            <td>{statusLabel(a.status)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Layout>
);
