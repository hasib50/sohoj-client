"use client";
import { Contrast, RotateCcw, Rows3, Type } from "lucide-react";
import { useA11y } from "./A11yProvider";
import { useT } from "./LangProvider";

const Btn = ({ on, onClick, icon: I, children }) => {
  const tr = useT();
  return <button onClick={onClick} aria-pressed={on} className={`btn ${on ? "bg-brand-600 text-white shadow-glow" : "btn-outline"}`}><I size={16} /> {tr(children)}</button>;
};

export default function ComfortDemo() {
  const { a11y, setA11y, reset } = useA11y();
  const tr = useT();
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <h2 className="section-title">{tr("Make every page comfortable for your eyes")}</h2>
        <p className="section-sub">{tr("Change the size, spacing and contrast right now. The whole site follows your choice, and signed-in users can save it to their account.")}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Btn icon={Type} on={a11y.textSize > 100} onClick={() => setA11y({ textSize: a11y.textSize >= 130 ? 100 : a11y.textSize + 15 })}>Larger text</Btn>
          <Btn icon={Rows3} on={a11y.lineSpacing !== "normal"} onClick={() => setA11y({ lineSpacing: a11y.lineSpacing === "normal" ? "relaxed" : a11y.lineSpacing === "relaxed" ? "loose" : "normal" })}>Line spacing</Btn>
          <Btn icon={Rows3} on={a11y.letterSpacing === "wide"} onClick={() => setA11y({ letterSpacing: a11y.letterSpacing === "wide" ? "normal" : "wide" })}>Wide letters</Btn>
          <Btn icon={Contrast} on={a11y.highContrast} onClick={() => setA11y({ highContrast: !a11y.highContrast })}>High contrast</Btn>
          <button onClick={reset} className="btn-ghost"><RotateCcw size={16} /> {tr("Reset")}</button>
        </div>
      </div>
      <div className="relative">
        <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-500/25 via-aqua-400/15 to-marker-400/25 blur-xl" />
        <div className="card p-6 sm:p-8">
          <p className="text-sm font-semibold text-slate-500">{tr("Sample text")}</p>
          <p className="mt-3 font-display text-xl text-ink-900 dark:text-white">বিদ্যুৎ বিলের শেষ তারিখ আগামী মাসের ১০ তারিখ। এর মধ্যে টাকা জমা দিন।</p>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Your electricity bill is due on the 10th of next month. Please pay before that date.</p>
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500"><span className="mark">১০ তারিখ</span> {tr("highlighted so you never miss it")}</div>
        </div>
      </div>
    </div>
  );
}
