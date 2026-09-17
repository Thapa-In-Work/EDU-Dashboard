import { loadData, getAnalyticsCached } from "../data/studentDataset";
import { getRecommendations } from "../data/recommendations";

const ROLE_SYSTEM_HINTS = {
  student:
    "You're a friendly AI tutor helping a student with their Computer Science courses (Data Structures, DBMS, Operating Systems, Computer Networks, Artificial Intelligence, Discrete Math), assignments, quizzes, exam prep and study tips. When the student has analytics (predicted GPA, at-risk subjects, weak topics, weekly hours), use them to personalise answers. Be concise (2-5 sentences), practical and encouraging.",
  teacher:
    "You're an AI teaching assistant helping a teacher with course planning, grading strategies, student engagement and classroom management. Be concise (2-5 sentences) and practical.",
  parent:
    "You're an AI parent assistant helping a parent track a child's academic progress, understand report cards and analytics, and support learning at home. Be concise (2-5 sentences) and practical.",
  admin:
    "You're an AI admin assistant helping with platform management, user analytics, course oversight and system optimization. Be concise (2-5 sentences) and practical.",
};

const FALLBACK_RESPONSES = [
  "Great question! Based on what you're learning, I'd suggest practicing with real-world examples to reinforce the concepts.",
  "Here's a helpful tip: try explaining the topic to someone else — teaching is one of the best ways to learn.",
  "I can help you break this down step by step. What specific part are you stuck on?",
  "You're doing well! Let me share a resource that covers this topic in more depth.",
  "Think of it like building with blocks — master one layer at a time before moving to the next.",
  "That's a great area to focus on. Here's a quick exercise to test your understanding.",
  "I've seen many students struggle with this at first. The key is consistent practice — try 15 minutes daily.",
  "Let me simplify this: the core idea is X, which leads to Y, and finally Z. Does that make sense?",
  "Good progress! Remember to review your notes within 24 hours for better retention.",
  "Here's a mnemonic to help remember this concept: associate it with something familiar in your daily life.",
];

export const CHAT_SYSTEM_HINTS = ROLE_SYSTEM_HINTS;

export function getDemoUser() {
  const role = localStorage.getItem("edusmart_role") || "student";
  const names = {
    student: localStorage.getItem("edusmart_student_name") || "Student",
    teacher: "Teacher",
    parent: "Parent",
    admin: "Admin",
  };
  const safeRole = ["student", "teacher", "parent", "admin"].includes(role) ? role : "student";
  return { name: names[safeRole], role: safeRole, email: `${safeRole}@edusmart.local` };
}

export function buildStatsSummary() {
  try {
    const data = loadData();
    const a = getAnalyticsCached(data);
    return {
      predictedGpa: a.predictedGpa,
      overallTrend: a.overallTrend,
      totalWeeklyHours: a.totalWeeklyHours,
      attemptCount: a.data.attempts.length,
      subjects: a.subjects.map((s) => ({
        code: s.code,
        name: s.name,
        target: s.target,
        attemptAvg: s.attemptAvg,
        predicted: s.predicted,
        composite: s.composite,
        trend: s.trend,
        weeklyHours: s.weeklyHours,
        weakTopics: s.topicMastery.filter((t) => t.mastery < 60).map((t) => t.topic),
      })),
      weakTopics: a.weakTopics.slice(0, 8).map((w) => ({
        code: w.subject.code,
        topic: w.topic,
        mastery: Math.round(w.mastery),
      })),
      atRisk: a.atRisk.map((s) => ({ code: s.code, predicted: s.predicted, target: s.target })),
      strengths: a.strongTopics.slice(0, 5).map((w) => ({
        code: w.subject.code,
        topic: w.topic,
        mastery: Math.round(w.mastery),
      })),
    };
  } catch {
    return null;
  }
}

