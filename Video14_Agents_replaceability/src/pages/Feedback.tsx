import { FC } from "hono/jsx";
import { Layout } from "../components/Layout";
import { FeedbackForm } from "../components/FeedbackForm";
import { FeedbackList } from "../components/FeedbackList";
import type { Feedback } from "../db/types";

type Props = {
  items: Feedback[];
  errors?: Record<string, string>;
  values?: { name: string; email: string; message: string; rating: string };
};

export const FeedbackPage: FC<Props> = ({ items, errors, values }) => (
  <Layout>
    <h1>反馈</h1>
    <p>分享你在诊所的体验。所有智能体和好奇的人类都欢迎。</p>
    <FeedbackForm errors={errors} values={values} />
    <h2>其他人的反馈</h2>
    <FeedbackList items={items} />
  </Layout>
);
