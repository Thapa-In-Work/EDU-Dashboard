import { useState, useEffect, useRef } from "react";
import { Bot, Send, X, Sun, Moon, Sparkles } from "lucide-react";
import { getDemoUser, fetchChatHistory, streamChat, localReply, CHAT_SYSTEM_HINTS } from "../lib/geminiApi";

const QUICK_ACTIONS = ["What should I study first?", "Which subjects am I at risk in?", "Summarize key concepts"];

const DARK_KEY = "edusmart_chat_dark";

export default function FloatingChat() {
  const [dark, setDark] = useState(() => localStorage.getItem(DARK_KEY) === "1");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm your AI study assistant. Ask me about courses, weak topics, exam prep or study plans." },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [streamText, setStreamText] = useState("");
  const [error, setError] = useState("");
  const endRef = useRef(null);
  const historyLoadedRef = useRef(false);
  const latestRef = useRef("");
  const abortRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamText, streaming, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  function toggleDark() {
    setDark((d) => {
      localStorage.setItem(DARK_KEY, d ? "0" : "1");
      return !d;
    });
  }

  async function openChat() {
    setOpen(true);
    if (historyLoadedRef.current) return;
    historyLoadedRef.current = true;
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const history = await fetchChatHistory(getDemoUser());
    if (Array.isArray(history) && history.length) {
      setMessages([
        ...history,
        { role: "assistant", text: "Welcome back — continuing your previous session." },
      ]);
    }
  }

  function closeChat() {
    setOpen(false);
    abortRef.current?.abort();
  }

  async function send(text) {
    const msg = (text ?? input).trim();
    if (!msg || streaming) return;
    setInput("");
    setError("");
    const user = getDemoUser();
    const next = [...messages, { role: "user", text: msg }];
    setMessages(next);
    setStreaming(true);
    setStreamText("");

    let final = "";
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      await streamChat({
        messages: next.map((m) => ({ role: m.role, content: m.text })),
        user,
        system: CHAT_SYSTEM_HINTS[user.role] || CHAT_SYSTEM_HINTS.student,
        onToken: (t) => {
          latestRef.current = t;
          setStreamText(t);
        },
        signal: controller.signal,
      });
      final = latestRef.current;
    } catch (err) {
      if (err.name === "AbortError") return;
      final = await localReply(msg);
    } finally {
      setStreaming(false);
      setStreamText("");
      if (final) {
        setMessages((prev) => [...prev, { role: "assistant", text: final }]);
      }
    }
  }

  const textColor = dark ? "text-slate-100" : "text-slate-800";
  const subColor = dark ? "text-slate-400" : "text-slate-400";
  const panelBg = dark ? "bg-[#0f172a]" : "bg-white";
  const borderColor = dark ? "border-slate-700" : "border-slate-200";
  const chipBg = dark ? "bg-slate-800 text-violet-300 hover:bg-slate-700" : "bg-violet-50 text-violet-600 hover:bg-violet-100";
  const inputBg = dark ? "bg-slate-800 text-slate-100 border-slate-600" : "bg-white text-slate-800 border-slate-200";
  const botBubble = dark ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700";
  const divider = dark ? "border-slate-800" : "border-slate-50";

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] h-[520px] max-h-[80vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border">
          <div className={`flex flex-col ${panelBg} ${borderColor} h-full`}>
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b">
              <div className="h-8 w-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-bold ${textColor}`}>AI Assistant</p>
                <p className={`text-[10px] ${subColor} flex items-center gap-1`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                  Gemini · {getDemoUser().role}
                </p>
              </div>
              <button onClick={toggleDark} className="h-7 w-7 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400" aria-label="Toggle dark mode">
                {dark ? <Sun size={14} /> : <Moon size={14} />}
              </button>
              <button onClick={closeChat} className="h-7 w-7 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400" aria-label="Close chat">
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-2 p-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "assistant" && (
                    <div className="h-6 w-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mr-2 mt-0.5">
                      <Bot size={12} />
                    </div>
                  )}
                  <div className={`text-xs rounded-xl px-3 py-2 max-w-[80%] leading-relaxed whitespace-pre-wrap ${
                    m.role === "user" ? "bg-violet-600 text-white rounded-br-sm" : `${botBubble} rounded-bl-sm`
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {streaming && (
                <div className="flex justify-start">
                  <div className="h-6 w-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center shrink-0 mr-2 mt-0.5">
                    <Bot size={12} />
                  </div>
                  <div className={`text-xs rounded-xl px-3 py-2 max-w-[80%] leading-relaxed whitespace-pre-wrap ${botBubble} rounded-bl-sm`}>
                    {streamText || <span className="animate-pulse">Thinking</span>}
                  </div>
                </div>
              )}
              {error && <p className="text-[10px] text-rose-500 px-1">{error}</p>}
              <div ref={endRef} />
            </div>

            {/* Quick actions */}
            <div className="px-3 flex flex-wrap gap-1.5 pb-2">
              {QUICK_ACTIONS.map((q) => (
                <button key={q} onClick={() => send(q)}
                  className={`text-[11px] px-2.5 py-1 rounded-full transition ${chipBg}`}>{q}</button>
              ))}
            </div>

            {/* Input */}
            <div className={`flex items-center gap-2 border-t px-3 py-3 ${divider}`}>
              <div className={`flex items-center gap-2 border rounded-full px-3 py-1.5 flex-1 ${inputBg}`}>
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type your question..." className="flex-1 text-xs outline-none bg-transparent" />
                <button onClick={() => send()} disabled={streaming || !input.trim()}
                  className="h-6 w-6 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0 hover:bg-violet-700 transition disabled:opacity-50">
                  <Send size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!open && (
        <button onClick={openChat}
          className="h-14 w-14 rounded-full bg-violet-600 text-white shadow-lg shadow-violet-600/30 flex items-center justify-center hover:bg-violet-700 transition hover:scale-105">
          <Sparkles size={22} />
        </button>
      )}
    </div>
  );
}