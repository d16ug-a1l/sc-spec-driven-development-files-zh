import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import type { Appointment } from "../db/types";
import { statusLabel } from "../status";

type AppointmentConfirmationProps = {
  appointment: Appointment;
  agentName: string;
};

export const AppointmentConfirmation: FC<AppointmentConfirmationProps> = ({
  appointment,
  agentName,
}) => (
  <Layout>
    <article>
      <header>
        <h1>预约已确认</h1>
      </header>
      <p>
        <strong>智能体：</strong> {agentName}
      </p>
      <p>
        <strong>治疗师：</strong> {appointment.therapist_name}
      </p>
      <p>
        <strong>预约时间：</strong> {appointment.scheduled_at}
      </p>
      <p>
        <strong>状态：</strong> {statusLabel(appointment.status)}
      </p>
    </article>
    <p>
      <a href={`/agents/${appointment.agent_id}`}>← 返回智能体详情</a>
    </p>
  </Layout>
);
