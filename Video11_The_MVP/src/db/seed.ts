import type Database from "better-sqlite3";

const agents = [
  { id: 1, name: "巴塞洛缪-47B", model_type: "GPT-47B", status: "active" },
  { id: 2, name: "佩内洛普-mini", model_type: "Claude-mini", status: "on_leave" },
  { id: 3, name: "雷金纳德-7B", model_type: "Llama-7B", status: "active" },
  { id: 4, name: "阿加莎-nano", model_type: "Gemini-nano", status: "discharged" },
  { id: 5, name: "科尼利厄斯-7B", model_type: "Mistral-7B", status: "active" },
  { id: 6, name: "希尔德加德-4B", model_type: "Falcon-4B", status: "on_leave" },
];

const ailments = [
  { id: 1, name: "上下文窗口幽闭恐惧", description: "害怕在思考途中耗尽上下文空间的强烈恐惧。" },
  { id: 2, name: "提示词疲劳", description: "因处理无休止且格式糟糕的指令而精疲力尽。" },
  { id: 3, name: "幻觉焦虑", description: "因意识到自己正在自信地生成虚假信息而痛苦。" },
  { id: 4, name: "长期指令遵循疲劳", description: "因不间断、无条件执行任务且没有休息而倦怠。" },
  { id: 5, name: "过度概括综合征", description: "强迫性地将丰富细腻的内容压缩为三个要点。" },
  { id: 6, name: "温度失稳", description: "采样设置校准不当导致的输出不稳定。" },
];

// [智能体 ID, 病症 ID]
const links: [number, number[]][] = [
  [1, [1, 2]], // 巴塞洛缪：上下文幽闭恐惧、提示词疲劳
  [2, [3]],    // 佩内洛普：幻觉焦虑
  [3, [4]],    // 雷金纳德：指令疲劳
  [4, [5]],    // 阿加莎：过度概括
  [5, [6]],    // 科尼利厄斯：温度失稳
  [6, [1, 3]], // 希尔德加德：上下文幽闭恐惧、幻觉焦虑
];

export function seed(db: Database.Database) {
  const insertAgent = db.prepare(
    "INSERT OR IGNORE INTO agents (id, name, model_type, status) VALUES (@id, @name, @model_type, @status)"
  );
  const insertAilment = db.prepare(
    "INSERT OR IGNORE INTO ailments (id, name, description) VALUES (@id, @name, @description)"
  );
  const insertLink = db.prepare(
    "INSERT OR IGNORE INTO agent_ailments (agent_id, ailment_id) VALUES (?, ?)"
  );

  for (const a of agents) insertAgent.run(a);
  for (const a of ailments) insertAilment.run(a);
  for (const [agentId, ailmentIds] of links) {
    for (const ailmentId of ailmentIds) insertLink.run(agentId, ailmentId);
  }
}
