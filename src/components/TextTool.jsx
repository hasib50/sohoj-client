"use client";
import { useState } from "react";
import { toast } from "sonner";
import { RotateCcw, Sparkles } from "lucide-react";
import ResultView from "./ResultView";
import { api } from "@/lib/api";
import { useT } from "./LangProvider";

export default function TextTool({ title, desc, endpoint, placeholder, withLevel, button }) {
  const tr = useT();
  const [text, setText] = useState("");
  const [level, setLevel] = useState("easy");
  const [busy, setBusy] = useState(false);
  const [doc, setDoc] = useState(null);

  async function run(e) {
    e.preventDefault();
    setBusy(true);
    try {
      setDoc(await api(endpoint, { method: "POST", body: { text, ...(withLevel && { level }) } }));
      toast.success(tr("Done. Saved to your library."));
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow"><Sparkles size={22} /></span><h1 className="text-3xl">{tr(title)}</h1></div>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{tr(desc)}</p>
      <form onSubmit={run} className="card mt-6 border-t-4 border-t-brand-500 p-5 shadow-lift sm:p-6">
        <label htmlFor="text" className="label">{tr("Your text (up to 4000 characters)")}</label>
        <textarea id="text" rows={9} maxLength={4000} value={text} onChange={(e) => setText(e.target.value)} placeholder={tr(placeholder)} className="input resize-y text-base" />
        {withLevel && (
          <fieldset className="mt-4">
            <legend className="label">{tr("How simple?")}</legend>
            <div className="inline-flex rounded-lg border border-slate-300 p-1 dark:border-ink-700">
              {[["easy", "Easy"], ["very-easy", "Very easy"]].map(([v, l]) => (
                <button type="button" key={v} onClick={() => setLevel(v)} aria-pressed={level === v} className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${level === v ? "bg-brand-600 text-white shadow-glow" : "text-slate-600 dark:text-slate-300"}`}>{tr(l)}</button>
              ))}
            </div>
          </fieldset>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button className="btn-primary" disabled={busy || text.trim().length < 10}><Sparkles size={16} /> {busy ? tr("Working...") : tr(button)}</button>
          {doc && <button type="button" className="btn-ghost" onClick={() => { setDoc(null); setText(""); }}><RotateCcw size={16} /> {tr("Start over")}</button>}
          <span className="ml-auto text-sm text-slate-500">{text.length}/4000</span>
        </div>
      </form>
      {busy && <div className="skeleton mt-6 h-48" />}
      {doc && !busy && <div className="mt-6"><ResultView key={doc._id} doc={doc} /></div>}
    </div>
  );
}
