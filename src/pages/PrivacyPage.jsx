import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Database, Cookie, Eye, UserCheck, Trash2 } from "lucide-react";
import SiteShell from "../components/SiteShell";

const SECTIONS = [
  {
    icon: Database, title: "1. What We Collect", color: "bg-violet-50 text-violet-600",
    body: "In the demo, everything you create — notes, highlights, quiz history, events, study sessions — is stored locally in your own browser. In production, we collect account details (name, email, role), learning activity (quizzes, study time, progress) and support communications to personalize your experience.",
  },
  {
    icon: Eye, title: "2. How We Use It", color: "bg-sky-50 text-sky-600",
    body: "Your data powers the AI analytics, recommendations and predictions you see in your dashboards. We use it to improve the Service, personalize your learning path, send relevant reminders and provide support. We never use student data for advertising, and we never sell it.",
  },
  {
    icon: Lock, title: "3. Storage & Security", color: "bg-emerald-50 text-emerald-600",
    body: "Data is encrypted in transit (TLS 1.2+) and at rest (AES-256). Access to production systems is limited to authorized staff and audited regularly. For the demo, localStorage keeps your data entirely on your device.",
  },
  {
    icon: Cookie, title: "4. Cookies & Local Storage", color: "bg-amber-50 text-amber-600",
    body: "We use localStorage to remember your role, name and app data so the dashboard works offline and instantly. We may use essential cookies to keep you signed in. You can clear this data at any time in your browser settings without losing your account.",
  },
  {
    icon: UserCheck, title: "5. Sharing", color: "bg-rose-50 text-rose-600",
    body: "We do not sell or rent your personal data. We only share data with (a) your explicit consent, (b) service providers that help us operate the platform under strict data-processing agreements, or (c) where required by law.",
  },
  {
    icon: Trash2, title: "6. Your Rights", color: "bg-teal-50 text-teal-600",
    body: "You can access, correct, export or delete your data at any time. To delete your demo data, simply clear your browser's site data for this app. To request full deletion of a production account, email privacy@edusmart.ai and we'll respond within 30 days.",
  },
];

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-8 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-100/80 border border-violet-200 rounded-full px-3 py-1.5">
          <ShieldCheck size={12} className="text-violet-600" /> Legal
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
          Privacy <span className="text-gradient-animate">Policy</span>
        </h1>
        <p className="mt-4 text-slate-500 flex items-center justify-center gap-2 text-sm">
          <Eye size={14} /> Effective date: August 5, 2026 · Last updated: August 5, 2026
        </p>
        <p className="mt-4 text-slate-500 max-w-xl mx-auto">
          Your data belongs to you. This policy explains what we collect, why, and the control you always keep.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        {SECTIONS.map((s) => (
          <div key={s.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 card-hover">
            <div className="flex items-center gap-3">
              <div className={`h-9 w-9 rounded-xl ${s.color} flex items-center justify-center shrink-0`}><s.icon size={16} /></div>
              <h2 className="font-bold text-slate-900">{s.title}</h2>
            </div>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed pl-12">{s.body}</p>
          </div>
        ))}
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Lock, t: "TLS 1.2+", d: "Encrypted in transit" },
          { icon: Database, t: "AES-256", d: "Encrypted at rest" },
          { icon: ShieldCheck, t: "No ads", d: "No data sold" },
        ].map((b) => (
          <div key={b.t} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-center card-hover">
            <div className="h-10 w-10 mx-auto rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><b.icon size={18} /></div>
            <p className="mt-3 font-bold text-slate-800 text-sm">{b.t}</p>
            <p className="text-[11px] text-slate-400">{b.d}</p>
          </div>
        ))}
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-start gap-3">
          <ShieldCheck size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-700 leading-relaxed">
            This is a demonstration Privacy Policy for a demo application and is not legal advice.
            For questions or a request about your data, please <Link to="/contact" className="underline font-semibold hover:text-amber-800">contact us</Link>.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
