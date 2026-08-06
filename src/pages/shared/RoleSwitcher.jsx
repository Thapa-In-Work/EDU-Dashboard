import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Shield, Users, UserCheck, ChevronDown } from "lucide-react";

const ROLES = [
  { label: "Student", path: "/dashboard", icon: GraduationCap, color: "text-violet-600" },
  { label: "Teacher", path: "/teacher", icon: UserCheck, color: "text-emerald-600" },
  { label: "Parent", path: "/parent", icon: Users, color: "text-sky-600" },
  { label: "Admin", path: "/admin", icon: Shield, color: "text-rose-600" },
];

export default function RoleSwitcher({ currentRole }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const current = ROLES.find((r) => r.label.toLowerCase() === currentRole?.toLowerCase()) || ROLES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-white border border-slate-200 rounded-full pl-1.5 pr-2 py-1.5 hover:border-violet-200 transition"
      >
        <div className={`h-7 w-7 rounded-full bg-violet-100 ${current.color} flex items-center justify-center`}>
          <current.icon size={14} />
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-xs font-semibold text-slate-700 leading-tight">{current.label}</p>
          <p className="text-[10px] text-slate-400 leading-tight">Switch Role</p>
        </div>
        <ChevronDown size={13} className="text-slate-400" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl border border-slate-100 shadow-xl z-50 w-48 overflow-hidden">
            {ROLES.map((r) => (
              <button
                key={r.label}
                onClick={() => { navigate(r.path); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition ${
                  r.label === current.label
                    ? "bg-violet-50 text-violet-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <r.icon size={16} className={r.color} />
                {r.label}
                {r.label === current.label && (
                  <span className="ml-auto text-[10px] text-violet-400">Current</span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
