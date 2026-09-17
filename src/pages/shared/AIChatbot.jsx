import { useState, useEffect, useRef } from "react";
import { Bot, Send, User, GraduationCap, Shield, Users, Settings, Key, Zap } from "lucide-react";
import { getDemoUser, streamChat, localReply, CHAT_SYSTEM_HINTS } from "../../lib/geminiApi";

const ROLE_ICONS = { student: User, teacher: GraduationCap, parent: Users, admin: Shield };
const ROLE_COLORS = {
  student: "bg-violet-50 text-violet-600",
  teacher: "bg-emerald-50 text-emerald-600",
  parent: "bg-sky-50 text-sky-600",
  admin: "bg-rose-50 text-rose-600",
};

const quickActions = ["What's my predicted GPA?", "Which subjects am I at risk in?", "What should I study?", "Explain this topic", "Generate a practice quiz", "Summarize key concepts"];

export default function AIChatbot({ userName = "User", userRole = "student", context = "" }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Hello ${userName} 👋 How can I help you today?` },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [typingText, setTypingText] = useState("");
  const [typingIndex, setTypingIndex] = useState(-1);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, typingText]);

  async function send(text) {
    const msg = text ?? input;
    if (!msg.trim() || loading) return;
    const user = getDemoUser();
    const next = [...messages, { role: "user", text: msg }];
    setMessages([...next, { role: "assistant", text: "" }]);
    setTypingIndex(next.length);
    setTypingText("");
    setInput("");
    setLoading(true);

    let full = "";
    try {
      await streamChat({
        messages: next.map((m) => ({ role: m.role, content: m.text })),
        user,
        system: CHAT_SYSTEM_HINTS[userRole] || context,
        onToken: (t) => {
          full = t;
          setTypingText(t);
        },
      });
    } catch {
      full = await localReply(msg);
      setTypingText(full);
    }
    setMessages([...next, { role: "assistant", text: full }]);
    setTypingIndex(-1);
    setTypingText("");
    setLoading(false);
  }

  const RoleIcon = ROLE_ICONS[userRole] || Bot;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 pt-4 pb-2 border-b border-slate-50">
        <div className={`h-8 w-8 rounded-xl ${ROLE_COLORS[userRole] || "bg-violet-50 text-violet-600"} flex items-center justify-center`}>
          <RoleIcon size={16} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold text-slate-800">AI Assistant</p>
            <span className="text-[10px] bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5"><Zap size={10} /> Gemini</span>
          </div>
          <p className="text-[10px] text-slate-400">{userRole.charAt(0).toUpperCase() + userRole.slice(1)} Support</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)}
          className="h-7 w-7 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center"><Settings size={13} /></button>
      </div>

      {showSettings && (
        <div className="mx-4 mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <p className="text-[11px] font-semibold text-slate-600 flex items-center gap-1"><Key size={11} /> Powered by Google Gemini</p>
          <p className="text-[10px] text-slate-400">
            Questions go through the school's Gemini backend — your API key stays private on the server. Responses
            stream in live and the conversation is saved to your chat history. If the service is offline, the assistant
            falls back to local responses.
          </p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-2 p-4">
        {messages.map((m, i) => {
          const isStreaming = i === typingIndex && typingIndex >= 0;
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
                {isStreaming ? (typingText || "") : m.text}
                {isStreaming && <span className="animate-pulse ml-0.5">|</span>}
              </div>
            </div>
          );
        })}
        {loading && typingIndex < 0 && (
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