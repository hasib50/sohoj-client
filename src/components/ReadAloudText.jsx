"use client";
import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useA11y } from "./A11yProvider";
import { useT } from "./LangProvider";
import { API_URL } from "@/lib/api";

let warnedNoVoice = false;

function loadVoices() {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const now = synth.getVoices();
    if (now.length) return resolve(now);
    const done = () => {
      synth.removeEventListener("voiceschanged", done);
      clearTimeout(timer);
      resolve(synth.getVoices());
    };
    const timer = setTimeout(done, 1500);
    synth.addEventListener("voiceschanged", done);
  });
}
const pickBanglaVoice = (voices) =>
  voices.find((v) => /^bn[-_]bd/i.test(v.lang)) || voices.find((v) => /^bn/i.test(v.lang));

// Long text is sent in pieces (at sentence ends) so each audio request stays small.
function chunkText(t, max = 700) {
  const parts = [];
  let start = 0;
  while (start < t.length) {
    let end = Math.min(start + max, t.length);
    if (end < t.length) {
      const s = t.slice(start, end);
      const cut = Math.max(s.lastIndexOf("।"), s.lastIndexOf("."), s.lastIndexOf("?"), s.lastIndexOf("!"), s.lastIndexOf("\n"));
      if (cut > max * 0.4) end = start + cut + 1;
    }
    if (t.slice(start, end).trim()) parts.push({ start, text: t.slice(start, end) });
    start = end;
  }
  return parts;
}

/**
 * Shows `text` with a "Listen" button. The word being spoken is highlighted.
 * `speakText` (optional) is what actually gets read aloud. It should start with `text`,
 * so the highlight still lines up. Use it to read more than what is shown (e.g. guide steps).
 */
export default function ReadAloudText({ text, speakText, className = "" }) {
  const { a11y } = useA11y();
  const tr = useT();
  const spoken = speakText || text;
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState(null);
  const runId = useRef(0);
  const audioRef = useRef(null);

  const stop = () => {
    runId.current += 1;
    audioRef.current?.pause();
    audioRef.current = null;
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setPlaying(false);
    setLoading(false);
    setRange(null);
  };
  useEffect(() => stop, []); // stop when leaving the page
  useEffect(() => { stop(); }, [spoken]);
  useEffect(() => { window.speechSynthesis?.getVoices(); }, []);

  // Option A: the device has a Bangla voice -> use the browser (free, instant)
  const playBrowser = (voice) => {
    const u = new SpeechSynthesisUtterance(spoken);
    u.lang = voice?.lang || "bn-BD";
    u.rate = a11y.speechRate;
    if (voice) u.voice = voice;
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      const w = spoken.slice(e.charIndex).match(/^\S+/);
      setRange([e.charIndex, e.charIndex + (w ? w[0].length : 1)]);
    };
    u.onend = u.onerror = () => { setPlaying(false); setRange(null); };
    setPlaying(true);
    window.speechSynthesis.speak(u);
  };

  // Option B: no Bangla voice -> the server makes Bangla audio (works on any device)
  const fetchAudio = async (piece) => {
    const res = await fetch(`${API_URL}/api/ai/speak`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: piece.text }),
    });
    if (!res.ok) throw new Error("audio failed");
    return URL.createObjectURL(await res.blob());
  };

  const playServer = async (id) => {
    const pieces = chunkText(spoken);
    let next = fetchAudio(pieces[0]);
    next.catch(() => {});
    let url = await next; // if the first piece fails, the caller falls back to the browser voice
    for (let i = 0; i < pieces.length; i++) {
      if (runId.current !== id) { URL.revokeObjectURL(url); return; }
      const upcoming = i + 1 < pieces.length ? fetchAudio(pieces[i + 1]) : null;
      upcoming?.catch(() => {});
      setLoading(false);
      setPlaying(true);
      await new Promise((resolve) => {
        const a = new Audio(url);
        a.playbackRate = a11y.speechRate;
        audioRef.current = a;
        a.ontimeupdate = () => {
          if (!a.duration) return;
          const pos = pieces[i].start + Math.floor((a.currentTime / a.duration) * pieces[i].text.length);
          const from = Math.max(spoken.lastIndexOf(" ", pos), spoken.lastIndexOf("\n", pos)) + 1;
          const m = spoken.slice(from).match(/^\S+/);
          setRange([from, from + (m ? m[0].length : 1)]);
        };
        a.onended = a.onerror = resolve;
        a.play().catch(resolve);
      });
      URL.revokeObjectURL(url);
      if (!upcoming) break;
      try { url = await upcoming; } catch {
        if (runId.current === id) toast.error(tr("Audio could not be made. Please try again."));
        break;
      }
    }
    if (runId.current === id) { setPlaying(false); setRange(null); }
  };

  const play = async () => {
    stop();
    const id = runId.current;
    const hasSynth = "speechSynthesis" in window;
    const voice = hasSynth ? pickBanglaVoice(await loadVoices()) : null;
    if (runId.current !== id) return;
    if (voice) return playBrowser(voice);

    setLoading(true);
    try {
      await playServer(id);
    } catch {
      if (runId.current !== id) return;
      setLoading(false);
      if (!hasSynth) return toast.error(tr("Audio could not be made. Please try again."));
      if (!warnedNoVoice) {
        warnedNoVoice = true;
        toast.info(tr("No Bangla voice found on this device, so the sound may be different."), { id: "no-bn-voice" });
      }
      playBrowser(null);
    }
  };

  // Only the words inside the shown text can be highlighted (the steps are read, but shown below)
  const shown = range && range[0] < text.length ? [range[0], Math.min(range[1], text.length)] : null;

  return (
    <div>
      <p className={`whitespace-pre-wrap text-lg leading-relaxed text-ink-900 dark:text-slate-100 ${className}`}>
        {shown ? (<>{text.slice(0, shown[0])}<mark className="mark">{text.slice(shown[0], shown[1])}</mark>{text.slice(shown[1])}</>) : text}
      </p>
      <button onClick={playing || loading ? stop : play} className="btn-outline mt-4" aria-pressed={playing} aria-busy={loading}>
        {playing || loading
          ? <><Square size={16} /> {loading ? tr("Preparing audio...") : tr("Stop")}</>
          : <><Volume2 size={16} /> {tr("Listen")}</>}
      </button>
    </div>
  );
}