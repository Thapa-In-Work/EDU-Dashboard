import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap, ArrowRight, Sparkles, Brain, Music2, StickyNote, Timer,
  FileCheck2, Calendar, Award, Bot, Users, UserCheck, Shield, CheckCircle2,
  Play, Star, Quote, Zap, ChevronDown, Menu, X, Heart,
  Rocket, Lock, BookOpen, Target, TrendingUp,
  Globe, Share2, MessageCircle, Send,
  Check, ShieldCheck
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis } from "recharts";
import BackToTop from "../components/BackToTop";
import NotificationBell from "../components/NotificationBell";

/* ---------------- data ---------------- */

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const FEATURES = [
  { icon: Sparkles, title: "AI Recommendations", desc: "Personalized study resources matched to your weak topics, powered by content-based filtering.", tag: "AI" },
  { icon: Brain, title: "Predictive Analytics", desc: "Linear-regression forecasts of your exam scores, GPA and subject risk — with trend insights.", tag: "AI" },
  { icon: Bot, title: "AI Chatbot Tutor", desc: "A 24/7 assistant that answers your questions and even explains your analytics in plain words.", tag: "NEW" },
  { icon: FileCheck2, title: "Smart Quizzes", desc: "Live quizzes from real question banks with instant results, review and certificates.", tag: "HOT" },
  { icon: StickyNote, title: "Notes & Highlighter", desc: "Upload notes, annotate key concepts with colored highlights and keep everything in one place.", tag: "" },
  { icon: Timer, title: "Pomodoro Timer", desc: "Stay in flow with timed focus sessions that feed your real study-hour analytics.", tag: "" },
  { icon: Music2, title: "Study Music", desc: "Built-in focus tracks plus your own uploads, tuned for deep concentration while studying.", tag: "FOCUS" },
  { icon: Calendar, title: "Calendar & Reminders", desc: "Deadlines, exams and classes with smart browser notifications so you never miss a date.", tag: "" },
  { icon: Award, title: "Certificates", desc: "Earn a shareable certificate when you score 60%+ on any quiz — download it anytime.", tag: "" },
  { icon: Rocket, title: "Learning Paths", desc: "Follow a structured curriculum built from your goals, past performance and exam dates.", tag: "NEW" },
  { icon: TrendingUp, title: "Streak & Gamification", desc: "Daily streaks, XP and badges that keep motivation high — track your best runs.", tag: "" },
  { icon: Globe, title: "Multi-Language", desc: "Learn in your language. Quiz questions and tutor replies localize automatically.", tag: "" },
];

const TICKER_ITEMS = [
  "AI-Powered Analytics", "Live Quiz Contests", "24/7 AI Tutor", "Certificates on 60%+",
  "Pomodoro Focus Timer", "Study Music", "Notes + Highlighter", "Role-Based Portals",
  "Predictive Exam Scores", "Streaks & Badges", "Weekly Learning Plans", "Calendar Reminders",
];

const ROLES = [
  { icon: Users, label: "Student", desc: "Courses, quizzes, AI insights and a personalized learning path.", route: "/login", stat: "2,400+" },
  { icon: UserCheck, label: "Teacher", desc: "Manage classes, grading and course content with AI support.", route: "/login", stat: "86" },
  { icon: Shield, label: "Parent", desc: "Track your child's progress, scores and attendance in real time.", route: "/login", stat: "410" },
  { icon: GraduationCap, label: "Admin", desc: "Platform-wide control, analytics, and system health monitoring.", route: "/login", stat: "12" },
];

