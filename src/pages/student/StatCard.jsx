const ACCENTS = {
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600" },
  sky: { bg: "bg-sky-50", text: "text-sky-600" },
  violet: { bg: "bg-violet-50", text: "text-violet-600" },
  amber: { bg: "bg-amber-50", text: "text-amber-600" },
  cyan: { bg: "bg-cyan-50", text: "text-cyan-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-600" },
};

export default function StatCard({ icon: Icon, label, value, sub, accent = "violet" }) {
  const a = ACCENTS[accent];
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col gap-3 min-w-40 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      <div className="flex items-center justify-between">
        <div className={`h-9 w-9 rounded-xl ${a.bg} ${a.text} flex items-center justify-center`}>
          <Icon size={18} />
        </div>
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-800 mt-0.5">{value}</p>
        {sub && <p className={`text-xs mt-1 ${a.text} font-medium`}>{sub}</p>}
      </div>
    </div>
  );
}
