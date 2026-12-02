import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import { statusLabel } from "../status";

type Stats = {
  agentCount: number;
  openAppointmentCount: number;
  activeAilmentCount: number;
};

type AgentRow = { id: number; name: string; model_type: string; status: string };

type AppointmentRow = {
  id: number;
  agent_name: string;
  therapist_name: string;
  scheduled_at: string;
  status: string;
};

type AilmentRow = { id: number; name: string; agent_count: number };

type DashboardProps = {
  stats: Stats;
  agents: AgentRow[];
  appointments: AppointmentRow[];
  ailments: AilmentRow[];
};

export const Dashboard: FC<DashboardProps> = ({
  stats,
  agents,
  appointments,
  ailments,
}) => (
  <Layout>
    <h1>员工工作台</h1>

    <div class="grid">
      <article>
        <h2>{stats.agentCount}</h2>
        <p>智能体总数</p>
      </article>
      <article>
        <h2>{stats.openAppointmentCount}</h2>
        <p>待处理预约</p>
      </article>
      <article>
        <h2>{stats.activeAilmentCount}</h2>
        <p>进行中的病症</p>
      </article>
    </div>

    <h2>智能体</h2>
    <table>
      <thead>
        <tr>
          <th>名称</th>
          <th>模型</th>
          <th>状态</th>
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

    <h2>即将到来的预约</h2>
    {appointments.length === 0 ? (
      <p>暂无待处理预约。</p>
    ) : (
      <table>
        <thead>
          <tr>
            <th>智能体</th>
            <th>治疗师</th>
            <th>预约时间</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((ap) => (
            <tr key={ap.id}>
              <td>{ap.agent_name}</td>
              <td>{ap.therapist_name}</td>
              <td>{ap.scheduled_at}</td>
              <td>{statusLabel(ap.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}

    <h2>病症</h2>
    <table>
      <thead>
        <tr>
          <th>名称</th>
          <th>受影响智能体</th>
        </tr>
      </thead>
      <tbody>
        {ailments.map((al) => (
          <tr key={al.id}>
            <td>{al.name}</td>
            <td>{al.agent_count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Layout>
);
