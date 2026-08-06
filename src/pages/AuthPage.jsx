import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap, User, ArrowRight, Shield, Users, UserCheck, ChevronLeft,
  Sun, Moon, Brain, Award, TrendingUp, BookOpen, Rocket, Sparkles, Music2,
  Trophy, Star, Zap, ShieldCheck, Check
} from "lucide-react";
import Particles from "../components/Particles";

const ROLES = [
  { value: "student", label: "Student", desc: "Access courses, assignments & AI tools", icon: User, grad: "from-violet-500 to-purple-500" },
  { value: "teacher", label: "Teacher", desc: "Manage classes, grading & insights", icon: UserCheck, grad: "from-emerald-500 to-teal-500" },
  { value: "parent", label: "Parent", desc: "Track your child's progress", icon: Users, grad: "from-sky-500 to-cyan-500" },
  { value: "admin", label: "Admin", desc: "Platform-wide management & analytics", icon: Shield, grad: "from-rose-500 to-red-500" },
];

const THEMES = [
  { id: "violet", accent: "#7c3aed", accent2: "#a855f7", glow: "rgba(124,58,237,0.55)", dot: "from-violet-500 to-purple-500" },
  { id: "emerald", accent: "#059669", accent2: "#10b981", glow: "rgba(16,185,129,0.55)", dot: "from-emerald-500 to-teal-500" },
  { id: "sky", accent: "#0284c7", accent2: "#38bdf8", glow: "rgba(56,189,248,0.55)", dot: "from-sky-500 to-cyan-500" },
  { id: "rose", accent: "#e11d48", accent2: "#fb7185", glow: "rgba(251,113,133,0.55)", dot: "from-rose-500 to-pink-500" },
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
  { icon: Brain, value: "3.65", unit: "GPA", desc: "AI-predicted score for your next exams", color: "bg-violet-500/20 text-violet-300" },
  { icon: Award, value: "18,204", unit: "certificates", desc: "earned by learners across the platform", color: "bg-amber-500/20 text-amber-300" },
  { icon: TrendingUp, value: "+92%", unit: "avg gain", desc: "in scores within the first 6 weeks", color: "bg-emerald-500/20 text-emerald-300" },
];

const FLOATERS = [
  { icon: BookOpen, cls: "top-[12%] left-[6%]", delay: "0s" },
  { icon: Rocket, cls: "top-[22%] right-[8%]", delay: "1.4s" },
  { icon: Sparkles, cls: "bottom-[30%] left-[10%]", delay: "0.7s" },
  { icon: Music2, cls: "bottom-[18%] right-[12%]", delay: "2.1s" },
  { icon: Trophy, cls: "top-[55%] left-[3%]", delay: "1s" },
];

function Magnetic({ children, strength = 16, className = "", style }) {
  const ref = useRef(null);
  function move(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${(x / r.width) * strength}px, ${(y / r.height) * strength}px)`;
  }
  function reset() { if (ref.current) ref.current.style.transform = "translate(0,0)"; }
  return (
    <span ref={ref} onMouseMove={move} onMouseLeave={reset} style={style}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}>
      {children}
    </span>
  );
}

function Typewriter({ words, className = "" }) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[wi];
    const delay = deleting ? 45 : 110;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1500);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDeleting(false); setWi((i) => (i + 1) % words.length); }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, wi, words]);
  return (
    <span className={className}>
      {text}
      <span className="inline-block w-[3px] h-[1em] ml-1 align-middle bg-current animate-pulse-soft rounded-full" />
    </span>
  );
}

function RotatingStat() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setI((v) => (v + 1) % LEFT_STATS.length), 4200);
    return () => clearInterval(iv);
  }, []);
  const s = LEFT_STATS[i];
  return (
    <div key={i} className="animate-pop bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 icon-wobble ${s.color}`}><s.icon size={22} /></div>
      <div className="min-w-0">
        <p className="text-2xl font-extrabold text-white leading-none">
          {s.value} <span className="text-sm font-semibold text-white/50">{s.unit}</span>
        </p>
        <p className="text-xs text-white/50 mt-1 truncate">{s.desc}</p>
      </div>
    </div>
  );
}

