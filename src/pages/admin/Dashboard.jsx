import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, BookOpen, DollarSign, ShieldCheck, Search,
  Plus, Pencil, Trash2, X, Bell, GraduationCap, Sparkles, Settings, Activity,
  Bot, ArrowRight
} from "lucide-react";
import AdminChatbot from "./ChatbotPage";
import RoleSwitcher from "../shared/RoleSwitcher";
import AppShell from "../../components/AppShell";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";

const revenueByMonth = [
  { m: "Feb", v: 5200 }, { m: "Mar", v: 5800 }, { m: "Apr", v: 5400 },
  { m: "May", v: 6100 }, { m: "Jun", v: 6800 }, { m: "Jul", v: 7100 },
];

const enrollmentByCourse = [
  { name: "CS201", v: 42 }, { name: "CS301", v: 38 }, { name: "CS302", v: 35 },
  { name: "CS303", v: 31 }, { name: "CS401", v: 28 },
];

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Users" },
  { icon: BookOpen, label: "Courses" },
  { icon: Activity, label: "Analytics" },
  { icon: Sparkles, label: "AI Insights" },
  { icon: Bot, label: "AI Chatbot" },
  { icon: DollarSign, label: "Revenue" },
  { icon: ShieldCheck, label: "System Health" },
  { icon: Settings, label: "Settings" },
];

const ROLES = ["Student", "Teacher", "Parent", "Admin"];
const STATUSES = ["Active", "Pending", "Suspended"];

const initialUsers = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh@edu.com", role: "Student", status: "Active", joined: "Jan 2026", courses: 5 },
  { id: 2, name: "Meena Adhikari", email: "meena@edu.com", role: "Teacher", status: "Active", joined: "Nov 2025", courses: 4 },
  { id: 3, name: "Sita Gurung", email: "sita@edu.com", role: "Student", status: "Active", joined: "Mar 2026", courses: 3 },
  { id: 4, name: "Hari Poudel", email: "hari@edu.com", role: "Parent", status: "Pending", joined: "Jul 2026", courses: 0 },
  { id: 5, name: "Ananya Sharma", email: "ananya@edu.com", role: "Student", status: "Active", joined: "Feb 2026", courses: 4 },
  { id: 6, name: "Bikash Thapa", email: "bikash@edu.com", role: "Student", status: "Active", joined: "Jan 2026", courses: 3 },
  { id: 7, name: "Prakash Rai", email: "prakash@edu.com", role: "Student", status: "Suspended", joined: "Dec 2025", courses: 2 },
  { id: 8, name: "Meena Adhikari", email: "meena.t@edu.com", role: "Teacher", status: "Active", joined: "Nov 2025", courses: 4 },
];

const initialCourses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS201", instructor: "Meena Adhikari", students: 42, status: "Active" },
  { id: 2, name: "Database Management System", code: "CS301", instructor: "Meena Adhikari", students: 38, status: "Active" },
  { id: 3, name: "Operating Systems", code: "CS302", instructor: "Ram Thapa", students: 35, status: "Active" },
  { id: 4, name: "Computer Networks", code: "CS303", instructor: "Sita Rai", students: 31, status: "Active" },
  { id: 5, name: "Artificial Intelligence", code: "CS401", instructor: "Ram Thapa", students: 28, status: "Active" },
  { id: 6, name: "Software Engineering", code: "CS304", instructor: "Sita Rai", students: 33, status: "Inactive" },
];

function StatCard({ icon: Icon, label, value, sub, accent }) {
  const accents = {
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    sky: "bg-sky-50 text-sky-600",
    amber: "bg-amber-50 text-amber-600",
    cyan: "bg-cyan-50 text-cyan-600",
  };
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 min-w-[160px]">
      <div className="flex items-center justify-between mb-2">
        <div className={`h-9 w-9 rounded-xl ${accents[accent]} flex items-center justify-center`}>
          <Icon size={18} />
        </div>
      </div>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-800 mt-0.5">{value}</p>
      {sub && <p className={`text-xs mt-1 ${accents[accent]} font-medium`}>{sub}</p>}
    </div>
  );
}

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

