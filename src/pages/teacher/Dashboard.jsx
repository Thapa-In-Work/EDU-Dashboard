import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, Users, ClipboardList, Bot, Sparkles,
  Calendar, Mail, Bell, Search,
  Plus, Pencil, Trash2, X, Check, Ban, TrendingUp, Send, ArrowRight,
  FileCheck2, School
} from "lucide-react";
import TeacherChatbot from "./ChatbotPage";
import RoleSwitcher from "../shared/RoleSwitcher";
import AppShell from "../../components/AppShell";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: BookOpen, label: "My Courses" },
  { icon: Users, label: "Applications" },
  { icon: ClipboardList, label: "Assignments" },
  { icon: FileCheck2, label: "Grading" },
  { icon: Bot, label: "AI Chatbot" },
  { icon: Sparkles, label: "AI Insights" },
  { icon: Calendar, label: "Calendar" },
  { icon: Mail, label: "Messages" },
];

const initialCourses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS201", students: 42, status: "Active", schedule: "Mon/Wed 10AM" },
  { id: 2, name: "Database Management System", code: "CS301", students: 38, status: "Active", schedule: "Tue/Thu 2PM" },
  { id: 3, name: "Operating Systems", code: "CS302", students: 35, status: "Active", schedule: "Mon/Wed 1PM" },
  { id: 4, name: "Software Engineering", code: "CS304", students: 28, status: "Inactive", schedule: "Fri 9AM" },
];

