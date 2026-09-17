import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";

const SAMPLE_NOTIFICATIONS = [
  { id: 1, title: "Assignment graded", desc: "Your AVL Tree lab was graded — you scored 88%.", time: "2h ago", unread: true },
  { id: 2, title: "New quiz available", desc: "DBMS quiz 4 is now open and ready to take.", time: "5h ago", unread: true },
  { id: 3, title: "Certificate earned", desc: "You unlocked the 'Data Structures' certificate.", time: "1d ago", unread: true },
  { id: 4, title: "New message", desc: "Prof. Meena replied to your question on recursion.", time: "2d ago", unread: false },
];

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(SAMPLE_NOTIFICATIONS);
  const ref = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const unread = items.filter((i) => i.unread).length;

  function markAllRead() {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  }

  function toggleRead(id) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: !i.unread } : i)));
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-violet-300 transition"
      >
        <Bell size={15} className="text-slate-500" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[9px] font-semibold bg-rose-500 text-white rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-lg z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-bold text-slate-800">Notifications</p>
            <button onClick={markAllRead} className="text-[11px] font-semibold text-violet-600 hover:underline">
              Mark all as read
            </button>
          </div>

          {unread === 0 && <p className="px-4 py-6 text-xs text-slate-400 text-center">You're all caught up.</p>}

          <div className="max-h-80 overflow-y-auto">
            {items.map((i) => (
              <button
                key={i.id}
                onClick={() => toggleRead(i.id)}
                className={`w-full text-left px-4 py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition ${
                  i.unread ? "bg-violet-50/60" : ""
                }`}
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-700">{i.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{i.desc}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{i.time}</p>
                  </div>
                  {i.unread && <span className="h-2 w-2 rounded-full bg-violet-500 shrink-0 mt-1.5" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}