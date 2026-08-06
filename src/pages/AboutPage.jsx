import { useNavigate } from "react-router-dom";
import {
  Rocket, Heart, Shield, Target, Lightbulb, ArrowRight,
  Sparkles
} from "lucide-react";
import SiteShell from "../components/SiteShell";

const VALUES = [
  { icon: Lightbulb, title: "Innovation First", desc: "We use the latest AI responsibly to make learning personal, measurable and genuinely better.", color: "from-violet-500 to-purple-500" },
  { icon: Heart, title: "Students Come First", desc: "Every feature ships because it helps a real learner understand something better or faster.", color: "from-rose-500 to-pink-500" },
  { icon: Shield, title: "Privacy By Design", desc: "Student data is sacred. We collect the minimum and encrypt the rest — no ads, no selling data.", color: "from-emerald-500 to-teal-500" },
  { icon: Target, title: "Outcomes, Not Hours", desc: "We measure success in scores gained and skills mastered, not minutes logged.", color: "from-amber-500 to-orange-500" },
];

const MILESTONES = [
  { year: "2023", title: "The idea", desc: "Two CS students frustrated by one-size-fits-all study tools start building a smarter notebook." },
  { year: "2024", title: "First cohort", desc: "120 beta students in 3 schools test quizzes, notes and the first AI predictions." },
  { year: "2025", title: "Role portals launch", desc: "Teacher, parent and admin dashboards go live. Schools start rolling EduSmart out across classes." },
  { year: "2026", title: "2,400+ learners", desc: "Certificates, study music and gamified streaks ship. EduSmart AI becomes a daily habit for thousands." },
];

const TEAM = [
  { name: "Priya Sharma", role: "Co-founder · AI Lead", initials: "PS", color: "bg-violet-500" },
  { name: "Arjun Mehta", role: "Co-founder · Engineering", initials: "AM", color: "bg-emerald-500" },
  { name: "Sara Khan", role: "Head of Learning", initials: "SK", color: "bg-sky-500" },
  { name: "David Chen", role: "Product Designer", initials: "DC", color: "bg-amber-500" },
];

export default function AboutPage() {
  const navigate = useNavigate();
  return (
    <SiteShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-100/80 border border-violet-200 rounded-full px-3 py-1.5">
          <Sparkles size={12} className="text-violet-600" /> Our story
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
          We're on a mission to make <br /><span className="text-gradient-animate">learning personal</span>
        </h1>
        <p className="mt-5 text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
          EduSmart AI was born from a simple frustration: every student learns differently, but most tools
          teach everyone the same way. So we built a platform that learns from you — your quizzes, your study
          hours, your weak topics — and gives every learner their own path to better grades.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { v: "2,400+", l: "Active Students", c: "text-violet-600" },
          { v: "86", l: "Teachers", c: "text-emerald-600" },
          { v: "18K", l: "Certificates Earned", c: "text-amber-600" },
          { v: "4.9/5", l: "Average Rating", c: "text-rose-600" },
        ].map((s) => (
          <div key={s.l} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center card-hover">
            <p className={`text-3xl font-extrabold ${s.c}`}>{s.v}</p>
            <p className="text-xs text-slate-500 mt-1 font-medium">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center">What we believe</h2>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 card-hover flex gap-4">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${v.color} text-white flex items-center justify-center shadow-lg shrink-0 icon-wobble`}><v.icon size={22} /></div>
              <div>
                <h3 className="font-bold text-slate-900">{v.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center">Our journey</h2>
        <div className="mt-12 relative pl-8 border-l-2 border-violet-100 space-y-10">
          {MILESTONES.map((m) => (
            <div key={m.year} className="relative">
              <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-violet-600 ring-4 ring-violet-100" />
              <p className="text-xs font-bold text-violet-600 uppercase tracking-widest">{m.year}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{m.title}</h3>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed max-w-2xl">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center">Meet the team</h2>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
          {TEAM.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center card-hover">
              <div className={`h-16 w-16 mx-auto rounded-full ${t.color} text-white flex items-center justify-center text-lg font-bold shadow-lg`}>{t.initials}</div>
              <p className="mt-4 font-bold text-slate-900 text-sm">{t.name}</p>
              <p className="mt-1 text-xs text-slate-400">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-purple-600 to-fuchsia-600 p-10 sm:p-14 text-center text-white shadow-2xl shadow-violet-500/30">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-blob" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-blob" style={{ animationDelay: "5s" }} />
          <Rocket size={32} className="mx-auto text-white/80" />
          <h2 className="mt-4 text-3xl font-extrabold relative">Want to build the future of learning with us?</h2>
          <p className="mt-3 text-white/80 max-w-lg mx-auto relative">We're always looking for educators, engineers and dreamers who care about better education.</p>
          <div className="mt-7 relative flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate("/contact")} className="btn-primary btn-shine inline-flex items-center gap-2 text-white font-bold px-7 py-3 rounded-xl">
              Get in touch <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate("/login")} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-7 py-3 rounded-xl text-sm font-bold hover:bg-white/20 transition-all">
              Try it free
            </button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