const initialApplications = [
  { id: 1, student: "Rajesh Kumar", email: "rajesh@edu.com", course: "Data Structures & Algorithms", date: "28 Jul 2026", status: "Pending" },
  { id: 2, student: "Ananya Sharma", email: "ananya@edu.com", course: "Database Management System", date: "27 Jul 2026", status: "Pending" },
  { id: 3, student: "Sita Gurung", email: "sita@edu.com", course: "Operating Systems", date: "26 Jul 2026", status: "Approved" },
  { id: 4, student: "Bikash Thapa", email: "bikash@edu.com", course: "Data Structures & Algorithms", date: "25 Jul 2026", status: "Rejected" },
  { id: 5, student: "Prakash Rai", email: "prakash@edu.com", course: "Database Management System", date: "24 Jul 2026", status: "Pending" },
];

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-400" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [courses, setCourses] = useState(initialCourses);
  const [applications, setApplications] = useState(initialApplications);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", code: "", schedule: "", status: "Active" });
  const [assignments, setAssignments] = useState([
    { id: 1, title: "AVL Tree Implementation", course: "CS201", due: "10 Aug 2026", submissions: 35, total: 42 },
    { id: 2, title: "Normalization Exercise", course: "CS301", due: "12 Aug 2026", submissions: 28, total: 38 },
    { id: 3, title: "Process Scheduling Lab", course: "CS302", due: "14 Aug 2026", submissions: 12, total: 35 },
    { id: 4, title: "Software Design Doc", course: "CS304", due: "18 Aug 2026", submissions: 0, total: 28 },
  ]);
  const [assignForm, setAssignForm] = useState({ title: "", course: "CS201", due: "" });
  const [assignModal, setAssignModal] = useState(false);
  const [gradings, setGradings] = useState([
    { id: 1, student: "Rajesh Kumar", course: "CS201", assignment: "AVL Tree Implementation", score: "" },
    { id: 2, student: "Ananya Sharma", course: "CS301", assignment: "Normalization Exercise", score: "" },
    { id: 3, student: "Sita Gurung", course: "CS302", assignment: "Process Scheduling Lab", score: "" },
    { id: 4, student: "Prakash Rai", course: "CS301", assignment: "Normalization Exercise", score: "" },
  ]);
  const [messages, setMessages] = useState([
    { id: 1, from: "Ananya Sharma", preview: "Could you clarify the deadline for assignment 2?", time: "9:41 AM", unread: true },
    { id: 2, from: "Department Office", preview: "Faculty meeting rescheduled to Thursday 3PM.", time: "8:15 AM", unread: true },
    { id: 3, from: "Rajesh Kumar", preview: "Thanks for the feedback on my lab report!", time: "Yesterday", unread: false },
  ]);
  const [msgInput, setMsgInput] = useState("");

  const avgGrade = gradings.filter((g) => g.score !== "").reduce((s, g) => s + Number(g.score), 0) /
    (gradings.filter((g) => g.score !== "").length || 1);
  const atRisk = courses.filter((c) => c.status === "Active").map((c) => ({ ...c, atRisk: Math.floor(c.students * 0.12) }));
  const teacherEvents = [
    { date: "10 Aug", title: "CS201 Lecture", tag: "Class", color: "bg-violet-500" },
    { date: "12 Aug", title: "Assignment 2 due", tag: "Deadline", color: "bg-amber-500" },
    { date: "14 Aug", title: "Faculty meeting", tag: "Meeting", color: "bg-sky-500" },
    { date: "18 Aug", title: "Midterm grades due", tag: "Grading", color: "bg-rose-500" },
  ];

  function addAssignment(e) {
    e.preventDefault();
    setAssignments((prev) => [...prev, {
      id: Math.max(...prev.map((a) => a.id), 0) + 1,
      ...assignForm,
      submissions: 0,
      total: courses.find((c) => c.code === assignForm.course)?.students || 0,
    }]);
    setAssignForm({ title: "", course: "CS201", due: "" });
    setAssignModal(false);
  }

  function sendMessage() {
    if (!msgInput.trim()) return;
    setMessages((prev) => [{ id: Date.now(), from: "You", preview: msgInput, time: "Now", unread: false }, ...prev]);
    setMsgInput("");
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function openAdd() { setEditing(null); setForm({ name: "", code: "", schedule: "", status: "Active" }); setModal(true); }

  function openEdit(c) { setEditing(c); setForm({ name: c.name, code: c.code, schedule: c.schedule, status: c.status }); setModal(true); }

  function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      setCourses((prev) => prev.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    } else {
      setCourses((prev) => [...prev, { ...form, id: Math.max(...prev.map((c) => c.id), 0) + 1, students: 0 }]);
    }
    setModal(false);
  }

  function deleteCourse(id) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  function handleApplication(id, status) {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  }

  const totalCourses = courses.length;
  const totalStudents = courses.reduce((s, c) => s + c.students, 0);
  const pendingApps = applications.filter((a) => a.status === "Pending").length;

  return (
    <AppShell
      navItems={NAV_ITEMS.map((it) => ({ ...it, page: it.label }))}
      active={activeNav}
      onSelect={setActiveNav}
      title="Teacher Dashboard"
      subtitle="Manage classes with AI-powered insights"
      brandTag="Teacher Portal"
      onLogout={() => navigate("/")}
      header={
        <>
          <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-violet-200 transition">
            <Bell size={15} className="text-slate-500" />
            <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">{pendingApps}</span>
          </button>
          <RoleSwitcher currentRole="teacher" />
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
                  <p className="text-[11px] font-medium text-white/70 tracking-wide uppercase">Teaching Hub</p>
                  <h2 className="text-xl sm:text-2xl font-bold mt-1.5 truncate">Welcome back, Professor</h2>
                  <p className="text-sm text-white/80 mt-1">You have {totalCourses} active courses and {pendingApps} applications awaiting review.</p>
                </div>
                <button onClick={() => setActiveNav("My Courses")}
                  className="group inline-flex items-center gap-2 shrink-0 bg-white text-violet-700 text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                  Manage Courses
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-linear-to-br from-violet-500 to-purple-500 text-white flex items-center justify-center mb-2"><School size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">My Courses</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{totalCourses}</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center mb-2"><Users size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Total Students</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{totalStudents}</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center mb-2"><ClipboardList size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Pending Applications</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">{pendingApps}</p>
                <p className="text-xs text-amber-600 font-medium mt-1">Requires review</p>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <div className="h-9 w-9 rounded-xl bg-linear-to-br from-sky-500 to-cyan-500 text-white flex items-center justify-center mb-2"><TrendingUp size={18} /></div>
                <p className="text-xs text-slate-400 font-medium">Avg. Class Score</p>
                <p className="text-2xl font-bold text-slate-800 mt-0.5">78%</p>
                <p className="text-xs text-sky-600 font-medium mt-1">↑ 4% this month</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">My Courses</h3>
                <div className="space-y-2.5">
                  {courses.map((c) => (
                    <div key={c.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{c.name}</p>
                        <p className="text-[10px] text-slate-400">{c.code} · {c.schedule}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500">{c.students} students</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>{c.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Recent Applications</h3>
                <div className="space-y-2.5">
                  {applications.slice(0, 4).map((a) => (
                    <div key={a.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{a.student}</p>
                        <p className="text-[10px] text-slate-400">{a.course} · {a.date}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        a.status === "Approved" ? "bg-emerald-50 text-emerald-600" :
                        a.status === "Rejected" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                      }`}>{a.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === "My Courses" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 text-sm">Course Management</h3>
              <button onClick={openAdd} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
                <Plus size={14} /> Add Course
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Course Name</th>
                    <th className="py-3 pr-4 font-medium">Code</th>
                    <th className="py-3 pr-4 font-medium">Schedule</th>
                    <th className="py-3 pr-4 font-medium">Students</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4 font-semibold text-slate-700">{c.name}</td>
                      <td className="py-3 pr-4 text-slate-500 font-mono">{c.code}</td>
                      <td className="py-3 pr-4 text-slate-500">{c.schedule}</td>
                      <td className="py-3 pr-4 text-slate-500">{c.students}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"}`}>{c.status}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => openEdit(c)} className="h-8 w-8 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 flex items-center justify-center" title="Edit"><Pencil size={14} /></button>
                          <button onClick={() => deleteCourse(c.id)} className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center" title="Delete"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Modal open={modal} onClose={() => setModal(false)} title={editing ? "Edit Course" : "Add Course"}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Course Name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Course Code</label>
                  <input name="code" value={form.code} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Schedule</label>
                  <input name="schedule" value={form.schedule} onChange={handleChange} placeholder="e.g. Mon/Wed 10AM" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex gap-3 justify-end pt-2">
                  <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
                    {editing ? "Update Course" : "Add Course"}
                  </button>
                </div>
              </form>
            </Modal>
          </div>
        )}

        {activeNav === "Applications" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Student Course Applications</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Student</th>
                    <th className="py-3 pr-4 font-medium">Email</th>
                    <th className="py-3 pr-4 font-medium">Course</th>
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 pr-4 font-medium">Status</th>
                    <th className="py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((a) => (
                    <tr key={a.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-[11px] font-bold">
                            {a.student.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="font-semibold text-slate-700">{a.student}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-500">{a.email}</td>
                      <td className="py-3 pr-4 text-slate-500">{a.course}</td>
                      <td className="py-3 pr-4 text-slate-500">{a.date}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          a.status === "Approved" ? "bg-emerald-50 text-emerald-600" :
                          a.status === "Rejected" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                        }`}>{a.status}</span>
                      </td>
                      <td className="py-3">
                        {a.status === "Pending" ? (
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => handleApplication(a.id, "Approved")}
                              className="h-8 w-8 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 flex items-center justify-center" title="Approve">
                              <Check size={14} />
                            </button>
                            <button onClick={() => handleApplication(a.id, "Rejected")}
                              className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center" title="Reject">
                              <Ban size={14} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeNav === "Assignments" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 text-sm">Assignment Management</h3>
              <button onClick={() => setAssignModal(true)} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
                <Plus size={14} /> New Assignment
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Title</th>
                    <th className="py-3 pr-4 font-medium">Course</th>
                    <th className="py-3 pr-4 font-medium">Due Date</th>
                    <th className="py-3 pr-4 font-medium">Submissions</th>
                    <th className="py-3 font-medium">Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((a) => {
                    const pct = a.total ? Math.round((a.submissions / a.total) * 100) : 0;
                    return (
                      <tr key={a.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                        <td className="py-3 pr-4 font-semibold text-slate-700">{a.title}</td>
                        <td className="py-3 pr-4 text-slate-500 font-mono">{a.course}</td>
                        <td className="py-3 pr-4 text-slate-500">{a.due}</td>
                        <td className="py-3 pr-4 text-slate-500">{a.submissions} / {a.total}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-[10px] text-slate-400">{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Modal open={assignModal} onClose={() => setAssignModal(false)} title="New Assignment">
              <form onSubmit={addAssignment} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Assignment Title</label>
                  <input value={assignForm.title} onChange={(e) => setAssignForm({ ...assignForm, title: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block">Course</label>
                    <select value={assignForm.course} onChange={(e) => setAssignForm({ ...assignForm, course: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 bg-white">
                      {courses.map((c) => <option key={c.id} value={c.code}>{c.code}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block">Due Date</label>
                    <input value={assignForm.due} onChange={(e) => setAssignForm({ ...assignForm, due: e.target.value })}
                      placeholder="e.g. 20 Aug 2026" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" required />
                  </div>
                </div>
                <div className="flex gap-3 justify-end pt-2">
                  <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">Create Assignment</button>
                </div>
              </form>
            </Modal>
          </div>
        )}

        {activeNav === "Grading" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-1">Grading Portal</h3>
            <p className="text-xs text-slate-400 mb-4">Enter a score out of 100 for each submission.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="py-3 pr-4 font-medium">Student</th>
                    <th className="py-3 pr-4 font-medium">Course</th>
                    <th className="py-3 pr-4 font-medium">Assignment</th>
                    <th className="py-3 font-medium">Score / 100</th>
                  </tr>
                </thead>
                <tbody>
                  {gradings.map((g) => (
                    <tr key={g.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[11px] font-bold">
                            {g.student.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="font-semibold text-slate-700">{g.student}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-slate-500 font-mono">{g.course}</td>
                      <td className="py-3 pr-4 text-slate-500">{g.assignment}</td>
                      <td className="py-3">
                        <input type="number" min="0" max="100" value={g.score}
                          onChange={(e) => setGradings((prev) => prev.map((x) => x.id === g.id ? { ...x, score: e.target.value } : x))}
                          className="w-20 px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center justify-between bg-violet-50 border border-violet-100 rounded-xl px-4 py-3">
              <p className="text-xs font-medium text-violet-700">Average class score (entered grades)</p>
              <p className="text-sm font-bold text-violet-700">{gradings.filter((g) => g.score !== "").length ? `${avgGrade.toFixed(1)}%` : "—"}</p>
            </div>
          </div>
        )}

        {activeNav === "AI Chatbot" && <TeacherChatbot />}

        {activeNav === "AI Insights" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Class Performance</h3>
                <div className="space-y-3.5">
                  {courses.filter((c) => c.status === "Active").map((c) => {
                    const pct = 70 + ((c.id * 7) % 22);
                    return (
                      <div key={c.id}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600 font-medium">{c.name}</span>
                          <span className="text-slate-400">{pct}% avg</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${pct >= 80 ? "bg-emerald-500" : pct >= 72 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 p-3 rounded-xl bg-sky-50 border border-sky-100 flex items-start gap-2">
                  <Sparkles size={15} className="text-sky-600 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-sky-700 leading-relaxed">
                    AI note: OS students are ~7% below target on scheduling topics. Consider adding a practice lab before the midterm.
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Students At Risk</h3>
                <div className="space-y-2.5">
                  {atRisk.map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-rose-50/60 border border-rose-100">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{c.name}</p>
                        <p className="text-[10px] text-slate-400">{c.code}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 text-[10px] font-semibold">~{c.atRisk} students</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 mt-3">Based on recent quiz scores and submission delays predicted by the AI model.</p>
              </div>
            </div>
          </div>
        )}

        {activeNav === "Calendar" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Upcoming Schedule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {teacherEvents.map((ev) => (
                <div key={ev.title} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-violet-200 transition">
                  <div className={`h-10 w-10 rounded-xl ${ev.color} text-white flex flex-col items-center justify-center text-[9px] font-bold shrink-0`}>
                    {ev.date.split(" ")[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-700">{ev.title}</p>
                    <p className="text-[10px] text-slate-400">{ev.date}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-medium">{ev.tag}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === "Messages" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input placeholder="Search messages..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="max-h-[380px] overflow-y-auto border-b md:border-b-0 md:border-r border-slate-100">
                {messages.map((m) => (
                  <div key={m.id} className="flex items-start gap-3 p-3.5 hover:bg-slate-50 transition cursor-pointer border-b border-slate-50">
                    <div className="h-9 w-9 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-[11px] font-bold shrink-0">
                      {m.from.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-700">{m.from}</p>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">{m.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">{m.preview}</p>
                    </div>
                    {m.unread && <span className="h-2 w-2 rounded-full bg-violet-500 shrink-0 mt-1" />}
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
