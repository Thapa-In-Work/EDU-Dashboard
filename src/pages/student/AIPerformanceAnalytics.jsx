import { useMemo } from "react";
import { BarChart3, TrendingUp, TrendingDown, Minus } from "lucide-react";
import Card from "./Card";
import GaugeRing from "./GaugeRing";
import { loadData, getAnalyticsCached } from "../../data/studentDataset";

const TREND_META = {
  Improving: { icon: TrendingUp, cls: "text-emerald-600" },
  Declining: { icon: TrendingDown, cls: "text-rose-500" },
  Stable: { icon: Minus, cls: "text-slate-500" },
};

export default function AIPerformanceAnalytics() {
  const analytics = useMemo(() => getAnalyticsCached(loadData()), []);
  const TrendIcon = TREND_META[analytics.overallTrend].icon;

  const weakest = analytics.subjects
    .filter((s) => s.predicted != null)
    .sort((a, b) => a.predicted - b.predicted)[0];

  return (
    <Card title="AI Performance Analytics" icon={BarChart3} action="Live">
      <div className="flex items-center gap-4">
        <GaugeRing value={parseFloat(analytics.predictedGpa)} max={4} label={analytics.predictedGpa} sub="/ 4.00" color="#6C5DD3" />
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <TrendIcon size={13} className={TREND_META[analytics.overallTrend].cls} />
            <span className="text-slate-500">Learning trend: <b className={TREND_META[analytics.overallTrend].cls}>{analytics.overallTrend}</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-slate-500">Strong topics: <b className="text-slate-700">{analytics.strongTopics.length}</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="text-slate-500">Weak topics: <b className="text-slate-700">{analytics.weakTopics.length}</b></span>
          </div>
          <p className="text-slate-400 pt-1 border-t border-slate-50">
            {weakest
              ? `Focus on ${weakest.name} — predicted ${weakest.predicted}% vs ${weakest.target}% target`
              : "Complete a few quizzes to unlock predictions."}
          </p>
        </div>
      </div>
    </Card>
  );
}
