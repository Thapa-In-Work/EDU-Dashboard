import { useState, useEffect } from "react";
import { Timer, Play, Pause, RotateCcw, Settings } from "lucide-react";
import Card from "./Card";
import { recordStudySession, SUBJECTS } from "../../data/studentDataset";

export default function PomodoroTimer() {
  const [focusMin, setFocusMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(focusMin * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("focus");
  const [showSettings, setShowSettings] = useState(false);
  const [subjectId, setSubjectId] = useState(SUBJECTS[0].id);
  const [recorded, setRecorded] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setRunning(false);
          if (mode === "focus") {
            recordStudySession(subjectId, focusMin / 60);
            setRecorded((r) => r + 1);
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, subjectId, focusMin]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  function switchMode(newMode) {
    setRunning(false);
    setMode(newMode);
    setSecondsLeft((newMode === "focus" ? focusMin : breakMin) * 60);
  }

  function reset() {
    setRunning(false);
    setSecondsLeft((mode === "focus" ? focusMin : breakMin) * 60);
  }

  function applySettings() {
    setRunning(false);
    setMode("focus");
    setSecondsLeft(focusMin * 60);
    setShowSettings(false);
  }

  return (
    <Card title="Pomodoro Timer" icon={Timer}>
      <div className="flex items-center justify-center gap-2 mb-3">
        <button onClick={() => switchMode("focus")}
          className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${mode === "focus" ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"}`}>Focus</button>
        <button onClick={() => switchMode("break")}
          className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${mode === "break" ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"}`}>Break</button>
        <button onClick={() => setShowSettings(!showSettings)}
          className="ml-auto h-7 w-7 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200"><Settings size={13} /></button>
      </div>

      {showSettings && (
        <div className="mb-3 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-[11px] text-slate-500 w-20">Focus (min)</label>
            <input type="number" min="1" max="120" value={focusMin}
              onChange={(e) => setFocusMin(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-violet-200" />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[11px] text-slate-500 w-20">Break (min)</label>
            <input type="number" min="1" max="60" value={breakMin}
              onChange={(e) => setBreakMin(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-violet-200" />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[11px] text-slate-500 w-20">Subject</label>
            <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}
              className="w-full px-2 py-1 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-violet-200 bg-white">
              {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <button onClick={applySettings}
            className="w-full py-1.5 text-xs font-semibold text-white bg-violet-600 rounded-lg hover:bg-violet-700 transition">Apply</button>
        </div>
      )}

      <p className="text-center text-4xl font-bold text-slate-800 tabular-nums">{mm}:{ss}</p>
      <p className="text-center text-[10px] text-slate-400 mt-1">{mode === "focus" ? "Focus Time" : "Break Time"}</p>
      <p className="text-center text-[10px] text-violet-500 mt-0.5">{subjectId.toUpperCase()} · {recorded} session{recorded === 1 ? "" : "s"} logged</p>

      <div className="flex items-center justify-center gap-3 mt-3">
        <button onClick={() => setRunning((r) => !r)}
          className="h-10 w-10 rounded-full bg-violet-600 text-white flex items-center justify-center hover:bg-violet-700 transition">
          {running ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button onClick={reset}
          className="h-10 w-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 transition"><RotateCcw size={15} /></button>
      </div>
    </Card>
  );
}
