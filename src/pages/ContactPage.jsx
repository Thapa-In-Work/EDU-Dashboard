import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, LifeBuoy, Headset } from "lucide-react";
import SiteShell from "../components/SiteShell";

const CHANNELS = [
  { icon: Mail, title: "Email us", value: "support@edusmart.ai", sub: "Replies within 24 hours", color: "from-violet-500 to-purple-500" },
  { icon: Phone, title: "Call us", value: "+1 (555) 019-2837", sub: "Mon–Fri, 9AM–6PM", color: "from-emerald-500 to-teal-500" },
  { icon: MapPin, title: "Visit us", value: "1 EduTech Plaza", sub: "San Francisco, CA 94107", color: "from-sky-500 to-cyan-500" },
  { icon: Clock, title: "Support hours", value: "24/7 for Pro", sub: "8AM–8PM for Free", color: "from-amber-500 to-orange-500" },
];

const TOPICS = ["General question", "Billing & plans", "Technical issue", "Partnership", "School / Team plan", "Something else"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <SiteShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-100/80 border border-violet-200 rounded-full px-3 py-1.5">
          <MessageSquare size={12} className="text-violet-600" /> We'd love to hear from you
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
          Get in <span className="text-gradient-animate">touch</span>
        </h1>
        <p className="mt-4 text-slate-500 max-w-xl mx-auto">
          Questions about plans, your account, partnerships or schools? Drop us a line and a real human (with AI backup) will reply.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CHANNELS.map((c) => (
          <div key={c.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center card-hover">
            <div className={`h-12 w-12 mx-auto rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shadow-lg icon-wobble`}><c.icon size={22} /></div>
            <h3 className="mt-4 font-bold text-slate-900 text-sm">{c.title}</h3>
            <p className="mt-1 text-xs text-slate-700 font-medium">{c.value}</p>
            <p className="mt-1 text-[11px] text-slate-400">{c.sub}</p>
          </div>
        ))}
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-violet-500/5 p-8 sm:p-10">
          {sent ? (
            <div className="text-center py-12 animate-pop">
              <div className="h-16 w-16 mx-auto rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <CheckCircle2 size={30} />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-slate-900">Message sent!</h2>
              <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto">
                Thanks {form.name || "there"} — we've received your message and will reply to <b className="text-slate-700">{form.email}</b> within 24 hours.
              </p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", topic: TOPICS[0], message: "" }); }}
                className="mt-6 text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Your name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">Email address</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@example.com" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Topic</label>
                <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition bg-white">
                  {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Message</label>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 transition resize-none" />
              </div>
              <button type="submit" className="btn-primary btn-shine w-full flex items-center justify-center gap-2 text-white text-sm font-bold py-3 rounded-xl">
                Send Message <Send size={15} />
              </button>
              <p className="text-[11px] text-slate-400 text-center">This is a demo form — no data is actually transmitted.</p>
            </form>
          )}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 card-hover">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center"><LifeBuoy size={18} /></div>
            <h3 className="font-bold text-slate-900 text-sm">Help center</h3>
          </div>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed">Browse tutorials and guides for every portal — from your first quiz to class analytics.</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 card-hover">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Headset size={18} /></div>
            <h3 className="font-bold text-slate-900 text-sm">Priority support</h3>
          </div>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed">Pro and School plans get priority replies with a dedicated channel and faster SLAs.</p>
        </div>
      </section>
    </SiteShell>
  );
}
