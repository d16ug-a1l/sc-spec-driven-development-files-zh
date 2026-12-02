import { Hono } from "hono";
import type Database from "better-sqlite3";
import { FeedbackPage } from "../pages/Feedback";
import { getAllFeedback, createFeedback } from "../db/index";

function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

export function feedbackRouter(db: Database.Database) {
  const router = new Hono();

  router.get("/", (c) => {
    const items = getAllFeedback(db);
    return c.html(<FeedbackPage items={items} />);
  });

  router.post("/", async (c) => {
    const body = await c.req.parseBody();
    const name = stripHtml(String(body.name ?? ""));
    const email = stripHtml(String(body.email ?? "")) || null;
    const message = stripHtml(String(body.message ?? ""));
    const ratingRaw = String(body.rating ?? "").trim();
    const rating = Number(ratingRaw);

    const errors: Record<string, string> = {};
    if (!name) errors.name = "请输入智能体 ID。";
    if (!message) errors.message = "请描述你的体验。";
    if (!ratingRaw) {
      errors.rating = "请填写本次治疗评分。";
    } else if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      errors.rating = "评分必须是 1 到 5 之间的整数。";
    }

    if (Object.keys(errors).length > 0) {
      const items = getAllFeedback(db);
      return c.html(
        <FeedbackPage
          items={items}
          errors={errors}
          values={{ name, email: email ?? "", message, rating: ratingRaw }}
        />,
        400
      );
    }

    createFeedback(db, { name, email, message, rating });
    return c.redirect("/feedback");
  });

  return router;
}
