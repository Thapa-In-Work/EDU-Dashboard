import { Calendar, Plus, Trash2, Bell, BellRing, ChevronLeft, ChevronRight, Clock, X, AlertTriangle } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const EVENTS_KEY = "edusmart_events";
const REMINDER_KEY = "edusmart_reminders_enabled";

const TYPES = {
  deadline: { label: "Deadline", bg: "bg-rose-50", text: "text-rose-600", dot: "bg-rose-500" },
  exam: { label: "Exam", bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-500" },
  class: { label: "Class", bg: "bg-sky-50", text: "text-sky-600", dot: "bg-sky-500" },
  task: { label: "Task", bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-500" },
  reminder: { label: "Reminder", bg: "bg-violet-50", text: "text-violet-600", dot: "bg-violet-500" },
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function loadEvents() {
  try {
    return JSON.parse(localStorage.getItem(EVENTS_KEY) || "[]");
  } catch {
    return [];
  }
}

function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [events, setEvents] = useState(loadEvents);
  const [showForm, setShowForm] = useState(false);
  const [formDate, setFormDate] = useState(dateKey(today));
  const [title, setTitle] = useState("");
  const [type, setType] = useState("deadline");
  const [time, setTime] = useState("09:00");
  const [notifEnabled, setNotifEnabled] = useState(() => localStorage.getItem(REMINDER_KEY) === "true");
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(REMINDER_KEY, String(notifEnabled));
  }, [notifEnabled]);

  function prevMonth() {
    setMonth((m) => (m === 0 ? (setYear((y) => y - 1), 11) : m - 1));
  }

  function nextMonth() {
    setMonth((m) => (m === 11 ? (setYear((y) => y + 1), 0) : m + 1));
  }

  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  function eventsFor(day) {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === key);
  }

  function addEvent() {
    if (!title.trim()) return;
    const ev = { id: Date.now(), date: formDate, title: title.trim(), type, time };
    setEvents((prev) => [...prev, ev]);
    setTitle("");
    setShowForm(false);
  }

  function deleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const todayKey = dateKey(today);
  const upcoming = sorted.filter((e) => e.date >= todayKey);

  function daysUntil(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    return Math.round((target - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  }

  async function toggleReminders() {
    const next = !notifEnabled;
    if (next) {
      if ("Notification" in window && Notification.permission === "default") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") return;
      }
    }
    setNotifEnabled(next);
  }

  useEffect(() => {
    if (!notifEnabled || !("Notification" in window) || Notification.permission !== "granted") return;
    const check = () => {
      const now = new Date();
      const nowKey = dateKey(now);
      const currentMin = now.getHours() * 60 + now.getMinutes();
      upcoming.forEach((e) => {
        const [hh, mm] = (e.time || "09:00").split(":").map(Number);
        const evMin = hh * 60 + mm;
        const mins = Math.round((new Date(e.date + "T23:59:59") - new Date(nowKey + "T00:00:00")) / 60000) + evMin - currentMin;
        const id = `${e.id}`;
        if (!notifiedRef.current.has(id) && e.date === nowKey && mins >= 0 && mins <= 30) {
          notifiedRef.current.add(id);
          new Notification(`Upcoming: ${e.title}`, {
            body: `${e.type} at ${e.time} · ${e.date}`,
            tag: id,
          });
        }
      });
    };
    check();
    const iv = setInterval(check, 30000);
    return () => clearInterval(iv);
  }, [notifEnabled, events]); // eslint-disable-line react-hooks/exhaustive-deps

  const todayEvents = eventsFor(today.getDate()).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
      <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
            <Calendar size={16} className="text-violet-500" /> {MONTHS[month]} {year}
          </h3>
          <div className="flex items-center gap-2">
            <button onClick={toggleReminders}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium rounded-xl transition ${notifEnabled ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
              {notifEnabled ? <BellRing size={12} /> : <Bell size={12} />}
              {notifEnabled ? "Reminders On" : "Enable Reminders"}
            </button>
            <button onClick={prevMonth} className="h-7 w-7 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center">
              <ChevronLeft size={14} />
            </button>
            <button onClick={nextMonth} className="h-7 w-7 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-center text-[10px] font-semibold text-slate-400 py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            const evs = d ? eventsFor(d) : [];
            const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const hasDeadline = evs.some((e) => e.type === "deadline" || e.type === "exam");
            return (
              <button key={i} onClick={() => { if (d) { setFormDate(`${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`); setShowForm(true); } }}
                className={`min-h-16 rounded-xl border p-1.5 text-left transition flex flex-col ${isToday ? "border-violet-400 bg-violet-50" : "border-slate-100 hover:bg-slate-50"}`}>
                <span className={`text-[11px] font-semibold ${isToday ? "text-violet-700" : "text-slate-500"}`}>{d}</span>
                <div className="flex-1 space-y-0.5 mt-0.5 overflow-hidden">
                  {evs.slice(0, 3).map((e) => (
                    <span key={e.id} className={`block text-[9px] font-medium px-1 py-0.5 rounded ${TYPES[e.type]?.bg} ${TYPES[e.type]?.text} truncate`}>{e.title}</span>
                  ))}
                  {evs.length > 3 && <span className="block text-[9px] text-slate-400 pl-1">+{evs.length - 3} more</span>}
                </div>
                {hasDeadline && <span className="mt-auto text-[9px] text-rose-500 flex items-center gap-0.5"><AlertTriangle size={9} /></span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-800">Today · {today.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</h3>
            <button onClick={() => { setFormDate(todayKey); setShowForm(true); }}
              className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
              <Plus size={12} /> Add
            </button>
          </div>
          {todayEvents.length > 0 ? (
            <div className="space-y-2">
              {todayEvents.map((e) => <EventRow key={e.id} e={e} onDelete={deleteEvent} />)}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-3 text-center">Nothing scheduled today.</p>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <h3 className="text-sm font-semibold text-slate-800 mb-3">Upcoming Deadlines</h3>
          {upcoming.length > 0 ? (
            <div className="space-y-2">
              {upcoming.slice(0, 6).map((e) => {
                const days = daysUntil(e.date);
                return (
                  <div key={e.id} className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${TYPES[e.type]?.dot}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-700 truncate">{e.title}</p>
                      <p className="text-[10px] text-slate-400">{e.date} · {e.time}</p>
                    </div>
                    <span className={`text-[10px] font-semibold shrink-0 ${days <= 1 ? "text-rose-500" : days <= 3 ? "text-amber-500" : "text-slate-400"}`}>
                      {days === 0 ? "Today" : days === 1 ? "Tomorrow" : `${days}d left`}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-3 text-center">No upcoming deadlines.</p>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">Add Event / Deadline</h3>
              <button onClick={() => setShowForm(false)} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <X size={16} className="text-slate-500" />
              </button>
            </div>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event title"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 mb-3" />
            <div className="grid grid-cols-2 gap-2 mb-3">
              {Object.entries(TYPES).map(([key, t]) => (
                <button key={key} onClick={() => setType(key)}
                  className={`px-2 py-1.5 text-[11px] font-medium rounded-xl transition ${type === key ? t.bg + " " + t.text + " ring-1 ring-current" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
            </div>
            <button onClick={addEvent} className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
              <Plus size={14} /> Add to Calendar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function EventRow({ e, onDelete }) {
  const t = TYPES[e.type] || TYPES.task;
  return (
    <div className="flex items-center gap-2 p-2 rounded-xl border border-slate-100">
      <div className={`h-8 w-8 rounded-lg ${t.bg} ${t.text} flex items-center justify-center shrink-0`}>
        <Clock size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-700 truncate">{e.title}</p>
        <p className="text-[10px] text-slate-400">{e.time} · {t.label}</p>
      </div>
      <button onClick={() => onDelete(e.id)} className="h-7 w-7 rounded-lg hover:bg-rose-50 text-slate-300 hover:text-rose-500 flex items-center justify-center shrink-0">
        <Trash2 size={12} />
      </button>
    </div>
  );
}
