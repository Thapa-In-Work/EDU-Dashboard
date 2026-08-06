import { Highlighter, Palette, Save, RotateCcw, FileText, X, StickyNote } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const NOTES_KEY = "edusmart_notes";
const HIGHLIGHTS_KEY = "edusmart_note_html";

const PALETTE = [
  { name: "Yellow", hex: "#FEF08A", text: "#92400E" },
  { name: "Green", hex: "#BBF7D0", text: "#14532D" },
  { name: "Blue", hex: "#BFDBFE", text: "#1E3A8A" },
  { name: "Pink", hex: "#FBCFE8", text: "#831843" },
  { name: "Orange", hex: "#FED7AA", text: "#7C2D12" },
  { name: "Purple", hex: "#E9D5FF", text: "#581C87" },
];

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    const notes = raw ? JSON.parse(raw) : [];
    return notes.filter((n) => n.body && n.body.trim());
  } catch {
    return [];
  }
}

function loadHtml() {
  try {
    return JSON.parse(localStorage.getItem(HIGHLIGHTS_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function HighlighterPage() {
  const notes = useRef(loadNotes()).current;
  const [selectedId, setSelectedId] = useState(notes[0]?.id ?? null);
  const [htmlMap, setHtmlMap] = useState(loadHtml);
  const [activeColor, setActiveColor] = useState(PALETTE[0].hex);
  const contentRef = useRef(null);

  const currentNote = notes.find((n) => n.id === selectedId) || null;

  useEffect(() => {
    if (!contentRef.current || !currentNote) return;
    contentRef.current.innerHTML = htmlMap[currentNote.id] || escapeHtml(currentNote.body);
  }, [selectedId, htmlMap, currentNote]);

  useEffect(() => {
    localStorage.setItem(HIGHLIGHTS_KEY, JSON.stringify(htmlMap));
  }, [htmlMap]);

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function applyHighlight() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const container = contentRef.current;
    if (!container || !container.contains(range.commonAncestorContainer)) return;
    if (range.toString().trim().length === 0) return;

    const span = document.createElement("span");
    span.style.backgroundColor = activeColor;
    span.className = "rounded-sm px-0.5";
    try {
      range.surroundContents(span);
    } catch {
      const frag = range.extractContents();
      span.appendChild(frag);
      range.insertNode(span);
    }
    sel.removeAllRanges();
    saveHtml();
  }

  function saveHtml() {
    if (!contentRef.current || !currentNote) return;
    setHtmlMap((prev) => ({ ...prev, [currentNote.id]: contentRef.current.innerHTML }));
  }

  function clearHighlights() {
    if (!contentRef.current || !currentNote) return;
    const plain = escapeHtml(currentNote.body);
    contentRef.current.innerHTML = plain;
    saveHtml();
  }

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-violet-50 text-violet-400 flex items-center justify-center mb-4">
          <Highlighter size={28} />
        </div>
        <h2 className="text-lg font-bold text-slate-800">No notes to highlight</h2>
        <p className="text-sm text-slate-400 mt-1">Create a note with content in the Notes tab first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <StickyNote size={15} className="text-slate-400" />
        <select value={selectedId ?? ""} onChange={(e) => setSelectedId(Number(e.target.value))}
          className="text-xs px-3 py-2 border border-slate-200 rounded-xl bg-white outline-none focus:ring-2 focus:ring-violet-200">
          {notes.map((n) => <option key={n.id} value={n.id}>{n.title}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        <div className="xl:col-span-1 space-y-3">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <p className="text-[10px] text-slate-400 font-medium mb-3 flex items-center gap-1"><Palette size={11} /> Highlight Color</p>
            <div className="grid grid-cols-3 gap-2">
              {PALETTE.map((c) => (
                <button key={c.name} onClick={() => setActiveColor(c.hex)} title={c.name}
                  className={`h-9 rounded-xl flex items-center justify-center text-[9px] font-bold transition ${activeColor === c.hex ? "ring-2 ring-violet-500 ring-offset-1" : "hover:scale-105"}`}
                  style={{ backgroundColor: c.hex, color: c.text }}>
                  {activeColor === c.hex ? "✓" : c.name[0]}
                </button>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              <button onClick={applyHighlight}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-violet-600 rounded-xl hover:bg-violet-700 transition">
                <Highlighter size={13} /> Highlight Selection
              </button>
              <button onClick={saveHtml}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-violet-600 bg-violet-50 rounded-xl hover:bg-violet-100 transition">
                <Save size={13} /> Save
              </button>
              <button onClick={clearHighlights}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 bg-rose-50 rounded-xl hover:bg-rose-100 transition">
                <RotateCcw size={13} /> Clear Highlights
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
            <h3 className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <FileText size={13} className="text-violet-500" /> How to highlight
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              1. Select the text in your note.<br />
              2. Pick a highlight color.<br />
              3. Click "Highlight Selection".<br />
              4. Click Save when done.
            </p>
          </div>
        </div>

        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Highlighter size={16} className="text-violet-500" />
              <h3 className="font-semibold text-slate-800 text-sm">{currentNote.title}</h3>
            </div>
            <button onClick={() => setSelectedId(null)}
              className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center" title="Close">
              <X size={16} className="text-slate-400" />
            </button>
          </div>
          {currentNote ? (
            <div ref={contentRef} contentEditable
              className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap outline-none focus:ring-2 focus:ring-violet-200 rounded-xl p-3 min-h-[300px] border border-slate-100"
              onKeyUp={saveHtml} onMouseUp={() => {}} onPaste={saveHtml} />
          ) : (
            <p className="text-sm text-slate-400 py-16 text-center">Select a note to begin highlighting.</p>
          )}
        </div>
      </div>
    </div>
  );
}
