import { Timer } from "lucide-react";
import PomodoroTimer from "./PomodoroTimer";
import StudyMusic from "./StudyMusic";

export default function TimerPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-2 mb-1">
        <div className="h-8 w-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
          <Timer size={16} />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-800">Pomodoro Timer</h2>
          <p className="text-[11px] text-slate-400">Stay focused with timed study sessions</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col items-center">
        <PomodoroTimer />
      </div>

      <StudyMusic />
    </div>
  );
}