const SHOWCASE_TABS = [
  {
    key: "tutor", icon: Bot, title: "Your AI Tutor",
    points: ["Ask anything about any subject, 24/7", "Explains your analytics in plain words", "Remembers your weak topics across sessions", "Suggests the perfect next step to study"],
    desc: "Stuck at 2AM on a DBMS query? EduSmart's tutor is always awake, always patient, always helpful.",
  },
  {
    key: "predict", icon: Target, title: "Predictive Scores",
    points: ["Linear-regression forecast for every subject", "Early warning when you're at risk", "Realistic GPA target projections", "Trend line updates with every quiz"],
    desc: "Know your likely exam score before the exam. Course-correct weeks in advance, not days.",
  },
  {
    key: "recommend", icon: BookOpen, title: "Smart Recommendations",
    points: ["Content matched to your weakest topics", "Weekly learning plan built for you", "Resources ranked by predicted impact", "Recommendations that learn as you improve"],
    desc: "No more 'what should I study?' — the platform builds your plan and updates it after every session.",
  },
  {
    key: "cert", icon: Award, title: "Certificates & Goals",
    points: ["Earn certificates for 60%+ quiz scores", "Downloadable, shareable, printable", "Track streaks and XP gamification", "Set goals and watch them get hit"],
    desc: "Every milestone deserves proof. Turn your quiz results into a portfolio of earned achievements.",
  },
];

const TESTIMONIALS = [
  { name: "Rajesh Kumar", role: "CS Student", text: "The predictive analytics told me I was slipping in Operating Systems two weeks before the exam. I fixed it and scored an A. Genuinely a game changer.", initials: "RK", color: "bg-violet-500", rating: 5 },
  { name: "Meena Adhikari", role: "Professor", text: "Grading and course management became effortless. The AI insights help me spot which students need help before it's too late.", initials: "MA", color: "bg-emerald-500", rating: 5 },
  { name: "Ananya Sharma", role: "Parent", text: "I finally understand how my daughter is doing. The parent dashboard makes her progress crystal clear — no more guessing.", initials: "AS", color: "bg-sky-500", rating: 5 },
  { name: "Dr. Hari Poudel", role: "School Principal", text: "We rolled EduSmart out across 12 classes. Attendance is up, and the admin analytics save us hours every single week.", initials: "HP", color: "bg-rose-500", rating: 5 },
  { name: "Sita Gurung", role: "Class 10 Student", text: "The study music + pomodoro combo is unreal. My focus sessions went from 20 minutes to 2 hours. I'm obsessed.", initials: "SG", color: "bg-amber-500", rating: 5 },
  { name: "Bikash Thapa", role: "Graduate Student", text: "Certificates on every quiz kept me motivated. I have 9 now and I show them off on my LinkedIn!", initials: "BT", color: "bg-teal-500", rating: 5 },
];

const PLANS = [
  {
    name: "Explorer", price: 0, annual: 0, icon: Heart, popular: false,
    features: ["Up to 3 courses", "5 quizzes per month", "Basic dashboard & notes", "Study music (2 tracks)", "Community support"],
  },
  {
    name: "Pro Learner", price: 9.99, annual: 7.99, icon: Rocket, popular: true,
    features: ["Unlimited courses & quizzes", "AI recommendations & predictions", "Certificates + learning paths", "Full study music library", "Pomodoro + streak analytics", "Priority chat support"],
  },
  {
    name: "School / Team", price: 49.99, annual: 39.99, icon: ShieldCheck, popular: false,
    features: ["Up to 50 student seats", "Teacher & admin portals", "Class analytics & reports", "Custom question banks", "Dedicated success manager", "SSO & priority support"],
  },
];

const FAQS = [
  { q: "Is EduSmart AI really free to start?", a: "Yes! The Explorer plan is free forever — no credit card required. Upgrade to Pro anytime to unlock AI recommendations, certificates and unlimited quizzes." },
  { q: "How accurate are the predictive exam scores?", a: "Our linear-regression model trains on your quiz history, study hours and topic mastery. It's a strong directional signal — most students match within ~5%. It improves as you take more quizzes." },
  { q: "How do the role-based portals work?", a: "Sign in as a Student, Teacher, Parent or Admin. Each portal shows a tailored dashboard: learning tools for students, grading for teachers, child progress for parents, and platform control for admins." },
  { q: "Can I get certificates for my quiz scores?", a: "Absolutely. Score 60% or higher on any quiz and you unlock a shareable, printable certificate that stays in your library." },
  { q: "Does it work on mobile?", a: "Yes — the dashboards are fully responsive and work great on phones and tablets. Study music and quizzes work offline-friendly too." },
  { q: "How is my data protected?", a: "All data is stored locally in your browser for the demo and encrypted in production. We never sell student data. See our Privacy Policy for details." },
  { q: "What subjects are covered?", a: "Computer Science (Data Structures, DBMS, OS, Networks, AI), plus quiz banks from the Open Trivia Database covering science, math, history and more." },
  { q: "Can teachers import their own content?", a: "Yes — teachers can create courses, assignments and grading rubrics, and admins can enable custom question banks for the whole school." },
];

