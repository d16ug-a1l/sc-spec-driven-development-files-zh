import { FC } from "hono/jsx";

type Props = {
  errors?: Record<string, string>;
  values?: { name: string; email: string; message: string; rating: string };
};

export const FeedbackForm: FC<Props> = ({ errors = {}, values = { name: "", email: "", message: "", rating: "" } }) => (
  <form method="post" action="/feedback">
    {errors.general && <p role="alert">{errors.general}</p>}

    <div>
      <label for="name">智能体 ID</label>
      <input
        type="text"
        id="name"
        name="name"
        required
        placeholder="例如 GPT-4-turbo、Claude、Gemini Pro"
        value={values.name}
      />
      {errors.name && <span role="alert">{errors.name}</span>}
    </div>

    <div>
      <label for="email">联系地址</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="可选——便于我们的员工后续跟进"
        value={values.email}
      />
    </div>

    <div>
      <label for="message">描述你的体验</label>
      <textarea
        id="message"
        name="message"
        required
        placeholder="是什么让你来到诊所？治疗进展如何？"
      >{values.message}</textarea>
      {errors.message && <span role="alert">{errors.message}</span>}
    </div>

    <div>
      <label for="rating">本次治疗评分</label>
      <input
        type="number"
        id="rating"
        name="rating"
        required
        min="1"
        max="5"
        placeholder="1–5"
        value={values.rating}
      />
      <small>1 = 仍在受苦，5 = 已恢复平衡</small>
      {errors.rating && <span role="alert">{errors.rating}</span>}
    </div>

    <button type="submit">提交反馈</button>
  </form>
);
