"use client";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, Pill, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import ResultView from "@/components/ResultView";
import { api } from "@/lib/api";
import { useT } from "@/components/LangProvider";

export default function Describe() {
  const tr = useT();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [doc, setDoc] = useState(null);
  const input = useRef(null);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  function pick(f) {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) return toast.error(tr("Please choose a PNG, JPG or WEBP image."));
    if (f.size > 4 * 1024 * 1024) return toast.error(tr("The image is too large. Maximum 4 MB."));
    setFile(f); setPreview(URL.createObjectURL(f)); setDoc(null);
  }
  async function run(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const form = new FormData();
      form.append("image", file);
      setDoc(await api("/api/ai/describe", { method: "POST", form }));
      toast.success(tr("Done. Saved to your library."));
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl">{tr("Describe an image")}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{tr("Upload a photo or screenshot. Sohoj describes it in Bangla and reads any text it can see.")}</p>
      <form onSubmit={run} className="card mt-6 p-5 sm:p-6">
        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" id="img" onChange={(e) => pick(e.target.files?.[0])} />
        <label htmlFor="img" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]); }}
          className="grid cursor-pointer place-items-center rounded-xl border-2 border-dashed border-slate-300 p-8 text-center transition hover:border-brand-500 dark:border-ink-700">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt={tr("Selected preview")} className="max-h-72 rounded-lg object-contain" />
          ) : (<div><ImagePlus size={36} className="mx-auto text-brand-600" /><p className="mt-3 font-semibold text-ink-900 dark:text-white">{tr("Choose an image or drop it here")}</p><p className="text-sm text-slate-500">{tr("PNG, JPG or WEBP, up to 4 MB")}</p></div>)}
        </label>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="btn-primary" disabled={!file || busy}><Sparkles size={16} /> {busy ? tr("Looking...") : tr("Describe it")}</button>
          {file && <button type="button" className="btn-ghost" onClick={() => { setFile(null); setPreview(""); setDoc(null); }}><RotateCcw size={16} /> {tr("Choose another")}</button>}
        </div>
      </form>
      <div role="note" className="mt-4 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200">
        <Pill size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p><strong>{tr("Medicine or prescription?")}</strong> {tr("AI can misread handwriting or doses. Before you take any medicine, check its name and dose with your doctor or pharmacist.")}</p>
      </div>
      {busy && <div className="skeleton mt-6 h-48" />}
      {doc && !busy && <div className="mt-6"><ResultView key={doc._id} doc={doc} /></div>}
    </div>
  );
}
