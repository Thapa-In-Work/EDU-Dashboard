import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, UserCheck, ClipboardList, FileCheck2, Bot, Mail,
  DollarSign, Bell, TrendingUp, Award, Flame, Send, Search, ArrowRight
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, LineChart, Line, CartesianGrid, Tooltip } from "recharts";
import ParentChatbot from "./ChatbotPage";
import RoleSwitcher from "../shared/RoleSwitcher";
import AppShell from "../../components/AppShell";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: UserCheck, label: "Track Child" },
  { icon: ClipboardList, label: "Assignments" },
  { icon: FileCheck2, label: "Exam Results" },
  { icon: Bot, label: "AI Chatbot" },
  { icon: Mail, label: "Messages" },
  { icon: DollarSign, label: "Fees" },
];

const childData = {
  name: "Ananya Kumar",
  grade: "10th Grade",
  school: "EduSmart High School",
  attendance: 93,
  overallProgress: 82,
  quizAvg: 89,
  predictedGPA: "3.65 / 4.00",
  streak: 12,
};

const subjectScores = [
  { name: "Data Structures", score: 92, color: "#6C5DD3" },
  { name: "DBMS", score: 89, color: "#22C55E" },
  { name: "Operating Systems", score: 75, color: "#F59E0B" },
  { name: "Computer Networks", score: 81, color: "#06B6D4" },
  { name: "AI", score: 90, color: "#A855F7" },
];

const weeklyActivity = [
  { day: "Mon", hrs: 3.5 }, { day: "Tue", hrs: 5 }, { day: "Wed", hrs: 4 },
  { day: "Thu", hrs: 6 }, { day: "Fri", hrs: 3 }, { day: "Sat", hrs: 2 }, { day: "Sun", hrs: 1.5 },
];

const gpaTrend = [
  { m: "Feb", gpa: 3.2 }, { m: "Mar", gpa: 3.3 }, { m: "Apr", gpa: 3.4 },
  { m: "May", gpa: 3.5 }, { m: "Jun", gpa: 3.55 }, { m: "Jul", gpa: 3.65 },
];

const recentAssignments = [
  { name: "Data Structures Quiz", due: "05 Aug", status: "Pending", score: null },
  { name: "DBMS Mid-Term", due: "09 Aug", status: "Pending", score: null },
  { name: "AI Assignment", due: "15 Aug", status: "In Progress", score: null },
  { name: "OS Lab Report", due: "28 Jul", status: "Graded", score: "85%" },
  { name: "Data Structures HW", due: "25 Jul", status: "Graded", score: "92%" },
];

const fees = [
  { name: "Tuition Fee", amount: "$1,250", status: "Paid", due: "15 Jul 2026" },
  { name: "Lab Fee", amount: "$200", status: "Paid", due: "15 Jul 2026" },
  { name: "Activity Fee", amount: "$150", status: "Pending", due: "15 Aug 2026" },
  { name: "Library Fee", amount: "$80", status: "Pending", due: "15 Aug 2026" },
];

function StatCard({ icon: Icon, label, value, sub, accent }) {
  const accents = { emerald: "bg-emerald-50 text-emerald-600", sky: "bg-sky-50 text-sky-600", violet: "bg-violet-50 text-violet-600", amber: "bg-amber-50 text-amber-600", cyan: "bg-cyan-50 text-cyan-600", rose: "bg-rose-50 text-rose-600" };
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 min-w-[160px]">
      <div className={`h-9 w-9 rounded-xl ${accents[accent]} flex items-center justify-center mb-2`}><Icon size={18} /></div>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-800 mt-0.5">{value}</p>
      {sub && <p className={`text-xs mt-1 ${accents[accent]} font-medium`}>{sub}</p>}
    </div>
  );
}

