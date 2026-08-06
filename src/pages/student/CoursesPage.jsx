import { BookOpen, Search } from "lucide-react";
import { useState } from "react";
import ProgressRow from "./ProgressRow";

const allCourses = [
  { name: "Data Structures & Algorithms", pct: 88, color: "sky", code: "CS201", instructor: "Meena Adhikari" },
  { name: "Database Management System", pct: 92, color: "violet", code: "CS301", instructor: "Ram Thapa" },
  { name: "Operating Systems", pct: 75, color: "amber", code: "CS302", instructor: "Sita Rai" },
  { name: "Computer Networks", pct: 81, color: "cyan", code: "CS303", instructor: "Meena Adhikari" },
  { name: "Artificial Intelligence", pct: 78, color: "emerald", code: "CS401", instructor: "Ram Thapa" },
  { name: "Software Engineering", pct: 85, color: "sky", code: "CS304", instructor: "Sita Rai" },
  { name: "Discrete Mathematics", pct: 90, color: "violet", code: "CS202", instructor: "Hari Poudel" },
  { name: "Computer Architecture", pct: 70, color: "amber", code: "CS203", instructor: "Meena Adhikari" },
];

const filters = ["All", "In Progress", "Completed"];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = allCourses.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase());
    if (filter === "All") return matchSearch;
    if (filter === "In Progress") return matchSearch && c.pct < 100;
    if (filter === "Completed") return matchSearch && c.pct >= 100;
    return matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
        </div>
        <div className="flex gap-1.5">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-xl transition ${filter === f ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div key={c.code} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-3">
              <div className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
                <BookOpen size={18} />
              </div>
              <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${c.pct >= 80 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                {c.pct >= 80 ? "On Track" : "Needs Work"}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-slate-800">{c.name}</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{c.code} · {c.instructor}</p>
            <div className="mt-3">
              <ProgressRow name="Progress" pct={c.pct} color={c.color} />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-400 text-sm">No courses found</div>
      )}
    </div>
  );
}