function RoleCard({ value, label, desc, icon: Icon, grad, selected, onSelect }) {
  return (
    <button type="button" onClick={() => onSelect(value)}
      className={`group relative flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all duration-200 ${
        selected
          ? "a-glow bg-[var(--a-soft)] scale-[1.01]"
          : "border-[var(--a-border)] bg-[var(--a-card)] hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--accent-glow)]"
      }`}>
      <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
        selected
          ? `bg-gradient-to-br ${grad} text-white scale-105 shadow-lg shadow-[var(--accent-glow)]`
          : "bg-[var(--a-card2)] text-[var(--a-t3)] group-hover:rotate-6 group-hover:scale-110"
      }`}>
        <Icon size={19} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[var(--a-t1)]">{label}</p>
        <p className="text-xs text-[var(--a-t3)] leading-relaxed mt-0.5">{desc}</p>
      </div>
      <span className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
        selected
          ? "bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-white animate-pop shadow-md"
          : "border-2 border-[var(--a-border)] group-hover:border-[var(--accent)]"
      }`}>
        {selected && <Check size={13} />}
      </span>
    </button>
  );
}

export default function AuthPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [themeId, setThemeId] = useState(() => localStorage.getItem("edusmart_auth_theme") || "violet");
  const [dark, setDark] = useState(() => localStorage.getItem("edusmart_auth_dark") === "1");

  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  function pickTheme(id) {
    setThemeId(id);
    localStorage.setItem("edusmart_auth_theme", id);
  }
  function toggleDark() {
    setDark((d) => {
      localStorage.setItem("edusmart_auth_dark", d ? "0" : "1");
      return !d;
    });
  }

  function handleLogin() {
    localStorage.setItem("edusmart_role", role);
    localStorage.setItem("edusmart_student_name", DISPLAY_NAMES[role]);
    navigate(DESTINATIONS[role]);
  }

  const ent = (delay) => ({ animationDelay: `${delay}ms` });

  return (
    <div
      className={`auth-page ${dark ? "auth-page--dark" : ""} a-bg min-h-screen flex font-sans relative overflow-hidden`}
      style={{ "--accent": theme.accent, "--accent2": theme.accent2, "--accent-glow": theme.glow }}
    >
      <Particles count={46} color="139,92,246" opacity={0.35} />
      <div className="a-grid absolute inset-0 pointer-events-none" />

      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full blur-3xl animate-blob"
        style={{ background: `radial-gradient(circle, ${theme.glow}, transparent 65%)` }} />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full blur-3xl animate-blob"
        style={{ background: "radial-gradient(circle, rgba(16,185,129,0.18), transparent 65%)", animationDelay: "5s" }} />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full blur-3xl animate-blob"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.15), transparent 65%)", animationDelay: "9s" }} />

      {/* ===== Left panel ===== */}
      <div className="hidden lg:flex w-[46%] flex-col justify-between p-12 relative overflow-hidden bg-[#0d1128]/90 backdrop-blur-xl border-r border-white/5">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-violet-600/25 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: "6s" }} />

        {FLOATERS.map((f) => (
          <div key={f.delay} className={`absolute ${f.cls} animate-float text-white/15 pointer-events-none`} style={{ animationDelay: f.delay }}>
            <f.icon size={34} />
          </div>
        ))}

        <div className="relative animate-fade-in">
          <div className="flex items-center gap-2.5">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] flex items-center justify-center shadow-xl" style={{ boxShadow: `0 10px 30px -8px ${theme.glow}` }}>
              <GraduationCap size={22} className="text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-white font-extrabold text-lg leading-tight">EduSmart AI</p>
              <p className="text-xs text-white/40">Learn · Assess · Grow</p>
            </div>
          </div>
        </div>

        <div className="relative space-y-6">
          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-[1.12] animate-pop" style={ent(150)}>
            Smart Learning,<br />
            <Typewriter words={["Powered by AI.", "Made for You.", "Built for Growth.", "Measured by Data."]} className="text-gradient-animate" />
          </h1>
          <p className="text-white/60 text-sm max-w-md leading-relaxed animate-pop" style={ent(300)}>
            Personalized education with AI-driven insights, real-time progress tracking, and smart
            recommendations for students, teachers, parents and admins.
          </p>

          <RotatingStat />

          <div className="animate-pop" style={ent(450)}>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {["RK", "AS", "SG", "MA"].map((ini, i) => (
                  <div key={ini} className={`h-9 w-9 rounded-full border-2 border-[#0d1128] flex items-center justify-center text-[10px] font-bold text-white ${["bg-violet-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500"][i]}`}>{ini}</div>
                ))}
              </div>
              <div className="text-xs">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={12} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-white/50 mt-0.5"><b className="text-white">4.9/5</b> from 1,200+ learners</p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-white/30 animate-fade-in">&copy; 2026 EduSmart AI. All rights reserved.</p>
      </div>

      {/* ===== Right panel ===== */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
          <div className="w-full max-w-[460px]">
            <div className="flex items-center justify-between mb-6 animate-fade-in">
            <button onClick={() => navigate("/")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--a-t3)] hover:text-[var(--accent)] transition-colors">
              <ChevronLeft size={14} /> Back to home
            </button>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[var(--a-card)] border border-[var(--a-border)] rounded-full p-1">
                {THEMES.map((t) => (
                  <button key={t.id} onClick={() => pickTheme(t.id)} aria-label={`${t.id} theme`}
                    className={`h-5 w-5 rounded-full bg-gradient-to-br ${t.dot} transition-all duration-200 ${themeId === t.id ? "ring-2 ring-offset-2 ring-offset-transparent scale-110" : "opacity-60 hover:opacity-100"}`}
                    style={themeId === t.id ? { boxShadow: `0 0 10px ${t.glow}`, "--tw-ring-color": t.accent } : {}} />
                ))}
              </div>
              <button onClick={toggleDark} aria-label="Toggle dark mode"
                className="h-9 w-9 rounded-full bg-[var(--a-card)] border border-[var(--a-border)] flex items-center justify-center text-[var(--a-t2)] hover:text-[var(--accent)] hover:rotate-12 transition-all">
                {dark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-2.5 mb-6 justify-center animate-fade-in">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] flex items-center justify-center shadow-lg">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-[var(--a-t1)] font-extrabold text-sm">EduSmart AI</p>
              <p className="text-[10px] text-[var(--a-t3)]">Learn · Assess · Grow</p>
            </div>
          </div>

          <div className="a-glass rounded-3xl p-7 sm:p-8 lg:p-9 relative overflow-hidden"
            style={{ boxShadow: `0 24px 70px -20px ${theme.glow}` }}>
            <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl pointer-events-none animate-blob"
              style={{ background: `radial-gradient(circle, ${theme.glow}, transparent 70%)` }} />
            <div className="absolute top-0 left-10 right-10 h-px bg-linear-to-r from-transparent via-[var(--accent)] to-transparent" />

            <div className="relative animate-pop" style={ent(120)}>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] bg-[var(--a-soft)] rounded-full px-3 py-1.5">
                <Zap size={11} /> Welcome back
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-[var(--a-t1)]">Choose your portal</h2>
              <p className="text-sm text-[var(--a-t3)] mt-1.5 leading-relaxed">Select your role to enter the demo dashboard</p>
            </div>

            <div className="relative mt-7 animate-pop" style={ent(240)}>
              <div className="flex items-center gap-2 mb-3.5">
                <span className="h-4 w-1 rounded-full bg-linear-to-b from-[var(--accent)] to-[var(--accent2)]" />
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--a-t2)]">I am a</label>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {ROLES.map((r) => (
                  <RoleCard key={r.value} {...r} selected={role === r.value} onSelect={setRole} />
                ))}
              </div>
            </div>

            <div className="relative mt-7 pt-6 border-t border-[var(--a-border)] animate-pop" style={ent(360)}>
              <Magnetic className="block w-full relative">
                <button onClick={handleLogin}
                  className="btn-shine btn-glow group flex items-center justify-center gap-2 text-white text-sm font-bold py-3.5 px-10 rounded-2xl mx-auto w-full max-w-[300px] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_18px_45px_-10px_var(--accent-glow)] active:scale-[0.97]">
                  Enter as {ROLES.find((r) => r.value === role)?.label}
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </Magnetic>
            </div>

            <p className="relative text-[11px] text-[var(--a-t3)] text-center mt-5 bg-[var(--a-card2)] border border-[var(--a-border)] rounded-xl py-3 px-3 animate-pop" style={ent(440)}>
              <ShieldCheck size={12} className="inline mr-1 text-[var(--accent)] align-[-2px]" />
              Testing mode: no email or password required
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
