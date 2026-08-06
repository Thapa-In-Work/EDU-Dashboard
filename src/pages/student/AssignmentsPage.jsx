import { useState } from "react";
import { FileCheck2, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

const assignments = [
  { name: "Data Structures Quiz", course: "CS201", due: "05 Aug 2026", status: "Pending", type: "Quiz" },
  { name: "DBMS Mid-Term", course: "CS301", due: "09 Aug 2026", status: "Pending", type: "Exam" },
  { name: "Operating Systems Test", course: "CS302", due: "12 Aug 2026", status: "Pending", type: "Test" },
  { name: "AI Assignment", course: "CS401", due: "15 Aug 2026", status: "In Progress", type: "Assignment" },
  { name: "DBMS Assignment 3", course: "CS301", due: "02 Aug 2026", status: "Submitted", type: "Assignment" },
  { name: "OS Lab Report", course: "CS302", due: "28 Jul 2026", status: "Graded", type: "Lab", score: "85%" },
  { name: "Data Structures HW", course: "CS201", due: "25 Jul 2026", status: "Graded", type: "Homework", score: "92%" },
  { name: "Network Topology Project", course: "CS303", due: "20 Aug 2026", status: "In Progress", type: "Project" },
];

const statusLabels = {
  Pending: { label: "Pending", bg: "bg-amber-50", text: "text-amber-600", icon: Clock },
  "In Progress": { label: "In Progress", bg: "bg-sky-50", text: "text-sky-600", icon: AlertCircle },
  Submitted: { label: "Submitted", bg: "bg-violet-50", text: "text-violet-600", icon: FileCheck2 },
  Graded: { label: `Graded`, bg: "bg-emerald-50", text: "text-emerald-600", icon: CheckCircle2 },
};

const filters = ["All", "Pending", "In Progress", "Submitted", "Graded"];

export default function AssignmentsPage() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? assignments : assignments.filter((a) => a.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-1.5 flex-wrap">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-medium rounded-xl transition ${filter === f ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{f}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((a) => {
          const st = statusLabels[a.status];
          const Icon = st.icon;
          return (
            <div key={a.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`h-9 w-9 rounded-xl ${st.bg} ${st.text} flex items-center justify-center shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">{a.name}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">{a.course} · {a.type}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${st.bg} ${st.text}`}>
                  {a.status}{a.score ? ` · ${a.score}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-3 text-[11px] text-slate-400">
                <Clock size={12} />
                <span>Due: {a.due}</span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-400 text-sm">No assignments found</div>
      )}
    </div>
  );
}
