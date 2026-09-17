import { useMemo, useState, useEffect } from "react";
import { Sparkles, FileWarning, ClipboardList, Target, Video, FileText, BookOpen, Brain, Clock, ArrowRight, RefreshCw, Zap } from "lucide-react";
import Card from "./Card";
import { loadData } from "../../data/studentDataset";
import { getRecommendations, buildLearningPath, weeklyPlan } from "../../data/recommendations";
import { fetchAiRecommendations } from "../../lib/geminiApi";

const TYPE_ICONS = { video: Video, notes: FileText, quiz: ClipboardList, article: BookOpen };
const TYPE_LABELS = { video: "Video", notes: "Notes", quiz: "Quiz", article: "Article" };

const BAR_COLORS = {
  sky: "bg-sky-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  cyan: "bg-cyan-500",
  emerald: "bg-emerald-500",
};

function ResourceItem({ r }) {
  const Icon = TYPE_ICONS[r.type] || BookOpen;
  return (
    <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition cursor-pointer">
      <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
        <Icon size={15} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-700 leading-tight">{r.title}</p>
        <p className="text-[11px] text-slate-400">{r.typeLabel} · {r.duration} · <span className="text-violet-500">{r.subjectName}</span></p>
        <p className="text-[10px] text-slate-400">{r.reason}</p>
      </div>
    </div>
  );
}

function toResource(r, i) {
  return {
    id: `ai-${i}`,
    title: r.title,
    type: TYPE_ICONS[r.type] ? r.type : "article",
    typeLabel: TYPE_LABELS[r.type] || "Resource",
    duration: r.duration || "",
    subjectName: r.subject || "",
    reason: r.reason || "",
    priority: typeof r.priority === "number" ? r.priority : 0,
    tags: Array.isArray(r.tags) ? r.tags : [],
  };
}

export default function RecommendationsPage() {
  const data = useMemo(() => loadData(), []);
  const local = useMemo(() => getRecommendations(data), [data]);
  const path = useMemo(() => buildLearningPath(data), [data]);
  const plan = useMemo(() => weeklyPlan(data), [data]);

  const [ai, setAi] = useState(null);
  const [aiLoading, setAiLoading] = useState(true);

  function loadAi() {
    setAiLoading(true);
    fetchAiRecommendations({ ttlHours: 24 })
      .then((res) => setAi({ recommendations: Array.isArray(res.recommendations) ? res.recommendations.map(toResource) : [], cached: !!res.cached, cachedAt: res.cachedAt || "" }))
      .catch((err) => setAi({ error: err.message }))
      .finally(() => setAiLoading(false));
  }

  useEffect(() => {
    loadAi();
    return () => setAi(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeRecs = ai && !ai.error ? ai.recommendations : local.recs;
  const weakRecs = activeRecs.filter((r) => (r.priority ?? 0) === 0);
  const exploreRecs = activeRecs.filter((r) => (r.priority ?? 0) !== 0);
  const totalHours = plan.reduce((a, p) => a + p.hours, 0);
  const useGemini = ai && !ai.error && ai.recommendations.length > 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-violet-500" />
          {useGemini ? (
            <p className="text-xs text-slate-400">
              {ai.recommendations.length} Gemini-powered recommendations from your quiz history &amp; study activity
            </p>
          ) : (
            <p className="text-xs text-slate-400">
              {local.recs.length} recommendations generated from your quiz history, {local.analytics.data.attempts.length} attempts &amp; study activity
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {aiLoading && <span className="text-[11px] text-slate-400 animate-pulse">Generating with Gemini…</span>}
          {!aiLoading && useGemini && (
            <span className="flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 rounded-full px-2.5 py-1 font-medium">
              <Zap size={11} /> Gemini · {ai.cached ? "cached" : "fresh"}
            </span>
          )}
          {!aiLoading && ai && ai.error && (
            <span className="flex items-center gap-1 text-[11px] text-amber-600 bg-amber-50 rounded-full px-2.5 py-1 font-medium">
              Gemini offline — using rule-based
            </span>
          )}
          {!aiLoading && ai && ai.error && (
            <button onClick={loadAi} className="flex items-center gap-1 text-[11px] text-violet-600 hover:text-violet-700 font-medium">
              <RefreshCw size={11} /> Retry
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <Card title="Based on Your Weak Areas" icon={FileWarning}>
          <div className="space-y-1">
            {weakRecs.length === 0 && <p className="text-xs text-slate-400 py-4 text-center">No weak areas detected — great job!</p>}
            {weakRecs.slice(0, 6).map((r) => <ResourceItem key={r.id} r={r} />)}
          </div>
        </Card>

        <Card title="Recommended for You" icon={Sparkles}>
          <div className="space-y-1">
            {exploreRecs.length === 0 && <p className="text-xs text-slate-400 py-4 text-center">Take a few quizzes to get recommendations.</p>}
            {exploreRecs.slice(0, 6).map((r) => <ResourceItem key={r.id} r={r} />)}
          </div>
        </Card>

        <Card title="Weekly Study Plan" icon={Clock}>
          <div className="space-y-2.5">
            {plan.map((p) => (
              <div key={p.subject.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium truncate">{p.subject.name}</span>
                  <span className="text-slate-400 shrink-0 ml-2">{p.hours}h · {p.sessions} sessions</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${BAR_COLORS[p.subject.color] || "bg-violet-500"}`} style={{ width: `${(p.hours / totalHours) * 100}%` }} />
                </div>
              </div>
            ))}
            <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-50">
              Recommended total: <b>{totalHours}h/week</b> — higher hours on at-risk subjects
            </p>
          </div>
        </Card>
      </div>

      <Card title="Your Learning Path" icon={Target}>
        <div className="space-y-0">
          {path.map((p) => (
            <div key={p.subject.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition">
              <div className="h-8 w-8 rounded-xl bg-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {p.step}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-700">
                  {p.subject.name}
                  <span className={`ml-2 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${p.gap > 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
                    {p.gap > 0 ? `${Math.round(p.predicted ?? p.subject.composite)}% → ${p.subject.target}%` : "On target"}
                  </span>
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{p.summary}</p>
                {p.quizRec && (
                  <p className="text-[11px] text-violet-500 mt-1 flex items-center gap-1">
                    <ClipboardList size={11} /> {p.quizRec.title} · {p.weeks} week{p.weeks > 1 ? "s" : ""} plan
                  </p>
                )}
              </div>
              <ArrowRight size={14} className="text-slate-300 shrink-0 mt-2" />
            </div>
          ))}
        </div>
      </Card>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
          <Brain size={17} />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-700">How this works</p>
          <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
            {useGemini
              ? "Gemini analyses your quiz history, mastery scores, predicted GPA and at-risk subjects, then generates resource and study recommendations. Results are cached on the server for 24 hours."
              : "The recommender uses content-based filtering: it scores your mastery on every topic from quiz attempts and assignments, identifies topics below 60%, and pairs them with matching notes, videos, and practice quizzes from the resource library. Your learning path is ordered by predicted exam score so at-risk subjects get attention first."}
          </p>
        </div>
      </div>
    </div>
  );
}