import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import ScrollProgress from "./ScrollProgress";
import BackToTop from "./BackToTop";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Pricing", href: "/pricing" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

export default function SiteShell({ children }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-hero font-sans text-slate-800 min-h-screen flex flex-col overflow-x-hidden">
      <ScrollProgress />
      <BackToTop />
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:rotate-6 transition-transform duration-300">
              <GraduationCap size={18} className="text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-extrabold text-slate-900 text-sm">EduSmart <span className="text-gradient-animate">AI</span></p>
              <p className="text-[10px] text-slate-400">Learn · Assess · Grow</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV.map((l) => (
              <Link key={l.label} to={l.href} className="nav-link text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">
                {l.label}
              </Link>
            ))}
            <div className="relative group">
              <button className="nav-link flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">
                More <ChevronDown size={13} className="group-hover:rotate-180 transition-transform duration-200" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => navigate("/login")} className="hidden sm:inline-flex text-sm font-semibold text-slate-700 hover:text-violet-600 px-4 py-2 nav-link transition-colors">
              Log in
            </button>
            <button onClick={() => navigate("/login")}
              className="btn-primary btn-shine text-white text-sm font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-1.5">
              Get Started <ArrowRight size={14} />
            </button>
            <button className="lg:hidden h-9 w-9 rounded-xl border border-slate-200 flex items-center justify-center" onClick={() => setOpen(!open)}>
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1 animate-fade-in">
            {NAV.map((l) => (
              <Link key={l.label} to={l.href} onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">{l.label}</Link>
            ))}
          </div>
        )}
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#12142B] text-slate-400 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center"><GraduationCap size={15} className="text-white" /></div>
            <p className="text-white font-bold text-sm">EduSmart <span className="text-violet-400">AI</span></p>
          </div>
          <div className="flex gap-6">
            {[{ t: "Terms", to: "/terms" }, { t: "Privacy", to: "/privacy" }, { t: "About", to: "/about" }, { t: "Contact", to: "/contact" }].map((l) => (
              <Link key={l.t} to={l.to} className="hover:text-violet-300 transition-colors">{l.t}</Link>
            ))}
          </div>
          <p className="text-xs text-slate-500">&copy; 2026 EduSmart AI</p>
        </div>
      </footer>
    </div>
  );
}