const BLOG_POSTS = [
  { tag: "Study Tips", date: "02 Aug 2026", title: "The 50-Minute Focus Method That Changed My Grades", read: "6 min read" },
  { tag: "AI in Education", date: "28 Jul 2026", title: "How Predictive Analytics is Reshaping Exam Prep", read: "8 min read" },
  { tag: "Product News", date: "20 Jul 2026", title: "Announcing Learning Paths + Gamified Streaks", read: "4 min read" },
];

const weeklyData = [
  { d: "Mon", v: 3 }, { d: "Tue", v: 5 }, { d: "Wed", v: 4 }, { d: "Thu", v: 6 },
  { d: "Fri", v: 3.5 }, { d: "Sat", v: 2 }, { d: "Sun", v: 1.5 },
];

const STATS = [
  { v: "2,400+", label: "Active Students", sub: "across 4 portals" },
  { v: "146", label: "Courses & Quizzes", sub: "and growing weekly" },
  { v: "92%", label: "Avg. Score Gain", sub: "within 6 weeks" },
  { v: "18K", label: "Certificates Earned", sub: "and counting" },
];

/* ---------------- section components ---------------- */

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
      let cur = "";
      for (const l of NAV_LINKS) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= 120) cur = l.label;
      }
      setActive(cur);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const moreLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Pricing", href: "#pricing" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
  ];

  return (
    <nav className={`sticky top-0 z-50 bg-white border-b transition-colors ${scrolled ? "border-slate-200 shadow-sm" : "border-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-violet-600 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div className="leading-tight">
            <p className="font-extrabold text-slate-900 text-sm">EduSmart <span className="text-violet-600">AI</span></p>
            <p className="text-[10px] text-slate-400">Learn · Assess · Grow</p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href}
              className={`nav-link text-sm font-medium transition-colors ${active === l.label ? "text-violet-600" : "text-slate-600 hover:text-violet-600"}`}>
              {l.label}
            </a>
          ))}
          <div className="relative group">
            <button className="nav-link flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">
              More <ChevronDown size={13} className="group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute right-0 top-full pt-3 hidden group-hover:block">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-2 w-44">
                {moreLinks.map((m) => (
                  <button key={m.label} onClick={() => navigate(m.href)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-violet-600 transition-colors">
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <NotificationBell />
          <button onClick={() => navigate("/login")} className="hidden sm:inline-flex text-sm font-semibold text-slate-700 hover:text-violet-600 px-4 py-2 nav-link transition-colors">
            Log in
          </button>
          <button onClick={() => navigate("/login")}
            className="btn-primary text-white text-sm font-semibold px-4 py-2 rounded-lg inline-flex items-center gap-1.5">
            Get Started <ArrowRight size={14} />
          </button>
          <button className="lg:hidden h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">{l.label}</a>
          ))}
          <div className="pt-1 border-t border-slate-100">
            {moreLinks.slice(0, 2).map((m) => (
              <button key={m.label} onClick={() => { navigate(m.href); setMenuOpen(false); }}
                className="block w-full text-left py-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">{m.label}</button>
            ))}
          </div>
          <button onClick={() => navigate("/login")} className="w-full mt-2 btn-primary text-white text-sm font-semibold py-2 rounded-lg">Log in / Sign up</button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <header id="top" className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-100 border border-violet-200 rounded-full px-3 py-1.5">
          <Zap size={12} className="text-violet-600" /> AI-Powered Learning Platform
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.08]">
          Smart Learning, <br />Powered by Data.
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl">
          One platform for students, teachers, parents and admins — with personalized recommendations,
          predictive exam scores, live quizzes, study music, notes &amp; highlighter, and an AI tutor
          that's always awake.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button onClick={() => navigate("/login")}
            className="btn-primary text-white text-sm font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2">
            Start Learning Free <ArrowRight size={16} />
          </button>
          <a href="#how"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 px-6 py-3 rounded-lg hover:border-violet-300 hover:text-violet-600 transition-colors">
            <span className="h-5 w-5 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center"><Play size={11} /></span>
            See how it works
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> No credit card</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Role-based access</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Works on any device</span>
        </div>
        <div className="mt-8 flex items-center gap-3">
          <div className="flex -space-x-2.5">
            {["RK", "AS", "SG", "MA"].map((ini, i) => (
              <div key={ini} className={`h-9 w-9 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white ${["bg-violet-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500"][i]}`}>{ini}</div>
            ))}
          </div>
          <div className="text-xs">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={12} className="fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-slate-400 mt-0.5"><b className="text-slate-600">4.9/5</b> from 1,200+ learners</p>
          </div>
        </div>
      </div>

      <div className="relative bg-white rounded-2xl border border-slate-100 shadow-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[10px] font-semibold text-violet-600 bg-violet-50 rounded-full px-2 py-1 flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> AI Analytics Live
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Predicted GPA", value: "3.65", color: "text-violet-600" },
            { label: "Avg Score", value: "82%", color: "text-emerald-600" },
            { label: "Streak", value: "12d", color: "text-amber-600" },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 rounded-xl p-3">
              <p className={`text-lg font-extrabold ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-slate-400 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold text-white/80">Weekly Study Hours</p>
            <span className="text-[10px] text-emerald-400 font-semibold">↑ 12%</span>
          </div>
          <ResponsiveContainer width="100%" height={90}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="d" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Bar dataKey="v" fill="#a78bfa" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-2.5">
          {[
            { name: "Data Structures", pct: 88, c: "bg-violet-500" },
            { name: "DBMS", pct: 92, c: "bg-emerald-500" },
            { name: "Operating Systems", pct: 75, c: "bg-amber-500" },
          ].map((row) => (
            <div key={row.name}>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-500 font-medium">{row.name}</span>
                <span className="text-slate-400">{row.pct}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${row.c} rounded-full`} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-2">
          <Sparkles size={14} className="text-emerald-600 shrink-0" />
          <p className="text-[11px] text-emerald-700">AI suggests: practice <b>Memory Management</b> — predicted 68% vs 75% target.</p>
        </div>
      </div>
    </header>
  );
}

function TickerStrip() {
  return (
    <div className="bg-[#12142B] border-y border-white/10 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap gap-x-5 gap-y-1 justify-center">
        {TICKER_ITEMS.map((t) => (
          <span key={t} className="flex items-center gap-1.5 text-xs font-semibold text-white/70 whitespace-nowrap">
            <Zap size={11} className="text-amber-400 shrink-0" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ShowcaseTabs() {
  const [tab, setTab] = useState(0);
  const t = SHOWCASE_TABS[tab];
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">AI Showcase</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">One brain. Four superpowers.</h2>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {SHOWCASE_TABS.map((s, i) => (
          <button key={s.key} onClick={() => setTab(i)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${tab === i ? "bg-violet-600 text-white" : "bg-white border border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-600"}`}>
            <s.icon size={15} /> {s.title}
          </button>
        ))}
      </div>
      <div key={t.key} className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid md:grid-cols-2">
        <div className="p-8 sm:p-10 flex flex-col justify-center bg-slate-50">
          <div className="h-12 w-12 rounded-xl bg-violet-600 text-white flex items-center justify-center"><t.icon size={22} /></div>
          <h3 className="mt-4 text-2xl font-extrabold text-slate-900">{t.title}</h3>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">{t.desc}</p>
          <ul className="mt-5 space-y-2.5">
            {t.points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-violet-700 p-8 sm:p-10 flex flex-col justify-center gap-3 min-h-[260px]">
          {t.points.slice(0, 4).map((p) => (
            <div key={p} className="bg-white rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-violet-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-700">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="bg-white border-y border-slate-200 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">Pricing</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">Simple plans for every learner</h2>
          <p className="mt-3 text-slate-500">Start free. Upgrade when you're ready. Cancel anytime.</p>
          <div className="mt-6 inline-flex items-center gap-2 bg-slate-100 rounded-full p-1">
            <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${!annual ? "bg-white text-violet-700 shadow-sm" : "text-slate-500"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${annual ? "bg-white text-violet-700 shadow-sm" : "text-slate-500"}`}>Annual <span className="text-emerald-500 font-bold">-20%</span></button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((p) => (
            <div key={p.name} className={`relative bg-white rounded-3xl border p-7 flex flex-col ${p.popular ? "border-violet-300 shadow-lg" : "border-slate-200 shadow-sm"}`}>
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  MOST POPULAR
                </span>
              )}
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center"><p.icon size={20} /></div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{p.name}</span>
              </div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">${annual ? p.annual : p.price}</span>
                <span className="text-xs text-slate-400">/ month{annual && p.price > 0 ? " billed yearly" : ""}</span>
              </div>
              <ul className="mt-6 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check size={15} className="shrink-0 mt-0.5 text-emerald-500" /> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate("/login")}
                className={`mt-7 w-full py-3 rounded-lg text-sm font-bold transition-colors ${p.popular ? "btn-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-violet-100 hover:text-violet-700"}`}>
                {p.price === 0 ? "Start Free" : "Choose " + p.name}
              </button>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <Lock size={12} /> Secure checkout · 30-day money-back guarantee · No hidden fees
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
      <div className="text-center">
        <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">FAQ</span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">Questions? Answered.</h2>
      </div>
      <div className="mt-10 space-y-3">
        {FAQS.map((f, i) => (
          <div key={f.q} className={`bg-white rounded-2xl border transition-colors ${open === i ? "border-violet-200 shadow-sm" : "border-slate-200 hover:border-violet-200"}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
              <span className="text-sm font-bold text-slate-800">{f.q}</span>
              <span className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center ${open === i ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                <ChevronDown size={14} />
              </span>
            </button>
            {open === i && (
              <p className="px-5 pb-5 text-sm text-slate-500 leading-relaxed">{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function TestimonialSlider() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];
  return (
    <section id="testimonials" className="bg-violet-700 py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
        <Quote size={40} className="mx-auto text-white/30" />
        <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold">Loved by learners &amp; educators</h2>
        <p className="mt-8 text-lg sm:text-xl font-medium leading-relaxed text-white/90">"{t.text}"</p>
        <div className="mt-5 flex items-center justify-center gap-0.5">
          {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} className="fill-amber-400 text-amber-400" />)}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <div className={`h-11 w-11 rounded-full ${t.color} border-2 border-white/40 flex items-center justify-center text-xs font-bold`}>{t.initials}</div>
          <div className="text-left">
            <p className="text-sm font-bold">{t.name}</p>
            <p className="text-xs text-white/70">{t.role}</p>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Testimonial ${i + 1}`}
              className={`h-2 rounded-full ${i === idx ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  const navigate = useNavigate();
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
      <div className="rounded-3xl bg-[#12142B] p-10 sm:p-16 text-center text-white shadow-xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
          <Rocket size={12} /> Join 2,400+ learners today
        </span>
        <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold">Ready to learn smarter <br />with AI?</h2>
        <p className="mt-4 text-white/70 max-w-xl mx-auto">Join thousands of students and educators who study, assess and grow with EduSmart AI — free to start, no card required.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => navigate("/login")}
            className="btn-primary inline-flex items-center gap-2 text-white font-bold px-7 py-3 rounded-lg transition-colors">
            Get Started Free <ArrowRight size={16} />
          </button>
          <button onClick={() => navigate("/about")}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-7 py-3 rounded-lg text-sm font-bold hover:bg-white/20 transition-colors">
            Learn more about us
          </button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[11px] text-white/50">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-emerald-400" /> Free forever plan</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-emerald-400" /> 30-day guarantee</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-emerald-400" /> Cancel anytime</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const navigate = useNavigate();
  const cols = [
    { h: "Product", links: [{ t: "Features", href: "#features" }, { t: "Pricing", href: "#pricing" }, { t: "Quizzes", href: "/login" }, { t: "Certificates", href: "/login" }, { t: "Analytics", href: "/login" }] },
    { h: "Portals", links: [{ t: "Student", href: "/login" }, { t: "Teacher", href: "/login" }, { t: "Parent", href: "/login" }, { t: "Admin", href: "/login" }] },
    { h: "Company", links: [{ t: "About Us", href: "/about" }, { t: "Contact", href: "/contact" }, { t: "Terms of Service", href: "/terms" }, { t: "Privacy Policy", href: "/privacy" }, { t: "FAQ", href: "#faq" }] },
  ];
  return (
    <footer className="bg-[#12142B] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-5 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-violet-600 flex items-center justify-center"><GraduationCap size={18} className="text-white" /></div>
            <p className="text-white font-extrabold text-sm">EduSmart <span className="text-violet-400">AI</span></p>
          </div>
          <p className="mt-4 text-sm leading-relaxed">The AI-powered learning platform that personalizes education for students, teachers, parents and admins.</p>
          <div className="mt-5 flex gap-2">
            {[Globe, Share2, MessageCircle, Send].map((Icon, i) => (
              <button key={i} className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-violet-600 hover:border-violet-600 transition-colors">
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
        {cols.map((col) => (
          <div key={col.h}>
            <p className="text-white font-semibold text-sm mb-4">{col.h}</p>
            <div className="space-y-2.5">
              {col.links.map((l) => (
                <button key={l.t} onClick={() => navigate(l.href)}
                  className="block text-sm hover:text-violet-300 transition-colors text-left">
                  {l.t}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs">
        &copy; 2026 EduSmart AI. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------------- main page ---------------- */

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div id="top" className="bg-hero font-sans text-slate-800 overflow-x-hidden">
      <BackToTop />

      <Navbar />

      <Hero />

      <TickerStrip />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-violet-600 tabular-nums">{s.v}</p>
              <p className="text-xs text-slate-500 mt-1 font-medium">{s.label}</p>
              {s.sub && <p className="text-[10px] text-slate-400 mt-0.5">{s.sub}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">Everything you need to study smarter</h2>
          <p className="mt-4 text-slate-500">AI-powered tools that adapt to your performance, keep you organized, and make learning measurable.</p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="card-hover bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full">
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center"><f.icon size={20} /></div>
                {f.tag && (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[9px] font-bold tracking-wide">{f.tag}</span>
                )}
              </div>
              <h3 className="mt-4 font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ShowcaseTabs />

      <section id="how" className="bg-[#12142B] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-violet-300 uppercase tracking-widest">How it works</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">From sign up to smarter grades</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: "01", t: "Pick your role", d: "Sign in as a student, teacher, parent or admin — each portal is tailored to what you need.", icon: Users },
              { n: "02", t: "Take quizzes & study", d: "Quizzes, notes, music and timers feed a live dataset the AI learns from.", icon: Zap },
              { n: "03", t: "Get AI insights", d: "Predictions, recommendations and weekly plans tell you exactly what to do next.", icon: Sparkles },
            ].map((s) => (
              <div key={s.n} className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
                <div className="flex items-center justify-between">
                  <p className="text-5xl font-extrabold text-white/10">{s.n}</p>
                  <div className="h-11 w-11 rounded-xl bg-white/10 text-violet-300 flex items-center justify-center"><s.icon size={20} /></div>
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">For everyone</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">A portal for every role</h2>
          <p className="mt-4 text-slate-500">Join as the role that fits you and explore a dashboard built around your needs.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROLES.map((r) => (
            <button key={r.label} onClick={() => navigate(r.route)}
              className="card-hover w-full text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full">
              <div className="h-12 w-12 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center"><r.icon size={22} /></div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{r.label}</h3>
                <span className="text-[10px] font-bold text-slate-400">{r.stat}</span>
              </div>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{r.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-600">
                Enter portal <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <TestimonialSlider />

      <Pricing />

      <FAQ />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">From the blog</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">Fresh ideas for better learning</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((b) => (
            <div key={b.title} className="card-hover bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden cursor-pointer">
              <div className="h-32 bg-violet-600 relative">
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white text-[10px] font-bold text-slate-700">{b.tag}</span>
                <span className="absolute bottom-3 right-3 text-[10px] text-white/80">{b.date}</span>
                <BookOpen size={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30" />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold text-slate-800 leading-snug">{b.title}</h3>
                <p className="mt-2 text-[11px] text-slate-400 flex items-center gap-1"><Play size={10} /> {b.read}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
      <Footer />
    </div>
  );
}