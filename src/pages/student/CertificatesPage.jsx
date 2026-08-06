import { Award, Download, GraduationCap, Sparkles } from "lucide-react";
import { useState } from "react";

const HISTORY_KEY = "edusmart_quiz_history";

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

const STYLES = [
  { border: "from-violet-500 via-fuchsia-500 to-amber-400", badge: "bg-violet-600" },
  { border: "from-emerald-500 via-teal-500 to-sky-400", badge: "bg-emerald-600" },
  { border: "from-rose-500 via-orange-400 to-amber-400", badge: "bg-rose-600" },
];

export default function CertificatesPage() {
  const history = loadHistory();
  const passed = history.filter((h) => h.passed);
  const [selected, setSelected] = useState(passed[0]?.id ?? null);

  const certs = passed.map((h, i) => ({ ...h, style: STYLES[i % STYLES.length] }));
  const active = certs.find((c) => c.id === selected) || certs[0];

  function downloadCert(c) {
    if (!c) return;
    const student = localStorage.getItem("edusmart_student_name") || "Student";
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Certificate</title>
<style>
  body { margin: 0; padding: 40px; background: #f1f0ff; font-family: Georgia, serif; }
  .cert { max-width: 800px; margin: auto; background: #fff; border: 3px solid #6C5DD3; padding: 50px; text-align: center; }
  .cert h1 { letter-spacing: 4px; color: #6C5DD3; font-size: 26px; margin-bottom: 10px; }
  .cert h2 { font-size: 22px; margin: 20px 0 8px; color: #333; }
  .cert .line { border-top: 1px solid #ddd; width: 60%; margin: 20px auto; }
  .cert p { color: #666; }
  .cert .score { font-size: 20px; color: #16a34a; }
</style></head><body>
<div class="cert">
  <h1>CERTIFICATE OF ACHIEVEMENT</h1>
  <div class="line"></div>
  <p>This certificate is proudly presented to</p>
  <h2>${escapeHtml(student)}</h2>
  <p>for successfully passing the quiz</p>
  <h2>${escapeHtml(c.category)} (${c.difficulty})</h2>
  <p class="score">Score: ${c.percentage}% &mdash; ${c.correct}/${c.total} correct</p>
  <div class="line"></div>
  <p>EduSmart AI &middot; ${c.date}</p>
</div></body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `certificate-${c.category.replace(/\W+/g, "-").toLowerCase()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  if (certs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mb-4">
          <Award size={28} />
        </div>
        <h2 className="text-lg font-bold text-slate-800">No certificates yet</h2>
        <p className="text-sm text-slate-400 mt-1">Score 60% or higher on a quiz to earn a certificate.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
      <div className="space-y-2">
        {certs.map((c) => (
          <button key={c.id} onClick={() => setSelected(c.id)}
            className={`w-full text-left p-3 rounded-xl border transition ${selected === c.id ? "border-violet-400 bg-violet-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
            <div className="flex items-center gap-2">
              <div className={`h-8 w-8 rounded-lg ${c.style.badge} text-white flex items-center justify-center shrink-0`}>
                <Award size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-700 truncate">{c.category}</p>
                <p className="text-[10px] text-slate-400">{c.date} · {c.percentage}%</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="xl:col-span-2 flex flex-col items-center gap-4">
          <div className={`w-full max-w-xl rounded-3xl p-1 bg-gradient-to-r ${active.style.border} shadow-lg`}>
            <div className="bg-white rounded-[22px] px-8 py-10 text-center">
              <div className="flex items-center justify-center gap-2 text-violet-600 mb-3">
                <GraduationCap size={22} />
                <span className="font-bold tracking-[0.3em] text-sm">EDUSMART AI</span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-[0.35em] uppercase mt-6">Certificate of Achievement</p>
              <p className="text-sm text-slate-500 mt-6">This certifies that</p>
              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                {localStorage.getItem("edusmart_student_name") || "Student"}
              </h2>
              <p className="text-sm text-slate-500 mt-6">has successfully passed the quiz</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <Sparkles size={14} className="text-amber-500" />
                <h3 className="text-xl font-bold text-violet-700">{active.category}</h3>
                <Sparkles size={14} className="text-amber-500" />
              </div>
              <div className="flex items-center justify-center gap-6 mt-6 text-center">
                <div>
                  <p className="text-2xl font-bold text-emerald-600">{active.percentage}%</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-1">Score</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div>
                  <p className="text-2xl font-bold text-slate-800">{active.correct}/{active.total}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-1">Correct</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div>
                  <p className="text-2xl font-bold text-slate-800 capitalize">{active.difficulty}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-1">Level</p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-8">Awarded on {active.date}</p>
            </div>
          </div>
          <button onClick={() => downloadCert(active)}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
            <Download size={14} /> Download Certificate
          </button>
        </div>
      )}
    </div>
  );
}
