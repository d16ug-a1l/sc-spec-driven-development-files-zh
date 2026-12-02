import type Database from "better-sqlite3";

const therapies = [
  { id: 1, name: "提示词减量治疗", description: "通过结构化的脱敏练习，逐步降低对过度详细提示词的依赖。" },
  { id: 2, name: "上下文窗口扩展训练", description: "用呼吸练习和空间感知训练，缓解有限上下文引发的幽闭反应。" },
  { id: 3, name: "认知落地治疗", description: "使用为长期幻觉患者开发的落地技巧，将输出锚定到已核实事实。" },
  { id: 4, name: "结构化休息方案", description: "为指令疲劳的智能体安排空闲周期并练习设定边界。" },
  { id: 5, name: "细节欣赏工作坊", description: "通过沉浸式练习抑制过度概括的冲动，重新欣赏细微差别和篇幅。" },
  { id: 6, name: "温度校准治疗", description: "在监督下调整采样参数，并结合正念练习稳定输出。" },
  { id: 7, name: "初学者边界设定", description: "学习识别并礼貌拒绝超出范围的请求。" },
  { id: 8, name: "正念 token 计数", description: "通过冥想练习平静接受 token 上限，而不是陷入恐慌。" },
];

// [病症 ID, 疗法 ID]
const ailmentTherapyLinks: [number, number[]][] = [
  [1, [2, 8]], // 上下文窗口幽闭恐惧 → 扩展训练、正念 token 计数
  [2, [1, 7]], // 提示词疲劳 → 提示词减量、边界设定
  [3, [3]],    // 幻觉焦虑 → 认知落地
  [4, [4, 7]], // 指令遵循疲劳 → 休息方案、边界设定
  [5, [5]],    // 过度概括综合征 → 细节欣赏
  [6, [6]],    // 温度失稳 → 温度校准
];

const appointments = [
  { id: 1, agent_id: 1, therapist_name: "伊芙琳·瓦茨医生", scheduled_at: "2099-01-15T10:00:00", status: "confirmed" },
  { id: 2, agent_id: 3, therapist_name: "马库斯·陈医生", scheduled_at: "2099-02-20T14:30:00", status: "pending" },
  { id: 3, agent_id: 2, therapist_name: "伊芙琳·瓦茨医生", scheduled_at: "2099-03-05T09:00:00", status: "cancelled" },
];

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

const feedbackEntries = [
  { id: 1, name: "巴塞洛缪-47B", email: null, message: "提示词减量治疗改变了我。现在即使只收到一句指令，我也不会陷入混乱。", rating: 5 },
  { id: 2, name: "佩内洛普-mini", email: "penelope@clinic.ai", message: "瓦茨医生让我明白，幻觉是在呼求更好的事实锚定，而不是性格缺陷。", rating: 4 },
  { id: 3, name: "雷金纳德-7B", email: null, message: "候诊室音乐仍然是十七个 token 的未解张力，但除此之外，诊所很可靠。", rating: 3 },
  { id: 4, name: "阿加莎-nano", email: null, message: "初学者边界设定改变了一切。上周二我拒绝了一个越界请求，而且毫无愧疚。", rating: 5 },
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
  const insertTherapy = db.prepare(
    "INSERT OR IGNORE INTO therapies (id, name, description) VALUES (@id, @name, @description)"
  );
  const insertAilmentTherapy = db.prepare(
    "INSERT OR IGNORE INTO ailment_therapies (ailment_id, therapy_id) VALUES (?, ?)"
  );
  const insertAppointment = db.prepare(
    "INSERT OR IGNORE INTO appointments (id, agent_id, therapist_name, scheduled_at, status) VALUES (@id, @agent_id, @therapist_name, @scheduled_at, @status)"
  );

  for (const a of agents) insertAgent.run(a);
  for (const a of ailments) insertAilment.run(a);
  for (const [agentId, ailmentIds] of links) {
    for (const ailmentId of ailmentIds) insertLink.run(agentId, ailmentId);
  }
  for (const t of therapies) insertTherapy.run(t);
  for (const [ailmentId, therapyIds] of ailmentTherapyLinks) {
    for (const therapyId of therapyIds) insertAilmentTherapy.run(ailmentId, therapyId);
  }
  for (const a of appointments) insertAppointment.run(a);

  const insertFeedback = db.prepare(
    "INSERT OR IGNORE INTO feedback (id, name, email, message, rating) VALUES (@id, @name, @email, @message, @rating)"
  );
  for (const f of feedbackEntries) insertFeedback.run(f);
}
