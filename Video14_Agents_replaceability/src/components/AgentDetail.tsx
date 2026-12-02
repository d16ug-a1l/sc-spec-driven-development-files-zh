import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Agent, Ailment } from "../db/types";
import { statusLabel } from "../status";

type AgentDetailProps = { agent: Agent; ailments: Ailment[] };

export const AgentDetail: FC<AgentDetailProps> = ({
  agent,
  ailments,
}) => (
  <Layout>
    <article>
      <header>
        <h1>{agent.name}</h1>
      </header>
      <p>
        <strong>模型：</strong> {agent.model_type}
      </p>
      <p>
        <strong>状态：</strong> {statusLabel(agent.status)}
      </p>
      {ailments.length > 0 && (
        <>
          <h2>主诉</h2>
          <ul>
            {ailments.map((a) => (
              <li key={a.id}>
                <strong>{a.name}</strong> — {a.description}
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
    <p>
      <a href={`/agents/${agent.id}/appointments/new`} role="button">
        预约治疗
      </a>
    </p>
    <p>
      <a href="/agents">← 返回智能体列表</a>
    </p>
  </Layout>
);
