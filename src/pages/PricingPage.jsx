import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X, Lock, Sparkles, Rocket, Heart, ShieldCheck, ChevronDown } from "lucide-react";
import SiteShell from "../components/SiteShell";

const PLANS = [
  {
    name: "Explorer", price: 0, annual: 0, icon: Heart, popular: false, color: "from-slate-500 to-slate-600",
    features: ["Up to 3 courses", "5 quizzes per month", "Basic dashboard & notes", "Study music (2 tracks)", "Community support"],
  },
  {
    name: "Pro Learner", price: 9.99, annual: 7.99, icon: Rocket, popular: true, color: "from-violet-600 to-purple-500",
    features: ["Unlimited courses & quizzes", "AI recommendations & predictions", "Certificates + learning paths", "Full study music library", "Pomodoro + streak analytics", "Priority chat support"],
  },
  {
    name: "School / Team", price: 49.99, annual: 39.99, icon: ShieldCheck, popular: false, color: "from-emerald-600 to-teal-500",
    features: ["Up to 50 student seats", "Teacher & admin portals", "Class analytics & reports", "Custom question banks", "Dedicated success manager", "SSO & priority support"],
  },
];

const COMPARE = [
  { feature: "Courses", explorer: true, pro: true, school: true },
  { feature: "Quizzes / month", explorer: "5", pro: "Unlimited", school: "Unlimited" },
  { feature: "AI Recommendations", explorer: false, pro: true, school: true },
  { feature: "Predictive Exam Scores", explorer: false, pro: true, school: true },
  { feature: "Certificates", explorer: false, pro: true, school: true },
  { feature: "Study Music", explorer: "2 tracks", pro: "Full library", school: "Full library" },
  { feature: "Notes & Highlighter", explorer: true, pro: true, school: true },
  { feature: "Calendar & Reminders", explorer: true, pro: true, school: true },
  { feature: "Teacher / Parent portals", explorer: false, pro: false, school: true },
  { feature: "Class analytics & reports", explorer: false, pro: false, school: true },
  { feature: "Priority support", explorer: false, pro: true, school: true },
];

const FAQS = [
  { q: "Can I switch plans anytime?", a: "Yes — upgrade or downgrade instantly from your account. We prorate charges fairly on either switch." },
  { q: "Do students get a discount?", a: "Students with a valid .edu email get 25% off the Pro Learner plan. Apply inside your account settings." },
  { q: "Is there a free trial of Pro?", a: "The Explorer plan is free forever. If you want to try Pro features first, email support and we'll start a 7-day trial for you." },
  { q: "What payment methods are accepted?", a: "We accept all major credit/debit cards. School plans can also pay by invoice or purchase order." },
];

function Cell({ value }) {
  if (value === true) return <Check size={16} className="mx-auto text-emerald-500" />;
  if (value === false) return <X size={16} className="mx-auto text-slate-300" />;
  return <span className="text-xs font-semibold text-slate-600">{value}</span>;
}

export default function PricingPage() {
  const navigate = useNavigate();
  const [annual, setAnnual] = useState(true);
  const [open, setOpen] = useState(0);

  return (
    <SiteShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-6 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-100/80 border border-violet-200 rounded-full px-3 py-1.5">
          <Sparkles size={12} className="text-violet-600" /> Pricing
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
          Invest in your <span className="text-gradient-animate">learning</span>
        </h1>
        <p className="mt-4 text-slate-500 max-w-xl mx-auto">Start free, upgrade when you're ready. Every paid plan is backed by our 30-day money-back guarantee.</p>
        <div className="mt-6 inline-flex items-center gap-2 bg-slate-100 rounded-full p-1">
          <button onClick={() => setAnnual(false)} className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${!annual ? "bg-white text-violet-700 shadow" : "text-slate-500"}`}>Monthly</button>
          <button onClick={() => setAnnual(true)} className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${annual ? "bg-white text-violet-700 shadow" : "text-slate-500"}`}>Annual <span className="text-emerald-500 font-bold">-20%</span></button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PLANS.map((p) => (
          <div key={p.name} className={`relative bg-white rounded-3xl border p-7 flex flex-col ${p.popular ? "border-violet-200 shadow-2xl shadow-violet-500/20 md:-translate-y-3" : "border-slate-100 shadow-sm hover:shadow-xl transition-shadow"}`}>
            {p.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles size={10} /> MOST POPULAR
              </span>
            )}
            <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${p.color} text-white flex items-center justify-center shadow-lg icon-wobble`}><p.icon size={20} /></div>
            <h3 className="mt-4 font-bold text-slate-900">{p.name}</h3>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900">${annual ? p.annual : p.price}</span>
              <span className="text-xs text-slate-400">/ month{annual && p.price > 0 ? " billed yearly" : ""}</span>
            </div>
            <ul className="mt-6 space-y-2.5 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600"><Check size={15} className="shrink-0 mt-0.5 text-emerald-500" /> {f}</li>
              ))}
            </ul>
            <button onClick={() => navigate("/login")}
              className={`mt-7 w-full py-3 rounded-xl text-sm font-bold transition-all ${p.popular ? "btn-primary btn-shine text-white" : "bg-slate-100 text-slate-700 hover:bg-violet-100 hover:text-violet-700"}`}>
              {p.price === 0 ? "Start Free" : "Choose " + p.name}
            </button>
          </div>
        ))}
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-3xl font-extrabold text-slate-900 text-center">Compare plans</h2>
        <div className="mt-8 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-violet-500/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="py-4 px-5 text-left font-bold text-slate-700">Feature</th>
                  <th className="py-4 px-5 font-bold text-slate-700 text-center">Explorer</th>
                  <th className="py-4 px-5 font-bold text-violet-600 text-center bg-violet-50/50">Pro Learner</th>
                  <th className="py-4 px-5 font-bold text-slate-700 text-center">School / Team</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r, i) => (
                  <tr key={r.feature} className={`border-b border-slate-50 ${i % 2 ? "bg-slate-50/40" : ""} hover:bg-violet-50/30 transition-colors`}>
                    <td className="py-3 px-5 font-medium text-slate-600">{r.feature}</td>
                    <td className="py-3 px-5 text-center"><Cell value={r.explorer} /></td>
                    <td className="py-3 px-5 text-center bg-violet-50/40"><Cell value={r.pro} /></td>
                    <td className="py-3 px-5 text-center"><Cell value={r.school} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <Lock size={12} /> Secure checkout · 30-day money-back guarantee · No hidden fees
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-2xl font-extrabold text-slate-900 text-center">Pricing questions</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className={`bg-white rounded-2xl border transition-all ${open === i ? "border-violet-200 shadow-lg shadow-violet-500/10" : "border-slate-100 shadow-sm hover:border-violet-200"}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
                <span className="text-sm font-bold text-slate-800">{f.q}</span>
                <span className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${open === i ? "bg-violet-600 text-white rotate-180" : "bg-slate-100 text-slate-500"}`}>
                  <ChevronDown size={14} />
                </span>
              </button>
              <div className={`grid transition-all duration-300 ease-out ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden"><p className="px-5 pb-5 text-sm text-slate-500 leading-relaxed">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button onClick={() => navigate("/contact")} className="text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline">
            Have a different question? Talk to us →
          </button>
        </div>
      </section>
    </SiteShell>
  );
}
