"use client";
import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useA11y } from "./A11yProvider";
import { useT } from "./LangProvider";

/** Shows text with a "Listen" button. The word being spoken is highlighted. */
export default function ReadAloudText({ text, className = "" }) {
  const { a11y } = useA11y();
  const tr = useT();
  const [playing, setPlaying] = useState(false);
  const [range, setRange] = useState(null);

  const stop = () => {
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setPlaying(false);
    setRange(null);
  };
  useEffect(() => stop, []); // stop when leaving the page
  useEffect(() => { stop(); }, [text]);

  const play = () => {
    if (!("speechSynthesis" in window)) return toast.error(tr("This browser cannot read text aloud."));
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "bn-BD";
    u.rate = a11y.speechRate;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("bn"));
    if (voice) u.voice = voice;
    else toast.info(tr("No Bangla voice found on this device, so the sound may be different."));
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      const w = text.slice(e.charIndex).match(/^\S+/);
      setRange([e.charIndex, e.charIndex + (w ? w[0].length : 1)]);
    };
    u.onend = u.onerror = () => { setPlaying(false); setRange(null); };
    setPlaying(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div>
      <p className={`whitespace-pre-wrap text-lg leading-relaxed text-ink-900 dark:text-slate-100 ${className}`}>
        {range ? (<>{text.slice(0, range[0])}<mark className="mark">{text.slice(range[0], range[1])}</mark>{text.slice(range[1])}</>) : text}
      </p>
      <button onClick={playing ? stop : play} className="btn-outline mt-4" aria-pressed={playing}>
        {playing ? <><Square size={16} /> {tr("Stop")}</> : <><Volume2 size={16} /> {tr("Listen")}</>}
      </button>
    </div>
  );
}
