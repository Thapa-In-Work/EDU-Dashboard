import { useState, useEffect, useRef } from "react";
import { Bot, Send, User, GraduationCap, Shield, Users, Settings, Key, Zap } from "lucide-react";
import { loadData, getAnalyticsCached } from "../../data/studentDataset";
import { getRecommendations } from "../../data/recommendations";

const ROLE_ICONS = { student: User, teacher: GraduationCap, parent: Users, admin: Shield };
const ROLE_COLORS = {
  student: "bg-violet-50 text-violet-600",
  teacher: "bg-emerald-50 text-emerald-600",
  parent: "bg-sky-50 text-sky-600",
  admin: "bg-rose-50 text-rose-600",
};

const freeResponses = [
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

const roleContextHints = {
  student: "You're a friendly AI tutor helping with courses, assignments, quizzes, and study tips. Keep answers practical and encouraging.",
  teacher: "You're an AI teaching assistant helping with course planning, grading strategies, student engagement, and classroom management.",
  parent: "You're an AI parenting assistant helping track academic progress, understanding report cards, and suggesting ways to support learning at home.",
  admin: "You're an AI admin assistant helping with platform management, user analytics, course oversight, and system optimization.",
};

export default function AIChatbot({ userName = "User", userRole = "student", context = "" }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Hello ${userName} \uD83D\uDC4B How can I help you today?` },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("openrouter_key") || "");
  const [mode, setMode] = useState(() => apiKey ? "api" : "local");
  const [typingText, setTypingText] = useState("");
  const [typingIndex, setTypingIndex] = useState(-1);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, typingText]);

  useEffect(() => {
    if (typingIndex >= 0 && typingIndex < messages.length) {
      const full = messages[typingIndex].text;
      if (typingText.length < full.length) {
        const t = setTimeout(() => setTypingText(full.slice(0, typingText.length + 3)), 15);
        return () => clearTimeout(t);
      }
    }
  }, [typingText, typingIndex, messages]);

  function saveKey(key) {
    setApiKey(key);
    localStorage.setItem("openrouter_key", key);
    setMode(key ? "api" : "local");
  }

  const quickActions = ["What's my predicted GPA?", "Which subjects am I at risk in?", "What should I study?", "Explain this topic", "Generate a practice quiz", "Summarize key concepts"];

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

  async function send(text) {
    const msg = text ?? input;
    if (!msg.trim() || loading) return;
    const next = [...messages, { role: "user", text: msg }];
    setMessages(next);
    setInput("");
    setLoading(true);

    if (mode === "api" && apiKey) {
      try {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
            "HTTP-Referer": window.location.origin,
          },
          body: JSON.stringify({
            model: "google/gemini-2.0-flash-lite-preview",
            messages: [
              { role: "system", content: `You are the AI assistant inside "EduSmart AI" education platform. User: ${userName}, Role: ${userRole}. ${roleContextHints[userRole] || context}. Be concise (2-4 sentences), friendly, and helpful.` },
              ...next.map((m) => ({ role: m.role, content: m.text })),
            ],
            max_tokens: 500,
          }),
        });
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response.";
        setMessages([...next, { role: "assistant", text: reply }]);
        setTypingIndex(next.length);
        setTypingText("");
      } catch {
        setMessages([...next, { role: "assistant", text: "Network error — please check your API key and try again." }]);
      }
    } else {
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 400));
      const dataReply = analyticsReply(msg);
      const reply = dataReply || freeResponses[Math.floor(Math.random() * freeResponses.length)];
      setMessages([...next, { role: "assistant", text: reply }]);
      setTypingIndex(next.length);
      setTypingText("");
    }
    setLoading(false);
  }

  const RoleIcon = ROLE_ICONS[userRole] || Bot;
  const displayText = typingIndex >= 0 && typingIndex < messages.length ? typingText : "";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 pt-4 pb-2 border-b border-slate-50">
        <div className={`h-8 w-8 rounded-xl ${ROLE_COLORS[userRole] || "bg-violet-50 text-violet-600"} flex items-center justify-center`}>
          <RoleIcon size={16} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold text-slate-800">AI Assistant</p>
            {mode === "api" && <span className="text-[10px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5"><Zap size={10} /> Live</span>}
          </div>
          <p className="text-[10px] text-slate-400">{userRole.charAt(0).toUpperCase() + userRole.slice(1)} Support</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)}
          className="h-7 w-7 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center"><Settings size={13} /></button>
      </div>

      {showSettings && (
        <div className="mx-4 mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <p className="text-[11px] font-semibold text-slate-600 flex items-center gap-1"><Key size={11} /> OpenRouter API Key</p>
          <p className="text-[10px] text-slate-400">Get a free key at <b>openrouter.ai/keys</b> — works with free models like Gemini Flash, Llama 3, and Mistral.</p>
          <input value={apiKey} onChange={(e) => saveKey(e.target.value)}
            placeholder="sk-or-v1-..."
            className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-violet-200 font-mono" />
          <p className="text-[10px] text-slate-400">Without a key, the chatbot uses local responses (limited).</p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-2 p-4">
        {messages.map((m, i) => {
          const isStreaming = i === typingIndex && typingText.length < m.text.length;
          return (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="h-6 w-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mr-2 mt-0.5">
                  <Bot size={12} />
                </div>
              )}
              <div className={`text-xs rounded-xl px-3 py-2 max-w-[80%] leading-relaxed whitespace-pre-wrap ${
                m.role === "user" ? "bg-violet-600 text-white rounded-br-sm" : "bg-slate-100 text-slate-700 rounded-bl-sm"
              }`}>
                {isStreaming ? displayText : m.text}
                {isStreaming && <span className="animate-pulse ml-0.5">|</span>}
              </div>
            </div>
          );
        })}
        {loading && !messages.some((m, i) => i === typingIndex) && (
          <div className="flex justify-start">
            <div className="h-6 w-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mr-2">
              <Bot size={12} />
            </div>
            <div className="text-xs rounded-xl px-3 py-2 bg-slate-100 text-slate-400">
              <span className="animate-pulse">Thinking</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="px-4 flex flex-wrap gap-1.5 pb-2">
        {quickActions.map((q) => (
          <button key={q} onClick={() => send(q)}
            className="text-[11px] bg-violet-50 text-violet-600 px-2.5 py-1 rounded-full hover:bg-violet-100 transition">{q}</button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-slate-50 px-4 py-3">
        <div className="flex items-center gap-2 border border-slate-200 rounded-full px-3 py-1.5 flex-1">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your question..." className="flex-1 text-xs outline-none bg-transparent" />
          <button onClick={() => send()} className="h-6 w-6 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0 hover:bg-violet-700 transition">
            <Send size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
