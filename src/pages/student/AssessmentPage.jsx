import { FileCheck2, Play, RotateCcw, Award, CheckCircle2, XCircle, Clock, Loader2, ChevronRight, Trophy, BarChart3, TrendingUp, CalendarCheck2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import Card from "./Card";
import { recordQuizAttempt } from "../../data/studentDataset";

const HISTORY_KEY = "edusmart_quiz_history";

const API_BASE = "https://opentdb.com/api.php";

const FALLBACK_CATEGORIES = [
  { id: 9, name: "General Knowledge" },
  { id: 18, name: "Computers" },
  { id: 19, name: "Mathematics" },
  { id: 17, name: "Science & Nature" },
  { id: 12, name: "Music" },
  { id: 22, name: "Geography" },
  { id: 23, name: "History" },
];

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function decodeHtml(str) {
  const doc = new DOMParser().parseFromString(str, "text/html");
  return doc.documentElement.textContent || str;
}

const DIFFICULTIES = [
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

export default function AssessmentPage() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [setup, setSetup] = useState({
    category: 9,
    difficulty: "medium",
    amount: 5,
  });
  const [phase, setPhase] = useState("setup");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [showReview, setShowReview] = useState(false);
  const [history, setHistory] = useState(loadHistory);
  const timerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    fetch(`${API_BASE}?amount=50&type=multiple`)
      .then((r) => r.json())
      .then((d) => {
        if (d.results && d.results.length) {
          const ids = [...new Set(d.results.map((q) => q.category))];
          const cats = ids.map((c) => ({ id: c, name: c }));
          if (cats.length >= 3) setCategories(cats);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (phase !== "quiz") return;
    setTimeLeft(30);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          nextQuestion(null);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  async function startQuiz() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${API_BASE}?amount=${setup.amount}&category=${setup.category}&difficulty=${setup.difficulty}&type=multiple`
      );
      const data = await res.json();
      if (data.response_code !== 0 || !data.results?.length) {
        setError("Could not load questions. Try different settings or check your connection.");
        setLoading(false);
        return;
      }
      setQuestions(data.results.map((q) => ({
        question: decodeHtml(q.question),
        correct: decodeHtml(q.correct_answer),
        options: shuffle([...q.incorrect_answers.map(decodeHtml), decodeHtml(q.correct_answer)]),
        category: decodeHtml(q.category),
        difficulty: q.difficulty,
      })));
      setCurrent(0);
      setAnswers([]);
      setResult(null);
      setShowReview(false);
      setPhase("quiz");
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function nextQuestion(answer) {
    clearInterval(timerRef.current);
    const newAnswers = [...answers];
    newAnswers[current] = answer;
    setAnswers(newAnswers);
    if (current + 1 >= questions.length) {
      finishQuiz(newAnswers);
    } else {
      setCurrent((c) => c + 1);
    }
  }

  function finishQuiz(finalAnswers) {
    const correctCount = questions.reduce((acc, q, i) => acc + (finalAnswers[i] === q.correct ? 1 : 0), 0);
    const percentage = Math.round((correctCount / questions.length) * 100);
    const passed = percentage >= 60;
    const r = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      dateISO: new Date().toISOString().slice(0, 10),
      total: questions.length,
      correct: correctCount,
      percentage,
      passed,
      category: questions[0]?.category || "Quiz",
      difficulty: questions[0]?.difficulty || setup.difficulty,
    };
    recordQuizAttempt(r);
    setResult(r);
    setHistory((prev) => [r, ...prev].slice(0, 20));
    setPhase("result");
  }

  function reset() {
    setPhase("setup");
    setQuestions([]);
    setAnswers([]);
    setResult(null);
    setShowReview(false);
    setError("");
  }

  const avgScore = history.length
    ? Math.round(history.reduce((a, h) => a + h.percentage, 0) / history.length)
    : 0;

  const chartData = [...history].reverse().map((h, i) => ({ attempt: `#${i + 1}`, score: h.percentage }));

  return (
    <div className="space-y-5">
      {phase === "setup" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2">
            <Card title="Take a Quiz" icon={FileCheck2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[11px] text-slate-500 font-medium">Category</label>
                  <select value={setup.category} onChange={(e) => setSetup((s) => ({ ...s, category: Number(e.target.value) }))}
                    className="w-full mt-1 px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-500 font-medium">Difficulty</label>
                  <select value={setup.difficulty} onChange={(e) => setSetup((s) => ({ ...s, difficulty: e.target.value }))}
                    className="w-full mt-1 px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                    {DIFFICULTIES.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-500 font-medium">Number of Questions</label>
                  <select value={setup.amount} onChange={(e) => setSetup((s) => ({ ...s, amount: Number(e.target.value) }))}
                    className="w-full mt-1 px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                    {[5, 10, 15, 20].map((n) => <option key={n} value={n}>{n} questions</option>)}
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={startQuiz} disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition disabled:opacity-60">
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                    {loading ? "Loading..." : "Start Quiz"}
                  </button>
                </div>
              </div>
              {error && <p className="text-xs text-rose-500 bg-rose-50 rounded-xl p-3">{error}</p>}
              <p className="text-[11px] text-slate-400 mt-3">
                Questions are fetched live from the Open Trivia Database API. Each question has a 30 second timer.
              </p>
            </Card>

            {history.length > 0 && (
              <Card title="Result History" icon={BarChart3} className="mt-5">
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={chartData}>
                    <XAxis dataKey="attempt" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
                    <Tooltip cursor={{ fill: "#f1f0ff" }} />
                    <Bar dataKey="score" fill="#6C5DD3" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}
          </div>

          <div className="space-y-5">
            <Card title="Performance Summary" icon={TrendingUp}>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-violet-50">
                  <p className="text-[11px] text-slate-400 font-medium">Quizzes Taken</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">{history.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50">
                  <p className="text-[11px] text-slate-400 font-medium">Average Score</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">{avgScore}%</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50">
                  <p className="text-[11px] text-slate-400 font-medium">Best Score</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {history.length ? `${Math.max(...history.map((h) => h.percentage))}%` : "—"}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-sky-50">
                  <p className="text-[11px] text-slate-400 font-medium">Pass Rate</p>
                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {history.length ? `${Math.round((history.filter((h) => h.passed).length / history.length) * 100)}%` : "—"}
                  </p>
                </div>
              </div>
            </Card>

            <Card title="Recent Attempts" icon={CalendarCheck2}>
              <div className="space-y-2">
                {history.slice(0, 5).map((h) => (
                  <div key={h.id} className="flex items-center justify-between text-xs p-2 rounded-xl hover:bg-slate-50">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-700 truncate">{h.category}</p>
                      <p className="text-[10px] text-slate-400">{h.date} · {h.correct}/{h.total}</p>
                    </div>
                    <span className={`text-xs font-bold shrink-0 ${h.passed ? "text-emerald-600" : "text-rose-500"}`}>{h.percentage}%</span>
                  </div>
                ))}
                {history.length === 0 && <p className="text-xs text-slate-400 text-center py-2">No attempts yet.</p>}
              </div>
            </Card>
          </div>
        </div>
      )}

      {phase === "quiz" && questions.length > 0 && (
        <div className="max-w-3xl mx-auto">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-slate-400">
                Question {current + 1} of {questions.length}
              </span>
              <span className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${timeLeft <= 5 ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-600"}`}>
                <Clock size={12} /> {timeLeft}s
              </span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-5">
              <div className="h-full bg-violet-600 rounded-full transition-all" style={{ width: `${((current) / questions.length) * 100}%` }} />
            </div>
            <p className="text-[11px] text-violet-500 font-medium mb-1">{questions[current].category}</p>
            <h3 className="text-sm font-semibold text-slate-800 leading-relaxed mb-5">{questions[current].question}</h3>
            <div className="space-y-2">
              {questions[current].options.map((opt, i) => (
                <button key={i} onClick={() => nextQuestion(opt)}
                  className="w-full text-left px-4 py-3 text-sm text-slate-700 border border-slate-200 rounded-xl hover:border-violet-400 hover:bg-violet-50 transition flex items-center gap-3">
                  <span className="h-6 w-6 rounded-lg bg-slate-100 text-slate-500 text-[11px] font-bold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
            <button onClick={() => nextQuestion(null)} className="mt-4 text-xs text-slate-400 hover:text-slate-600 font-medium">
              Skip question
            </button>
          </Card>
        </div>
      )}

      {phase === "result" && result && (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <div className={`mx-auto h-20 w-20 rounded-full flex items-center justify-center mb-4 ${result.passed ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500"}`}>
              <Trophy size={34} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">{result.passed ? "Congratulations!" : "Keep Practicing"}</h2>
            <p className="text-xs text-slate-400 mt-1">{result.category} · {result.difficulty} · {result.date}</p>
            <p className={`text-5xl font-bold mt-4 ${result.passed ? "text-emerald-600" : "text-rose-500"}`}>{result.percentage}%</p>
            <p className="text-sm text-slate-500 mt-2">
              {result.correct} of {result.total} questions answered correctly
            </p>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mt-4">
              <div className={`h-full rounded-full ${result.passed ? "bg-emerald-500" : "bg-rose-500"}`} style={{ width: `${result.percentage}%` }} />
            </div>
            <div className="flex items-center justify-center gap-2 mt-5">
              <button onClick={reset}
                className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
                <RotateCcw size={14} /> Take Another Quiz
              </button>
              <button onClick={() => setShowReview(!showReview)}
                className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-violet-600 bg-violet-50 rounded-xl hover:bg-violet-100 transition">
                <ChevronRight size={14} className={showReview ? "rotate-90" : ""} /> Review Answers
              </button>
            </div>
          </div>

          {showReview && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-4">Answer Review</h3>
              <div className="space-y-4">
                {questions.map((q, i) => {
                  const userAns = answers[i];
                  const isCorrect = userAns === q.correct;
                  return (
                    <div key={i} className="p-3 rounded-xl border border-slate-100">
                      <p className="text-xs font-semibold text-slate-700 mb-2">
                        <span className="text-slate-400 mr-1">Q{i + 1}.</span>
                        {q.question}
                      </p>
                      <div className={`flex items-start gap-2 text-[11px] rounded-lg p-2 ${isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                        {isCorrect ? <CheckCircle2 size={13} className="shrink-0 mt-0.5" /> : <XCircle size={13} className="shrink-0 mt-0.5" />}
                        <span>
                          {isCorrect
                            ? `Correct answer: ${q.correct}`
                            : <>Your answer: <b>{userAns || "No answer"}</b> · Correct: <b>{q.correct}</b></>}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === "setup" && history.length === 0 && (
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <Award size={12} /> Score 60% or higher to pass and earn a certificate.
        </div>
      )}
    </div>
  );
}
