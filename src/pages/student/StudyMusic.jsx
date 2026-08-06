import { useState, useRef, useEffect, useCallback } from "react";
import { Music2, Play, Pause, Volume2, VolumeX, Upload, Trash2 } from "lucide-react";
import Card from "./Card";

const builtInTracks = [
  { name: "Lo-fi Focus Beats", freq: 180, type: "sawtooth", source: "osc" },
  { name: "Deep Study Ambience", freq: 80, type: "sine", source: "osc" },
  { name: "Rainy Cafe Piano", freq: 260, type: "triangle", source: "osc" },
];

export default function StudyMusic() {
  const [userTracks, setUserTracks] = useState([]);
  const [playingId, setPlayingId] = useState(null);
  const [volume, setVolume] = useState(0.3);
  const audioCtx = useRef(null);
  const oscillator = useRef(null);
  const gainNode = useRef(null);
  const audioEl = useRef(null);
  const fileInput = useRef(null);

  useEffect(() => {
    return () => { stopOsc(); stopAudio(); if (audioCtx.current) audioCtx.current.close(); };
  }, []);

  function stopOsc() {
    if (oscillator.current) { try { oscillator.current.stop(); } catch {} oscillator.current = null; }
  }

  function stopAudio() {
    if (audioEl.current) { audioEl.current.pause(); audioEl.current.src = ""; audioEl.current = null; }
  }

  function stop() { stopOsc(); stopAudio(); }

  function playOsc(track) {
    if (!audioCtx.current) audioCtx.current = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = audioCtx.current;
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    osc.type = track.type;
    osc.frequency.setValueAtTime(track.freq, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(800, ctx.currentTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    oscillator.current = osc;
    gainNode.current = gain;
  }

  function playMp3(track) {
    const audio = new Audio(track.url);
    audio.volume = volume;
    audio.loop = true;
    audio.play();
    audioEl.current = audio;
    audio.addEventListener("ended", () => setPlayingId(null));
  }

  function toggle(track) {
    if (playingId === track.id) { stop(); setPlayingId(null); return; }
    stop();
    setPlayingId(track.id);
    if (track.source === "osc") playOsc(track);
    else playMp3(track);
  }

  function handleVolume(e) {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (gainNode.current) gainNode.current.gain.setValueAtTime(v, audioCtx.current.currentTime);
    if (audioEl.current) audioEl.current.volume = v;
  }

  const handleUpload = useCallback((e) => {
    const files = Array.from(e.target.files);
    const newTracks = files.map((f, i) => ({
      id: `user-${Date.now()}-${i}`,
      name: f.name.replace(/\.\w+$/, ""),
      url: URL.createObjectURL(f),
      source: "mp3",
    }));
    setUserTracks((prev) => [...prev, ...newTracks]);
    if (fileInput.current) fileInput.current.value = "";
  }, []);

  function removeTrack(id) {
    const track = userTracks.find((t) => t.id === id);
    if (playingId === id) { stop(); setPlayingId(null); }
    if (track?.url) URL.revokeObjectURL(track.url);
    setUserTracks((prev) => prev.filter((t) => t.id !== id));
  }

  function renderTrack(t, isUser) {
    const isPlaying = playingId === t.id;
    return (
      <div key={t.id} className="flex items-center gap-1.5">
        <button onClick={() => toggle(t)}
          className={`flex-1 flex items-center justify-between text-left px-2.5 py-2 rounded-lg transition ${
            isPlaying ? "bg-violet-50" : "hover:bg-slate-50"
          }`}>
          <div className="flex items-center gap-2 min-w-0">
            <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${
              isPlaying ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500"
            }`}>
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            </div>
            <span className="text-xs font-medium text-slate-700 truncate">{t.name}</span>
          </div>
          <span className={`text-[11px] shrink-0 ml-2 ${isPlaying ? "text-violet-500 animate-pulse" : "text-slate-400"}`}>
            {isPlaying ? "Playing" : isUser ? "MP3" : t.type}
          </span>
        </button>
        {isUser && (
          <button onClick={() => removeTrack(t.id)}
            className="h-7 w-7 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-500 flex items-center justify-center shrink-0" title="Remove">
            <Trash2 size={12} />
          </button>
        )}
      </div>
    );
  }

  return (
    <Card title="Study Music" icon={Music2}>
      <div className="space-y-1 mb-3">
        <p className="text-[10px] text-slate-400 font-medium px-1">Built-in Tracks</p>
        {builtInTracks.map((t) => renderTrack({ ...t, id: t.name }, false))}
      </div>

      {userTracks.length > 0 && (
        <div className="space-y-1 mb-3 border-t border-slate-100 pt-3">
          <p className="text-[10px] text-slate-400 font-medium px-1">My Music</p>
          {userTracks.map((t) => renderTrack(t, true))}
        </div>
      )}

      <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
        <input ref={fileInput} type="file" accept=".mp3,.wav,.ogg,.m4a,.flac" multiple
          onChange={handleUpload} className="hidden" />
        <button onClick={() => fileInput.current?.click()}
          className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-violet-600 bg-violet-50 rounded-lg hover:bg-violet-100 transition">
          <Upload size={12} /> Add MP3
        </button>
        {playingId && (
          <div className="flex items-center gap-2 ml-auto">
            {volume > 0 ? <Volume2 size={13} className="text-slate-400" /> : <VolumeX size={13} className="text-slate-400" />}
            <input type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolume}
              className="w-16 h-1 accent-violet-600" />
          </div>
        )}
      </div>
    </Card>
  );
}