function ConfirmDialog({ open, onClose, onConfirm, title, message }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm font-medium text-white bg-rose-600 rounded-xl hover:bg-rose-700 transition">Delete</button>
        </div>
      </div>
    </div>
  );
}

function Input({ label, name, value, onChange, type = "text", required, placeholder }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</label>
      <input
        name={name} value={value} onChange={onChange} type={type}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition"
        required={required}
      />
    </div>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</label>
      <select
        name={name} value={value} onChange={onChange}
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function UserForm({ data, onChange, onSubmit, editing }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input label="Full Name" name="name" value={data.name} onChange={onChange} required />
      <Input label="Email" name="email" type="email" value={data.email} onChange={onChange} required />
      <Select label="Role" name="role" value={data.role} onChange={onChange} options={ROLES} />
      <Select label="Status" name="status" value={data.status} onChange={onChange} options={STATUSES} />
      <Input label="Courses Enrolled" name="courses" type="number" value={data.courses} onChange={onChange} />
      <div className="flex gap-3 justify-end pt-2">
        <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
          {editing ? "Update User" : "Add User"}
        </button>
      </div>
    </form>
  );
}

function CourseForm({ data, onChange, onSubmit, editing }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input label="Course Name" name="name" value={data.name} onChange={onChange} required />
      <Input label="Course Code" name="code" value={data.code} onChange={onChange} required />
      <Input label="Instructor" name="instructor" value={data.instructor} onChange={onChange} required />
      <Input label="Enrolled Students" name="students" type="number" value={data.students} onChange={onChange} />
      <Select label="Status" name="status" value={data.status} onChange={onChange} options={["Active", "Inactive"]} />
      <div className="flex gap-3 justify-end pt-2">
        <button type="submit" className="px-6 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
          {editing ? "Update Course" : "Add Course"}
        </button>
      </div>
    </form>
  );
}

