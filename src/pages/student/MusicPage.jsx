import { Music2 } from "lucide-react";
import StudyMusic from "./StudyMusic";

export default function MusicPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-2 mb-1">
        <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
          <Music2 size={16} />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-800">Study Music</h2>
          <p className="text-[11px] text-slate-400">Focus-enhancing background audio</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <StudyMusic />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <h3 className="font-semibold text-slate-800 text-sm mb-2">Why Study Music?</h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Background music can improve concentration, reduce stress, and enhance cognitive performance during study sessions. Lo-fi and ambient music are particularly effective for maintaining focus during long study periods.
        </p>
      </div>
    </div>
  );
}
