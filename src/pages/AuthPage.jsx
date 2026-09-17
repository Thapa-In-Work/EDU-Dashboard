import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap, User, ArrowRight, Shield, Users, UserCheck, ChevronLeft,
  ShieldCheck, BookOpen
} from "lucide-react";

const ROLES = [
  { value: "student", label: "Student", desc: "Access courses, assignments & AI tools", icon: User },
  { value: "teacher", label: "Teacher", desc: "Manage classes, grading & insights", icon: UserCheck },
  { value: "parent", label: "Parent", desc: "Track your child's progress", icon: Users },
  { value: "admin", label: "Admin", desc: "Platform-wide management & analytics", icon: Shield },
];

const DESTINATIONS = {
  student: "/dashboard",
  teacher: "/teacher",
  parent: "/parent",
  admin: "/admin",
};

const DISPLAY_NAMES = {
  student: "Student",
  teacher: "Teacher",
  parent: "Parent",
  admin: "Admin",
};

const LEFT_STATS = [
  { value: "18,204", unit: "certificates", desc: "earned by learners across the platform" },
  { value: "+92%", unit: "avg gain", desc: "in scores within the first 6 weeks" },
  { value: "2,400+", unit: "students", desc: "learning on the platform today" },
];

export default function AuthPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");

  function handleLogin() {
    localStorage.setItem("edusmart_role", role);
    localStorage.setItem("edusmart_student_name", DISPLAY_NAMES[role]);
    navigate(DESTINATIONS[role]);
  }

  return (
    <div className="bg-[#f7f7fb] min-h-screen flex font-sans">
      {/* Left brand panel */}
      <div className="hidden lg:flex w-[46%] flex-col justify-between p-12 bg-[#12142B]">
        <div className="flex items-center gap-2.5">
          <div className="h-11 w-11 rounded-xl bg-violet-600 flex items-center justify-center">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-white font-extrabold text-lg leading-tight">EduSmart AI</p>
            <p className="text-xs text-white/50">Learn · Assess · Grow</p>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-[1.15]">
            Smart learning,<br />personalized for you.
          </h1>
          <p className="text-white/60 text-sm max-w-md leading-relaxed">
            Personalized education with AI-driven insights, real-time progress tracking, and smart
            recommendations for students, teachers, parents and admins.
          </p>

          <div className="space-y-2.5">
            {LEFT_STATS.map((s) => (
              <div key={s.unit} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4">
                <p className="text-xl font-extrabold text-white">
                  {s.value} <span className="text-xs font-semibold text-white/50">{s.unit}</span>
                </p>
                <p className="text-xs text-white/50 flex-1">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {["RK", "AS", "SG", "MA"].map((ini, i) => (
                <div key={ini} className={`h-9 w-9 rounded-full border-2 border-[#12142B] flex items-center justify-center text-[10px] font-bold text-white ${["bg-violet-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500"][i]}`}>{ini}</div>
              ))}
            </div>
            <p className="text-xs text-white/50">4.9/5 from 1,200+ learners</p>
          </div>
        </div>

        <p className="text-xs text-white/30">&copy; 2026 EduSmart AI. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[460px]">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => navigate("/")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-violet-600 transition-colors">
              <ChevronLeft size={14} /> Back to home
            </button>
            <div className="lg:hidden flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-violet-600 flex items-center justify-center">
                <GraduationCap size={18} className="text-white" />
              </div>
              <p className="text-sm font-extrabold text-slate-900">EduSmart AI</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-violet-600 bg-violet-50 rounded-full px-3 py-1.5">
                <BookOpen size={11} /> Welcome back
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-slate-900">Choose your portal</h2>
              <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">Select your role to enter the demo dashboard</p>
            </div>

            <div className="mt-7">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-3">I am a</label>
              <div className="grid grid-cols-1 gap-3">
                {ROLES.map((r) => (
                  <button key={r.value} type="button"
                    onClick={() => setRole(r.value)}
                    className={`relative flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-colors ${
                      role === r.value
                        ? "border-violet-500 bg-violet-50"
                        : "border-slate-200 bg-white hover:border-violet-300"
                    }`}>
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
                      role === r.value ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"
                    }`}>
                      <r.icon size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">{r.label}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{r.desc}</p>
                    </div>
                    <span className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border ${
                      role === r.value ? "bg-violet-600 border-violet-600 text-white" : "border-slate-300"
                    }`}>
                      {role === r.value && <ArrowRight size={12} />}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-100">
              <button onClick={handleLogin}
                className="btn-primary flex items-center justify-center gap-2 text-white text-sm font-bold py-3.5 px-10 rounded-xl mx-auto w-full max-w-[300px]">
                Enter as {ROLES.find((r) => r.value === role)?.label}
                <ArrowRight size={15} />
              </button>
            </div>

            <p className="text-[11px] text-slate-400 text-center mt-5 bg-slate-50 border border-slate-100 rounded-xl py-3 px-3">
              <ShieldCheck size={12} className="inline mr-1 text-violet-500 align-[-2px]" />
              Testing mode: no email or password required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}