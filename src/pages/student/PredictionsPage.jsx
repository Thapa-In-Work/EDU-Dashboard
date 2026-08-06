import { useMemo } from "react";
import {
  Brain, TrendingUp, TrendingDown, Minus, AlertTriangle, Target, Clock,
  Sparkles, ShieldAlert, CheckCircle2, LineChart as LineChartIcon, CalendarClock
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, Cell } from "recharts";
import Card from "./Card";
import StatCard from "./StatCard";
import { loadData, getAnalyticsCached } from "../../data/studentDataset";

const HEX = {
  sky: "#0EA5E9",
  violet: "#8B5CF6",
  amber: "#F59E0B",
  cyan: "#06B6D4",
  emerald: "#10B981",
  rose: "#F43F5E",
};

const BAR_COLORS = {
  sky: "bg-sky-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  cyan: "bg-cyan-500",
  emerald: "bg-emerald-500",
};

const TREND_META = {
  Improving: { icon: TrendingUp, cls: "text-emerald-600" },
  Declining: { icon: TrendingDown, cls: "text-rose-500" },
  Stable: { icon: Minus, cls: "text-slate-500" },
};

function riskOf(s) {
  if (s.predicted == null) return { label: "No data", cls: "text-slate-400", bg: "bg-slate-100", icon: Minus };
  if (s.predicted < s.target) return { label: "At Risk", cls: "text-rose-600", bg: "bg-rose-50", icon: ShieldAlert };
  if (s.predicted < s.target + 8) return { label: "Watch", cls: "text-amber-600", bg: "bg-amber-50", icon: AlertTriangle };
  return { label: "On Track", cls: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle2 };
}

export default function PredictionsPage() {
  const analytics = useMemo(() => getAnalyticsCached(loadData()), []);

  const trendPoints = useMemo(() => {
    const maxAttempts = Math.max(1, ...analytics.subjects.map((s) => s.attempts.length));
    return Array.from({ length: maxAttempts }, (_, i) => {
      const row = { attempt: `Q${i + 1}` };
      analytics.subjects.forEach((s) => {
        row[s.code] = s.attempts[i]?.score ?? null;
      });
      return row;
    });
  }, [analytics]);

  const barData = analytics.subjects.map((s) => ({
    name: s.code,
    predicted: s.predicted ?? s.composite,
    target: s.target,
  }));

  const TrendIcon = TREND_META[analytics.overallTrend].icon;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Brain size={16} className="text-violet-500" />
        <p className="text-xs text-slate-400">
          Forecasts use linear regression over your {analytics.data.attempts.length} quiz attempts and {analytics.data.sessions.length} study sessions
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        <StatCard icon={Brain} label="Predicted GPA" value={analytics.predictedGpa} sub="/ 4.00 scale" accent="violet" />
        <StatCard icon={ShieldAlert} label="Subjects at Risk" value={analytics.atRisk.length} sub={`of ${analytics.subjects.length} subjects`} accent="rose" />
        <StatCard icon={TrendIcon} label="Overall Trend" value={analytics.overallTrend} sub="regression slope" accent="emerald" />
        <StatCard icon={Clock} label="Weekly Study" value={`${analytics.totalWeeklyHours} hrs`} sub="recommended" accent="sky" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <Card title="Predicted Exam Scores" icon={Target}>
          <div className="space-y-3">
            {analytics.subjects.map((s) => {
              const risk = riskOf(s);
              const RiskIcon = risk.icon;
              const pred = s.predicted ?? s.composite;
              return (
                <div key={s.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${BAR_COLORS[s.color]}`} />
                      {s.name}
                      <span className="text-[10px] text-slate-400">{s.examDate.slice(5)}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-slate-400">Target {s.target}%</span>
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 ${risk.bg} ${risk.cls}`}>
                        <RiskIcon size={10} /> {risk.label}
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
                    <div className={`h-full rounded-full ${BAR_COLORS[s.color]}`} style={{ width: `${Math.min(pred, 100)}%` }} />
                    <div className="absolute top-0 h-full w-0.5 bg-slate-500/60" style={{ left: `${s.target}%` }} title={`Target ${s.target}%`} />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Predicted <b className={pred >= s.target ? "text-emerald-600" : "text-amber-600"}>{pred}%</b>
                    {s.slope !== 0 && ` · slope ${s.slope > 0 ? "+" : ""}${s.slope.toFixed(1)} pts/attempt`}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Predicted vs Target" icon={LineChartIcon}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip cursor={{ fill: "#f1f0ff" }} />
              <Bar dataKey="predicted" name="Predicted" radius={[4, 4, 0, 0]}>
                {barData.map((d, i) => (
                  <Cell key={i} fill={d.predicted >= d.target ? HEX.emerald : d.predicted >= d.target - 8 ? HEX.amber : HEX.rose} />
                ))}
              </Bar>
              <Bar dataKey="target" name="Target" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-[11px] text-slate-400 mt-2">Predicted score (colored) vs your target (grey) for the next exam per subject.</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <Card title="Performance Trends" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendPoints}>
              <XAxis dataKey="attempt" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip />
              {analytics.subjects.map((s) => (
                <Line key={s.id} type="monotone" dataKey={s.code} stroke={HEX[s.color]} strokeWidth={2}
                  dot={{ r: 3 }} connectNulls />
              ))}
            </LineChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-2">
            {analytics.subjects.map((s) => (
              <span key={s.id} className="flex items-center gap-1 text-[11px] text-slate-500">
                <span className="h-2 w-2 rounded-full" style={{ background: HEX[s.color] }} /> {s.code}
              </span>
            ))}
          </div>
        </Card>

        <Card title="Risk Assessment" icon={ShieldAlert}>
          <div className="space-y-2">
            {analytics.subjects
              .sort((a, b) => (a.predicted ?? 50) - (b.predicted ?? 50))
              .map((s) => {
                const risk = riskOf(s);
                const RiskIcon = risk.icon;
                const gap = s.target - (s.predicted ?? s.composite);
                return (
                  <div key={s.id} className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100">
                    <div className={`h-8 w-8 rounded-lg ${risk.bg} ${risk.cls} flex items-center justify-center shrink-0`}>
                      <RiskIcon size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700">{s.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {gap > 0
                          ? `${gap} points below target · ${Math.ceil(gap / 8)} weeks of focused study advised`
                          : `Above target by ${Math.abs(gap)} points`}
                      </p>
                    </div>
                    <span className={`text-xs font-bold shrink-0 ${risk.cls}`}>
                      {s.predicted ?? "—"}%
                    </span>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
          <Sparkles size={17} />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <CalendarClock size={13} /> Forecast method
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
            Each subject's predicted exam score comes from ordinary least squares linear regression fitted to your
            chronological quiz scores (x = date, y = score), extrapolated to the next exam date. The regression slope
            also drives the overall trend. Treat these as study planning signals, not guaranteed grades — your actual
            result improves with consistent practice, which is exactly what the recommendation engine suggests.
          </p>
        </div>
      </div>
    </div>
  );
}
