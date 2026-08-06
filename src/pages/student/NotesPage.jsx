import { StickyNote, Plus, FileText, Trash2, Upload, Search, X, Save, Pencil, Eye } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "edusmart_notes";

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export default function NotesPage() {
  const [notes, setNotes] = useState(loadNotes);
  const [search, setSearch] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [viewing, setViewing] = useState(null);
  const fileInput = useRef(null);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  function startNew() {
    setEditing(null);
    setTitle("");
    setBody("");
    setShowEditor(true);
  }

  function startEdit(note) {
    setEditing(note.id);
    setTitle(note.title);
    setBody(note.body);
    setShowEditor(true);
  }

  function saveNote() {
    if (!title.trim() && !body.trim()) return;
    const now = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    if (editing) {
      setNotes((prev) => prev.map((n) =>
        n.id === editing ? { ...n, title: title.trim() || "Untitled Note", body, date: n.date } : n
      ));
    } else {
      const note = {
        id: Date.now(),
        title: title.trim() || "Untitled Note",
        body,
        date: now,
      };
      setNotes((prev) => [note, ...prev]);
    }
    setShowEditor(false);
    setEditing(null);
    setTitle("");
    setBody("");
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (viewing?.id === id) setViewing(null);
    if (editing === id) { setShowEditor(false); setEditing(null); }
  }

  function handleUpload(e) {
    const files = Array.from(e.target.files);
    const newNotes = files.map((f, i) => ({
      id: Date.now() + i,
      title: f.name.replace(/\.\w+$/, ""),
      body: "",
      fileName: f.name,
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    }));
    const readers = files.map((f, i) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => { newNotes[i].body = String(reader.result || ""); resolve(); };
      reader.onerror = () => resolve();
      reader.readAsText(f);
    }));
    Promise.all(readers).then(() => {
      setNotes((prev) => [...newNotes, ...prev]);
    });
    if (fileInput.current) fileInput.current.value = "";
  }

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.body.toLowerCase().includes(search.toLowerCase())
  );

  function preview(body) {
    const clean = body.replace(/\s+/g, " ").trim();
    return clean.length > 120 ? clean.slice(0, 120) + "..." : clean || "No content yet — click to open";
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..." className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200" />
        </div>
        <div className="flex items-center gap-2">
          <input ref={fileInput} type="file" accept=".txt,.md,.text,.log" multiple onChange={handleUpload} className="hidden" />
          <button onClick={() => fileInput.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-violet-600 bg-violet-50 rounded-xl hover:bg-violet-100 transition">
            <Upload size={14} /> Upload
          </button>
          <button onClick={startNew}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
            <Plus size={14} /> New Note
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-400">{filtered.length} {filtered.length === 1 ? "note" : "notes"}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((n) => (
          <div key={n.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition cursor-pointer group"
            onClick={() => setViewing(n)}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-violet-500" />
                <span className="text-[11px] text-slate-400">{n.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={(e) => { e.stopPropagation(); startEdit(n); }}
                  className="h-7 w-7 rounded-lg hover:bg-slate-100 text-slate-300 hover:text-slate-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition" title="Edit">
                  <Pencil size={12} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); deleteNote(n.id); }}
                  className="h-7 w-7 rounded-lg hover:bg-rose-50 text-slate-300 hover:text-rose-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition" title="Delete">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <h3 className="text-sm font-semibold text-slate-800">{n.title}</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-3">{preview(n.body)}</p>
            {n.fileName && <span className="inline-block mt-2 text-[10px] text-slate-400 bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5">{n.fileName}</span>}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <StickyNote size={28} className="mx-auto mb-3 text-slate-300" />
          <p className="text-sm">No notes found. Create a new note or upload a file.</p>
        </div>
      )}

      {showEditor && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setShowEditor(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">{editing ? "Edit Note" : "New Note"}</h3>
              <button onClick={() => setShowEditor(false)} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <X size={16} className="text-slate-500" />
              </button>
            </div>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 mb-3" />
            <textarea value={body} onChange={(e) => setBody(e.target.value)}
              placeholder="Start writing your notes..." rows={10}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-200 resize-y" />
            <div className="flex justify-end gap-2 mt-3">
              <button onClick={() => setShowEditor(false)}
                className="px-3 py-2 text-xs font-medium text-slate-500 bg-slate-100 rounded-xl hover:bg-slate-200 transition">Cancel</button>
              <button onClick={saveNote}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
                <Save size={13} /> Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {viewing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setViewing(null)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">{viewing.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1"><Eye size={11} /> {viewing.date}</p>
              </div>
              <button onClick={() => setViewing(null)} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <X size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {viewing.body ? (
                <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-sans">{viewing.body}</pre>
              ) : (
                <p className="text-sm text-slate-400 italic">This note has no content.</p>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => { setViewing(null); startEdit(viewing); }}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-violet-600 bg-violet-50 rounded-xl hover:bg-violet-100 transition">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => { deleteNote(viewing.id); setViewing(null); }}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 bg-rose-50 rounded-xl hover:bg-rose-100 transition">
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