function GaugeRing({ value, max = 100, size = 120, stroke = 10, color = "#6C5DD3", label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#EEF0F7" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeDasharray={c} strokeDashoffset={c - pct * c} strokeLinecap="round" />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-lg font-bold text-slate-800">{label}</span>
        {sub && <span className="text-[10px] text-slate-400">{sub}</span>}
      </div>
    </div>
  );
}

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [messages, setMessages] = useState([
    { id: 1, from: "Class Teacher", preview: "Ananya scored 92% on Data Structures quiz — great improvement!", time: "10:24 AM", unread: true },
    { id: 2, from: "EduSmart High School", preview: "Parent-teacher meeting on 16 Aug, 4:30 PM.", time: "9:02 AM", unread: true },
    { id: 3, from: "Fees Office", preview: "Your Activity Fee of $150 is due on 15 Aug.", time: "Yesterday", unread: false },
  ]);
  const [msgInput, setMsgInput] = useState("");

  function sendMessage() {
    if (!msgInput.trim()) return;
    setMessages((prev) => [{ id: Date.now(), from: "You", preview: msgInput, time: "Now", unread: false }, ...prev]);
    setMsgInput("");
  }

  const child = childData;

  return (
    <AppShell
      navItems={NAV_ITEMS.map((it) => ({ ...it, page: it.label }))}
      active={activeNav}
      onSelect={setActiveNav}
      title="Parent Dashboard"
      subtitle="Track your child's learning journey"
      brandTag="Parent Portal"
      onLogout={() => navigate("/")}
      header={
        <>
          <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-violet-200 transition">
            <Bell size={15} className="text-slate-500" />
            <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">3</span>
          </button>
          <RoleSwitcher currentRole="parent" />
        </>
      }
    >
        {activeNav === "Dashboard" && (
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6 sm:p-7 shadow-lg shadow-violet-600/15">
              <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-fuchsia-300/20 blur-2xl pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-white/70 tracking-wide uppercase">Parent Portal</p>
                  <h2 className="text-xl sm:text-2xl font-bold mt-1.5 truncate">Welcome back, Parent</h2>
                  <p className="text-sm text-white/80 mt-1">Ananya is making great progress — 82% overall with a 12-day streak.</p>
                </div>
                <button onClick={() => setActiveNav("Track Child")}
                  className="group inline-flex items-center gap-2 shrink-0 bg-white text-violet-700 text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                  Track Child
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={UserCheck} label="Attendance" value={`${child.attendance}%`} sub="↑ 5% this month" accent="sky" />
              <StatCard icon={TrendingUp} label="Overall Progress" value={`${child.overallProgress}%`} sub="↑ 12% from last month" accent="emerald" />
              <StatCard icon={Award} label="Quiz Average" value={`${child.quizAvg}%`} sub="Good performance" accent="violet" />
              <StatCard icon={Flame} label="Learning Streak" value={`${child.streak} Days`} sub="Keep it up!" accent="rose" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col items-center">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Overall Progress</h3>
                <GaugeRing value={child.overallProgress} label={`${child.overallProgress}%`} sub="Excellent" color="#22C55E" />
                <p className="text-xs text-slate-400 mt-2">AI Predicted GPA: <b className="text-slate-700">{child.predictedGPA}</b></p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Subject Scores</h3>
                <div className="space-y-2.5">
                  {subjectScores.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600">{s.name}</span>
                        <span className="text-slate-400">{s.score}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Weekly Study Hours</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={weeklyActivity}>
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Bar dataKey="hrs" fill="#6C5DD3" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">GPA Trend</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={gpaTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F7" />
                    <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[2.5, 4]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="gpa" stroke="#6C5DD3" strokeWidth={2.5} dot={{ fill: "#6C5DD3", r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Recent Assignments</h3>
                <div className="space-y-2.5">
                  {recentAssignments.map((a) => (
                    <div key={a.name} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{a.name}</p>
                        <p className="text-[10px] text-slate-400">Due: {a.due}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        a.status === "Graded" ? "bg-emerald-50 text-emerald-600" :
                        a.status === "In Progress" ? "bg-sky-50 text-sky-600" : "bg-amber-50 text-amber-600"
                      }`}>{a.score || a.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === "Track Child" && (
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white p-6 sm:p-7 shadow-lg shadow-violet-600/15">
              <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-fuchsia-300/20 blur-2xl pointer-events-none" />
              <div className="relative flex items-center gap-4 flex-wrap">
                <div className="h-14 w-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-lg font-bold shrink-0">
                  {child.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-medium text-white/70 tracking-wide uppercase">Live Tracking</p>
                  <p className="text-lg font-bold mt-0.5 truncate">{child.name}</p>
                  <p className="text-xs text-white/80">{child.grade} · {child.school}</p>
                </div>
                <span className="px-3 py-1 text-xs font-medium bg-white/20 backdrop-blur text-white rounded-full shrink-0">Live Tracking</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center">
                <p className="text-xs text-slate-400 mb-1">Attendance</p>
                <p className="text-3xl font-bold text-sky-600">{child.attendance}%</p>
                <p className="text-xs text-slate-400 mt-1">↑ 5% from last month</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center">
                <p className="text-xs text-slate-400 mb-1">Assignments Completed</p>
                <p className="text-3xl font-bold text-emerald-600">12 / 14</p>
                <p className="text-xs text-slate-400 mt-1">85.7% completion rate</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center">
                <p className="text-xs text-slate-400 mb-1">Quiz Average</p>
                <p className="text-3xl font-bold text-violet-600">{child.quizAvg}%</p>
                <p className="text-xs text-slate-400 mt-1">Above class average</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Subject Performance</h3>
                <div className="space-y-3">
                  {subjectScores.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 font-medium">{s.name}</span>
                        <span className="text-slate-400">{s.score}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">GPA Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={gpaTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F7" />
                    <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[2.5, 4]} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="gpa" stroke="#6C5DD3" strokeWidth={2.5} dot={{ fill: "#6C5DD3", r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeNav === "Assignments" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Assignments</h3>
            <div className="space-y-3">
              {recentAssignments.map((a) => (
                <div key={a.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${
                      a.status === "Graded" ? "bg-emerald-50 text-emerald-600" :
                      a.status === "In Progress" ? "bg-sky-50 text-sky-600" : "bg-amber-50 text-amber-600"
                    }`}><ClipboardList size={16} /></div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{a.name}</p>
                      <p className="text-[10px] text-slate-400">Due: {a.due}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    a.status === "Graded" ? "bg-emerald-50 text-emerald-600" :
                    a.status === "In Progress" ? "bg-sky-50 text-sky-600" : "bg-amber-50 text-amber-600"
                  }`}>{a.score || a.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === "Exam Results" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Exam Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectScores.map((s) => (
                <div key={s.name} className="p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-700">{s.name}</span>
                    <span className="text-sm font-bold" style={{ color: s.color }}>{s.score}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {s.score >= 90 ? "Excellent" : s.score >= 80 ? "Good" : s.score >= 70 ? "Average" : "Needs Improvement"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === "Fees" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Fees & Payments</h3>
            <div className="space-y-3">
              {fees.map((f) => (
                <div key={f.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition">
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{f.name}</p>
                    <p className="text-[10px] text-slate-400">Due: {f.due}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-700">{f.amount}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      f.status === "Paid" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    }`}>{f.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-between">
              <span className="text-xs font-medium">Total Due</span>
              <span className="text-sm font-bold">$230</span>
            </div>
          </div>
        )}

        {activeNav === "AI Chatbot" && <ParentChatbot />}

        {activeNav === "Messages" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-800 text-sm">Messages</h3>
                <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 text-[10px] font-semibold">
                  {messages.filter((m) => m.unread).length} unread
                </span>
              </div>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input placeholder="Search messages..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="max-h-[380px] overflow-y-auto border-b md:border-b-0 md:border-r border-slate-100">
                {messages.map((m) => (
                  <div key={m.id} className="flex items-start gap-3 p-3.5 hover:bg-slate-50 transition cursor-pointer border-b border-slate-50">
                    <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[11px] font-bold shrink-0">
                      {m.from.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-700">{m.from}</p>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">{m.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">{m.preview}</p>
                    </div>
                    {m.unread && <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0 mt-1" />}
                  </div>
                ))}
              </div>
              <div className="p-4 flex flex-col">
                <p className="text-xs font-semibold text-slate-700 mb-1">Conversation</p>
                <p className="text-[11px] text-slate-400 mb-3">Message thread will appear here. Type a quick reply below.</p>
                <div className="flex-1" />
                <div className="flex items-center gap-2">
                  <input value={msgInput} onChange={(e) => setMsgInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..." className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
                  <button onClick={sendMessage} className="h-10 w-10 rounded-xl bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white flex items-center justify-center hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25"><Send size={15} /></button>
                </div>
              </div>
            </div>
          </div>
        )}
    </AppShell>
  );
}
