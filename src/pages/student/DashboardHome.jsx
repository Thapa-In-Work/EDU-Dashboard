import { ArrowRight, BarChart3, BookOpen, ChevronRight, ClipboardList, Flame, Sparkles, Timer, TrendingUp } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis } from "recharts";
import StatCard from "./StatCard";
import Card from "./Card";
import ProgressRow from "./ProgressRow";
import AIPerformanceAnalytics from "./AIPerformanceAnalytics";
import AIRecommendations from "./AIRecommendations";

const studyActivity = [
  { day: "Mon", hrs: 3 }, { day: "Tue", hrs: 5 }, { day: "Wed", hrs: 4 },
  { day: "Thu", hrs: 6 }, { day: "Fri", hrs: 3.5 }, { day: "Sat", hrs: 2 }, { day: "Sun", hrs: 1 },
];

const myCourses = [
  { name: "Data Structures & Algo", pct: 88, color: "sky" },
  { name: "Database Management System", pct: 92, color: "violet" },
  { name: "Operating Systems", pct: 75, color: "amber" },
  { name: "Computer Networks", pct: 81, color: "cyan" },
  { name: "Artificial Intelligence", pct: 78, color: "emerald" },
];

const upcomingAssessments = [
  { name: "Data Structures Quiz", month: "AUG", day: "05" },
  { name: "DBMS Mid-Term", month: "AUG", day: "09" },
  { name: "Operating Systems Test", month: "AUG", day: "12" },
  { name: "AI Assignment", month: "AUG", day: "15" },
];

export default function DashboardHome({ onNavigate = () => {} }) {
  const name = localStorage.getItem("edusmart_student_name") || "Student";
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6 sm:p-7 shadow-lg shadow-violet-600/15">
        <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-fuchsia-300/20 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-white/70 tracking-wide uppercase">{today}</p>
            <h2 className="text-xl sm:text-2xl font-bold mt-1.5 truncate">Welcome back, {name}</h2>
            <p className="text-sm text-white/80 mt-1">You're 82% through your term. Pick up right where you left off.</p>
          </div>
          <button onClick={() => onNavigate("courses")}
            className="group inline-flex items-center gap-2 shrink-0 bg-white text-violet-700 text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl">
            Continue Learning
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Overall Progress" value="82%" sub="↑ 12% vs last month" accent="emerald" />
        <StatCard icon={Sparkles} label="AI Predicted GPA" value="3.65 / 4.00" sub="Good performance" accent="violet" />
        <StatCard icon={Timer} label="Study Hours (Week)" value="18.6 hrs" sub="↑ 2.4 hrs vs last week" accent="cyan" />
        <StatCard icon={Flame} label="Learning Streak" value="12 Days" sub="Keep it up!" accent="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card title="My Courses" icon={BookOpen} action="View All" className="xl:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {myCourses.map((c) => <ProgressRow key={c.name} name={c.name} pct={c.pct} color={c.color} />)}
          </div>
        </Card>
        <Card title="Upcoming Assessments" icon={ClipboardList} action="View All">
          <div className="space-y-2">
            {upcomingAssessments.map((a) => (
              <div key={a.name} className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-violet-500 leading-none">{a.month}</span>
                  <span className="text-sm font-bold text-slate-800 leading-tight">{a.day}</span>
                </div>
                <span className="text-xs font-medium text-slate-600 flex-1 truncate">{a.name}</span>
                <ChevronRight size={14} className="text-slate-300 shrink-0" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card title="Weekly Study Activity" icon={BarChart3} className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={studyActivity} barSize={18}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Bar dataKey="hrs" fill="#6C5DD3" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <AIPerformanceAnalytics />
      </div>

      <AIRecommendations />
    </div>
  );
}
