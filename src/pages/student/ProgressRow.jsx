const ACCENTS = {
  emerald: { bar: "bg-emerald-500" },
  sky: { bar: "bg-sky-500" },
  violet: { bar: "bg-violet-500" },
  amber: { bar: "bg-amber-500" },
  cyan: { bar: "bg-cyan-500" },
  rose: { bar: "bg-rose-500" },
};

export default function ProgressRow({ name, pct, color }) {
  const a = ACCENTS[color];
  return (
    <div className="mb-3 last:mb-0">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-600 font-medium">{name}</span>
        <span className="text-slate-400">{pct}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full ${a.bar} rounded-full`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
