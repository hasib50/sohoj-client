"use client";
import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { useA11y } from "@/components/A11yProvider";
import ReadAloudText from "@/components/ReadAloudText";
import { api } from "@/lib/api";
import { useT } from "@/components/LangProvider";

const Toggle = ({ label, hint, on, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-4">
    <div><p className="font-medium text-ink-900 dark:text-white">{label}</p><p className="text-sm text-slate-500">{hint}</p></div>
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-brand-600" : "bg-slate-300 dark:bg-ink-700"}`}>
      <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-[1.4rem]" : "left-0.5"}`} />
    </button>
  </div>
);

export default function Settings() {
  const { a11y, setA11y, reset } = useA11y();
  const tr = useT();
  const [saving, setSaving] = useState(false);
  async function save() {
    setSaving(true);
    try { await api("/api/users/me", { method: "PATCH", body: { a11y } }); toast.success(tr("Saved to your account")); }
    catch (e) { toast.error(e.message); }
    setSaving(false);
  }
  const sel = "input max-w-xs";
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl">{tr("Reading settings")}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{tr("Changes apply right away. Press Save to keep them on every device you sign in with.")}</p>

      <div className="card mt-6 divide-y divide-slate-100 px-5 dark:divide-ink-800 sm:px-6">
        <div className="py-4">
          <label htmlFor="size" className="label">{tr("Text size")}: {a11y.textSize}%</label>
          <input id="size" type="range" min="90" max="150" step="5" value={a11y.textSize} onChange={(e) => setA11y({ textSize: Number(e.target.value) })} className="w-full accent-brand-600" />
        </div>
        <div className="py-4">
          <label htmlFor="ls" className="label">{tr("Line spacing")}</label>
          <select id="ls" className={sel} value={a11y.lineSpacing} onChange={(e) => setA11y({ lineSpacing: e.target.value })}>
            <option value="normal">{tr("Normal")}</option><option value="relaxed">{tr("Relaxed")}</option><option value="loose">{tr("Very loose")}</option>
          </select>
        </div>
        <Toggle label={tr("Wide letter spacing")} hint={tr("Adds space between letters and words")} on={a11y.letterSpacing === "wide"} onChange={(v) => setA11y({ letterSpacing: v ? "wide" : "normal" })} />
        <Toggle label={tr("High contrast")} hint={tr("Darker text and stronger borders")} on={a11y.highContrast} onChange={(v) => setA11y({ highContrast: v })} />
        <Toggle label={tr("Reduce motion")} hint={tr("Turns off animations")} on={a11y.reduceMotion} onChange={(v) => setA11y({ reduceMotion: v })} />
        <div className="py-4">
          <label htmlFor="rate" className="label">{tr("Reading speed")}: {a11y.speechRate.toFixed(1)}x</label>
          <input id="rate" type="range" min="0.5" max="1.5" step="0.1" value={a11y.speechRate} onChange={(e) => setA11y({ speechRate: Number(e.target.value) })} className="w-full accent-brand-600" />
        </div>
      </div>

      <div className="card mt-6 p-5 sm:p-6">
        <p className="mb-3 text-sm font-semibold text-slate-500">{tr("Preview")}</p>
        <ReadAloudText text="এটি একটি নমুনা লেখা। আপনার পছন্দের আকার, গতি আর স্পষ্টতা এখানে দেখে নিন।" />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={save} disabled={saving} className="btn-primary"><Save size={16} /> {saving ? tr("Saving...") : tr("Save to my account")}</button>
        <button onClick={reset} className="btn-outline"><RotateCcw size={16} /> {tr("Reset to default")}</button>
      </div>
    </div>
  );
}