function UserTable({ users, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users
      .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q))
      .sort((a, b) => {
        const val = a[sortKey] < b[sortKey] ? -1 : 1;
        return sortDir === "asc" ? val : -val;
      });
  }, [users, search, sortKey, sortDir]);

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  }

  const SortIcon = ({ col }) => (
    sortKey === col ? (sortDir === "asc" ? "\u25B2" : "\u25BC") : "\u25C6"
  );

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100">
              <th className="py-3 pr-4 font-medium cursor-pointer select-none" onClick={() => toggleSort("name")}>
                Name <SortIcon col="name" />
              </th>
              <th className="py-3 pr-4 font-medium cursor-pointer select-none" onClick={() => toggleSort("email")}>
                Email <SortIcon col="email" />
              </th>
              <th className="py-3 pr-4 font-medium cursor-pointer select-none" onClick={() => toggleSort("role")}>
                Role <SortIcon col="role" />
              </th>
              <th className="py-3 pr-4 font-medium cursor-pointer select-none" onClick={() => toggleSort("status")}>
                Status <SortIcon col="status" />
              </th>
              <th className="py-3 pr-4 font-medium">Courses</th>
              <th className="py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">No users found</td></tr>
            )}
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-[11px] font-bold shrink-0">
                      {u.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="font-semibold text-slate-700">{u.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-slate-500">{u.email}</td>
                <td className="py-3 pr-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-violet-50 text-violet-600">{u.role}</span>
                </td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    u.status === "Active" ? "bg-emerald-50 text-emerald-600" :
                    u.status === "Pending" ? "bg-amber-50 text-amber-600" :
                    "bg-rose-50 text-rose-600"
                  }`}>{u.status}</span>
                </td>
                <td className="py-3 pr-4 text-slate-500">{u.courses}</td>
                <td className="py-3">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onEdit(u)} className="h-8 w-8 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 flex items-center justify-center transition" title="Edit">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => onDelete(u)} className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center transition" title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CourseTable({ courses, onEdit, onDelete }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return courses.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q));
  }, [courses, search]);

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100">
              <th className="py-3 pr-4 font-medium">Course Name</th>
              <th className="py-3 pr-4 font-medium">Code</th>
              <th className="py-3 pr-4 font-medium">Instructor</th>
              <th className="py-3 pr-4 font-medium">Students</th>
              <th className="py-3 pr-4 font-medium">Status</th>
              <th className="py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="py-8 text-center text-slate-400">No courses found</td></tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                <td className="py-3 pr-4 font-semibold text-slate-700">{c.name}</td>
                <td className="py-3 pr-4 text-slate-500 font-mono">{c.code}</td>
                <td className="py-3 pr-4 text-slate-500">{c.instructor}</td>
                <td className="py-3 pr-4 text-slate-500">{c.students}</td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
                  }`}>{c.status}</span>
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onEdit(c)} className="h-8 w-8 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 flex items-center justify-center transition" title="Edit">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => onDelete(c)} className="h-8 w-8 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center transition" title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const emptyUser = { name: "", email: "", role: "Student", status: "Active", courses: 0 };
const emptyCourse = { name: "", code: "", instructor: "", students: 0, status: "Active" };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");

  const [users, setUsers] = useState(initialUsers);
  const [courses, setCourses] = useState(initialCourses);

  const [userModal, setUserModal] = useState(false);
  const [courseModal, setCourseModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [userForm, setUserForm] = useState(emptyUser);
  const [courseForm, setCourseForm] = useState(emptyCourse);

  const [userTab, setUserTab] = useState("Students");
  const [confirm, setConfirm] = useState({ open: false, item: null, type: "" });

  function openAddUser() { setEditingUser(null); setUserForm(emptyUser); setUserModal(true); }
  function openEditUser(u) { setEditingUser(u); setUserForm({ ...u }); setUserModal(true); }

  function openAddCourse() { setEditingCourse(null); setCourseForm(emptyCourse); setCourseModal(true); }
  function openEditCourse(c) { setEditingCourse(c); setCourseForm({ ...c }); setCourseModal(true); }

  function handleUserChange(e) { setUserForm((prev) => ({ ...prev, [e.target.name]: e.target.value })); }
  function handleCourseChange(e) { setCourseForm((prev) => ({ ...prev, [e.target.name]: e.target.value, students: e.target.name === "students" ? Number(e.target.value) : prev.students })); }

  function handleUserSubmit(e) {
    e.preventDefault();
    if (editingUser) {
      setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...userForm, id: u.id } : u)));
    } else {
      setUsers((prev) => [...prev, { ...userForm, id: Math.max(...prev.map((u) => u.id), 0) + 1, joined: new Date().toLocaleString("en-US", { month: "short", year: "numeric" }) }]);
    }
    setUserModal(false);
  }

  function handleCourseSubmit(e) {
    e.preventDefault();
    if (editingCourse) {
      setCourses((prev) => prev.map((c) => (c.id === editingCourse.id ? { ...courseForm, id: c.id } : c)));
    } else {
      setCourses((prev) => [...prev, { ...courseForm, id: Math.max(...prev.map((c) => c.id), 0) + 1 }]);
    }
    setCourseModal(false);
  }

  function requestDelete(item, type) { setConfirm({ open: true, item, type }); }

  function confirmDelete() {
    const { item, type } = confirm;
    if (type === "user") setUsers((prev) => prev.filter((u) => u.id !== item.id));
    if (type === "course") setCourses((prev) => prev.filter((c) => c.id !== item.id));
    setConfirm({ open: false, item: null, type: "" });
  }

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === "Active").length;
  const totalCourses = courses.length;
  const totalStudents = users.filter((u) => u.role === "Student").length;

  return (
    <AppShell
      navItems={NAV_ITEMS.map((it) => ({ ...it, page: it.label }))}
      active={activeNav}
      onSelect={setActiveNav}
      title="Admin Dashboard"
      subtitle="Platform-wide management & control"
      brandTag="Admin Panel"
      onLogout={() => navigate("/")}
      header={
        <>
          <button className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-violet-200 transition">
            <Bell size={15} className="text-slate-500" />
            <span className="absolute -top-1 -right-1 h-4 w-4 text-[9px] bg-rose-500 text-white rounded-full flex items-center justify-center">4</span>
          </button>
          <RoleSwitcher currentRole="admin" />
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
                  <p className="text-[11px] font-medium text-white/70 tracking-wide uppercase">Admin Panel</p>
                  <h2 className="text-xl sm:text-2xl font-bold mt-1.5 truncate">Welcome back, Admin</h2>
                  <p className="text-sm text-white/80 mt-1">{totalUsers} users across {totalCourses} courses · ${"7,100"} revenue this month.</p>
                </div>
                <button onClick={() => setActiveNav("Analytics")}
                  className="group inline-flex items-center gap-2 shrink-0 bg-white text-violet-700 text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                  View Analytics
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={Users} label="Total Users" value={totalUsers} sub={`${activeUsers} active`} accent="violet" />
              <StatCard icon={BookOpen} label="Total Courses" value={totalCourses} accent="sky" />
              <StatCard icon={GraduationCap} label="Total Students" value={totalStudents} sub={`${users.filter((u) => u.role === "Teacher").length} teachers`} accent="emerald" />
              <StatCard icon={DollarSign} label="Monthly Revenue" value="$7,100" sub="↑ 14.5%" accent="cyan" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Recent Users</h3>
                <div className="space-y-2.5">
                  {users.slice(0, 5).map((u) => (
                    <div key={u.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-[11px] font-bold">
                          {u.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-700">{u.name}</p>
                          <p className="text-[10px] text-slate-400">{u.role} · {u.joined}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        u.status === "Active" ? "bg-emerald-50 text-emerald-600" :
                        u.status === "Pending" ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600"
                      }`}>{u.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">Active Courses</h3>
                <div className="space-y-2.5">
                  {courses.filter((c) => c.status === "Active").slice(0, 5).map((c) => (
                    <div key={c.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{c.name}</p>
                        <p className="text-[10px] text-slate-400">{c.code} · {c.instructor}</p>
                      </div>
                      <span className="text-[10px] text-slate-500">{c.students} students</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === "Users" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {["Students", "Teachers", "Parents"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setUserTab(t)}
                    className={`px-4 py-2 text-xs font-medium rounded-xl transition ${
                      userTab === t ? "bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-sm" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button onClick={openAddUser} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
                <Plus size={14} /> Add User
              </button>
            </div>
            <UserTable
              users={users.filter((u) => u.role === userTab.slice(0, -1))}
              onEdit={openEditUser}
              onDelete={(u) => requestDelete(u, "user")}
            />

            <Modal open={userModal} onClose={() => setUserModal(false)} title={editingUser ? "Edit User" : "Add User"}>
              <UserForm data={userForm} onChange={handleUserChange} onSubmit={handleUserSubmit} editing={!!editingUser} />
            </Modal>
          </div>
        )}

        {activeNav === "Courses" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 text-sm">Course Management</h3>
              <button onClick={openAddCourse} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-xl hover:from-violet-700 hover:via-purple-700 hover:to-fuchsia-700 transition shadow-md shadow-violet-600/25">
                <Plus size={14} /> Add Course
              </button>
            </div>
            <CourseTable courses={courses} onEdit={openEditCourse} onDelete={(c) => requestDelete(c, "course")} />

            <Modal open={courseModal} onClose={() => setCourseModal(false)} title={editingCourse ? "Edit Course" : "Add Course"}>
              <CourseForm data={courseForm} onChange={handleCourseChange} onSubmit={handleCourseSubmit} editing={!!editingCourse} />
            </Modal>
          </div>
        )}

        {activeNav === "Analytics" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-6 rounded-xl bg-gradient-to-br from-violet-50 to-white border border-violet-100">
                <p className="text-3xl font-bold text-violet-600">{totalUsers}</p>
                <p className="text-xs text-slate-500 mt-1">Total Registered Users</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100">
                <p className="text-3xl font-bold text-emerald-600">{totalCourses}</p>
                <p className="text-xs text-slate-500 mt-1">Active Courses</p>
              </div>
              <div className="p-6 rounded-xl bg-gradient-to-br from-amber-50 to-white border border-amber-100">
                <p className="text-3xl font-bold text-amber-600">{users.filter((u) => u.status === "Pending").length}</p>
                <p className="text-xs text-slate-500 mt-1">Pending Approvals</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Enrollment by Course</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={enrollmentByCourse}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="v" fill="#6C5DD3" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-3">Role Distribution</h3>
                <div className="space-y-3">
                  {["Student", "Teacher", "Parent", "Admin"].map((r) => {
                    const count = users.filter((u) => u.role === r).length;
                    const pct = totalUsers ? Math.round((count / totalUsers) * 100) : 0;
                    const colors = { Student: "bg-violet-500", Teacher: "bg-emerald-500", Parent: "bg-sky-500", Admin: "bg-rose-500" };
                    return (
                      <div key={r}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600 font-medium">{r}</span>
                          <span className="text-slate-400">{count} · {pct}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${colors[r]} rounded-full`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeNav === "AI Insights" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-4 rounded-xl bg-rose-50 text-rose-700 border border-rose-100">
              <p className="font-semibold text-sm">Churn Risk</p>
              <p className="text-xs mt-1 text-rose-600/80">41 students inactive for 14+ days.</p>
              <p className="text-2xl font-bold mt-2">41</p>
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
              <p className="font-semibold text-sm">Engagement</p>
              <p className="text-xs mt-1 text-emerald-600/80">AI Chatbot usage grew 32% this month.</p>
              <p className="text-2xl font-bold mt-2">+32%</p>
            </div>
            <div className="p-4 rounded-xl bg-violet-50 text-violet-700 border border-violet-100">
              <p className="font-semibold text-sm">Top Course</p>
              <p className="text-xs mt-1 text-violet-600/80">DBMS has the highest completion rate.</p>
              <p className="text-2xl font-bold mt-2">94%</p>
            </div>
          </div>
        )}

        {activeNav === "AI Chatbot" && <AdminChatbot />}

        {activeNav === "Revenue" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard icon={DollarSign} label="Monthly Revenue" value="$7,100" sub="↑ 14.5%" accent="cyan" />
              <StatCard icon={DollarSign} label="Subscriptions" value="1,240" accent="violet" />
              <StatCard icon={DollarSign} label="Avg. Per Student" value="$5.70" accent="emerald" />
              <StatCard icon={DollarSign} label="Pending Invoices" value="18" sub="$1,140 due" accent="amber" />
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
              <h3 className="font-semibold text-slate-800 text-sm mb-3">Revenue Trend (last 6 months)</h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={revenueByMonth}>
                  <XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="v" fill="#22C55E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeNav === "System Health" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">System Status</h3>
            <div className="space-y-3">
              {[
                { label: "API Server", status: "Operational", pct: 100 },
                { label: "Database", status: "Operational", pct: 100 },
                { label: "AI Service", status: "Degraded", pct: 85 },
                { label: "Storage", status: "Operational", pct: 100 },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${s.status === "Operational" ? "bg-emerald-500" : "bg-amber-500"}`} />
                    <span className="text-xs font-medium text-slate-700">{s.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] font-medium ${s.status === "Operational" ? "text-emerald-600" : "text-amber-600"}`}>{s.status}</span>
                    <span className="text-[11px] text-slate-400">{s.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === "Settings" && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-semibold text-slate-800 text-sm mb-4">Platform Settings</h3>
            <div className="space-y-4 text-sm">
              {["Enable Registration", "Maintenance Mode", "AI Features", "Email Notifications"].map((s) => (
                <div key={s} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <span className="text-slate-600">{s}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={s !== "Maintenance Mode"} />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:ring-2 peer-focus:ring-violet-200 rounded-full peer peer-checked:bg-violet-600 transition after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        <ConfirmDialog
          open={confirm.open}
          onClose={() => setConfirm({ open: false, item: null, type: "" })}
          onConfirm={confirmDelete}
          title={`Delete ${confirm.type === "user" ? "User" : "Course"}`}
          message={`Are you sure you want to delete "${confirm.item?.name}"? This action cannot be undone.`}
        />
    </AppShell>
  );
}
