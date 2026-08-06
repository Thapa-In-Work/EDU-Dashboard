import { Construction } from "lucide-react";

export default function PlaceholderPage({ title = "Coming Soon", icon: Icon = Construction }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-16 w-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
        <Icon size={28} />
      </div>
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      <p className="text-sm text-slate-400 mt-1">This section is under development</p>
    </div>
  );
}