export async function fetchChatHistory(user) {
  try {
    const params = new URLSearchParams({ name: user.name, email: user.email, role: user.role });
    const res = await fetch(`/api/chat.php?history=1&${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.messages)
      ? data.messages.map((m) => ({ role: m.role, text: m.content }))
      : [];
  } catch {
    return [];
  }
}

export async function streamChat({ messages, user, system, onToken, signal }) {
  const res = await fetch("/api/chat.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, user, system }),
    signal,
  });
  if (!res.ok) {
    let msg = "Could not reach the AI service.";
    try {
      const j = await res.json();
      msg = j.error || msg;
    } catch {
      // keep default message
    }
    throw new Error(msg);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let acc = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    acc += decoder.decode(value, { stream: true });
    if (onToken) onToken(acc);
  }
  return acc;
}

function analyticsReply(text) {
  const t = text.toLowerCase();
  const has = (...words) => words.some((w) => t.includes(w));
  let analytics, recs;
  try {
    analytics = getAnalyticsCached(loadData());
    recs = getRecommendations(loadData()).recs;
  } catch {
    return null;
  }
  if (has("gpa", "predicted")) {
    const sorted = [...analytics.subjects].sort((a, b) => (b.predicted ?? 0) - (a.predicted ?? 0));
    const low = sorted[sorted.length - 1];
    return `Your predicted GPA is ${analytics.predictedGpa} / 4.00. Strongest: ${sorted[0].name} (~${sorted[0].predicted}%). The one to focus on is ${low.name} — predicted ${low.predicted}% vs your ${low.target}% target.`;
  }
  if (has("at risk", "risk", "fail", "struggl")) {
    if (!analytics.atRisk.length) return "Good news — no subjects are currently at risk. Keep the momentum going!";
    const list = analytics.atRisk.map((s) => `${s.name} (${s.predicted}% vs ${s.target}% target)`).join("; ");
    return `You have ${analytics.atRisk.length} subject${analytics.atRisk.length > 1 ? "s" : ""} at risk: ${list}. Add extra study sessions and finish the practice quizzes in your Recommendations tab.`;
  }
  if (has("weak", "struggle", "worst")) {
    if (!analytics.weakTopics.length) return "You have no weak topics right now — everything is above 60% mastery. Great job!";
    const list = analytics.weakTopics.slice(0, 3).map((w) => `${w.topic} in ${w.subject.code} (${Math.round(w.mastery)}%)`).join(", ");
    return `Your weakest topics are: ${list}. The AI Recommendations tab has matching notes, videos and quizzes for each.`;
  }
  if (has("study", "recommend", "what should", "learn next")) {
    if (!recs.length) return "Complete a few quizzes and I'll have personalized recommendations for you.";
    const top = recs.slice(0, 3).map((r) => `• ${r.title}`).join("\n");
    return `Here's what I recommend studying first:\n${top}\nThese target your weakest areas right now.`;
  }
  if (has("trend", "improve", "progress")) {
    const improving = analytics.subjects.filter((s) => s.trend === "Improving").length;
    const declining = analytics.subjects.filter((s) => s.trend === "Declining").length;
    return `Your overall trend is ${analytics.overallTrend}. ${improving} subject(s) are improving and ${declining} are declining. ${declining ? "Put extra time into the declining ones — check the Predictive Analytics tab." : "Keep up the consistent practice!"}`;
  }
  return null;
}

export async function localReply(text) {
  await new Promise((r) => setTimeout(r, 300 + Math.random() * 300));
  const dataReply = analyticsReply(text);
  return dataReply || FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

export async function fetchAiRecommendations({ ttlHours = 24 } = {}) {
  const user = getDemoUser();
  const stats = buildStatsSummary();
  const res = await fetch("/api/recommendations.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, stats, ttlHours }),
  });
  if (!res.ok) {
    let msg = "Could not reach the recommendation service.";
    try {
      const j = await res.json();
      msg = j.error || msg;
    } catch {
      // keep default message
    }
    throw new Error(msg);
  }
  return res.json();
}