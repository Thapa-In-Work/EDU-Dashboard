import { useMemo } from "react";
import { BookOpen, ClipboardList, Sparkles, Target, FileText, Video } from "lucide-react";
import Card from "./Card";
import { loadData } from "../../data/studentDataset";
import { getRecommendations } from "../../data/recommendations";

const TYPE_ICONS = {
  video: Video,
  notes: FileText,
  quiz: ClipboardList,
  article: BookOpen,
};

export default function AIRecommendations() {
  const { recs } = useMemo(() => getRecommendations(loadData()), []);
  const top = recs.slice(0, 4);
  const pathEntry = top.find((r) => r.priority === 0);

  return (
    <Card title="AI Recommendations" icon={Sparkles} action="View All">
      <div className="space-y-3">
        {top.length === 0 && (
          <p className="text-xs text-slate-400 py-3 text-center">Complete quizzes to unlock personalized recommendations.</p>
        )}
        {top.map((r) => {
          const Icon = TYPE_ICONS[r.type] || BookOpen;
          return (
            <div key={r.id} className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
                <Icon size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-700 leading-tight">{r.title}</p>
                <p className="text-[11px] text-slate-400">{r.typeLabel} · {r.reason}</p>
              </div>
              {pathEntry && r.id === pathEntry.id && <Target size={13} className="text-amber-500 shrink-0 ml-auto" />}
            </div>
          );
        })}
        {recs.length > 0 && <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-50">{recs.length} recommendations generated from your data</p>}
      </div>
    </Card>
  );
}
