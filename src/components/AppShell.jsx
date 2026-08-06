import { useState, useEffect } from "react";
import { Menu, X, LogOut, GraduationCap } from "lucide-react";

function PageSkeleton() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl skeleton" />)}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {[0, 1, 2].map((i) => <div key={i} className="h-44 rounded-2xl skeleton" />)}
      </div>
      <div className="h-56 rounded-2xl skeleton" />
    </div>
  );
}

export default function AppShell({
  navItems = [],
  active,
  onSelect,
  header,
  title,
  subtitle,
  bottomWidget,
  onLogout,
  brandTag = "Student Portal",
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 220);
    return () => clearTimeout(t);
  }, [active]);

  function navigate(page) {
    onSelect(page);
    setMobileOpen(false);
  }

  const NavContent = (
    <nav className="flex-1 overflow-y-auto px-3 space-y-1 mt-2 pb-4">
      {navItems.map((it) => (
        <button key={it.page} onClick={() => navigate(it.page)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
            active === it.page
              ? "bg-violet-600 text-white font-medium shadow-lg shadow-violet-600/30 scale-[1.02]"
              : "hover:bg-white/5 text-slate-300 hover:translate-x-1"
          }`}>
          <it.icon size={16} className="shrink-0" />
          <span className="truncate">{it.label}</span>
        </button>
      ))}
    </nav>
  );

  const Brand = (
    <div className="flex items-center gap-2 px-5 py-5">
      <div className="h-9 w-9 rounded-xl bg-violet-600 flex items-center justify-center shrink-0">
        <GraduationCap size={18} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-white font-bold text-sm leading-tight">EduSmart AI</p>
        <p className="text-[10px] text-slate-500">{brandTag}</p>
      </div>
    </div>
  );

  const Logout = (
    <div className="p-3 space-y-1 border-t border-white/5">
      <button onClick={onLogout}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-white/5 text-slate-300 transition">
        <LogOut size={16} className="shrink-0" /> Logout
      </button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F5FA] font-sans">
      <aside className="hidden lg:flex w-64 shrink-0 bg-[#12142B] text-slate-300 flex-col h-screen sticky top-0">
        {Brand}
        {NavContent}
        {bottomWidget}
        {Logout}
      </aside>

      <div className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMobileOpen(false)} />

      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#12142B] text-slate-300 flex flex-col transition-transform duration-300 ease-out lg:hidden ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex items-center justify-between pr-3">
          {Brand}
          <button onClick={() => setMobileOpen(false)}
            className="h-8 w-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-slate-400">
            <X size={16} />
          </button>
        </div>
        {NavContent}
        {bottomWidget}
        {Logout}
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-6 overflow-x-hidden">
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <button onClick={() => setMobileOpen(true)}
            className="lg:hidden h-9 w-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:border-violet-200 transition">
            <Menu size={16} className="text-slate-500" />
          </button>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-gradient truncate">{title}</h1>
            {subtitle && <p className="text-xs text-slate-400 truncate">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-3 ml-auto flex-wrap">{header}</div>
        </div>
        <div key={active} className="animate-page">{loading ? <PageSkeleton /> : children}</div>
      </main>
    </div>
  );
}
