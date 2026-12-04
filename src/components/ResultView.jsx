"use client";
import { useState } from "react";
import { Check, Copy, Link2, ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import ReadAloudText from "./ReadAloudText";
import { api, fmtDate } from "@/lib/api";
import { useT } from "./LangProvider";

const LABEL = { simplify: "Simplified text", explain: "Explained notice", image: "Image description" };
const H = "mb-2 font-sans text-sm font-semibold text-slate-500 dark:text-slate-400";

export default function ResultView({ doc, readOnly = false, guest = false }) {
  const tr = useT();
  const [steps, setSteps] = useState(doc.steps || []);
  const [share, setShare] = useState({ isPublic: !!doc.isPublic, shareId: doc.shareId });
  const [rating, setRating] = useState(null);
  const main = doc.type === "image" ? doc.imageDescription : doc.simplified;
  const canAct = !readOnly && !guest && doc._id;

  async function toggle(i) {
    const done = !steps[i].done;
    setSteps(steps.map((s, k) => (k === i ? { ...s, done } : s)));
    if (!canAct) return;
    try { await api(`/api/documents/${doc._id}/steps`, { method: "PATCH", body: { index: i, done } }); }
    catch (e) { toast.error(e.message); }
  }
  async function toggleShare() {
    try {
      const out = await api(`/api/documents/${doc._id}/share`, { method: "PATCH", body: { isPublic: !share.isPublic } });
      setShare(out);
      toast.success(out.isPublic ? tr("Public link is on") : tr("Public link is off"));
    } catch (e) { toast.error(e.message); }
  }
  const link = share.shareId && typeof window !== "undefined" ? `${window.location.origin}/s/${share.shareId}` : "";
  async function copy(t, msg) {
    try { await navigator.clipboard.writeText(t); toast.success(msg); } catch { toast.error(tr("Could not copy")); }
  }
  async function vote(r) {
    try { await api("/api/feedback", { method: "POST", body: { documentId: doc._id, rating: r } }); setRating(r); toast.success(tr("Thanks for your feedback")); }
    catch (e) { toast.error(e.message); }
  }

  return (
    <article className="card relative animate-fade-up overflow-hidden p-6 pt-8 shadow-lift sm:p-8 sm:pt-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-500 via-aqua-400 to-marker-400" />
      <div className="flex flex-wrap items-center gap-3">
        <span className="badge bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100">{tr(LABEL[doc.type] || "Result")}</span>
        {doc.createdAt && <span className="text-sm text-slate-500">{fmtDate(doc.createdAt)}</span>}
      </div>
      <h2 className="mt-3 text-2xl sm:text-3xl">{doc.title}</h2>

      {main && (
        <section className="mt-6">
          <h3 className={H}>{doc.type === "image" ? tr("What the image shows") : tr("Simple version")}</h3>
          <ReadAloudText text={main} />
        </section>
      )}
      {doc.visibleText && (
        <section className="mt-6">
          <h3 className={H}>{tr("Text in the image")}</h3>
          <p className="whitespace-pre-wrap rounded-lg bg-slate-100 p-4 dark:bg-ink-800">{doc.visibleText}</p>
        </section>
      )}
      {doc.summary && (
        <section className="mt-6 rounded-xl border-l-4 border-marker-400 bg-marker-200/40 p-4 dark:bg-marker-400/10">
          <h3 className={H}>{tr("In short")}</h3>
          <p className="text-ink-900 dark:text-slate-100">{doc.summary}</p>
        </section>
      )}
      {doc.glossary?.length > 0 && (
        <section className="mt-6">
          <h3 className={H}>{tr("Hard words")}</h3>
          <dl className="grid gap-2 sm:grid-cols-2">
            {doc.glossary.map((g, i) => (
              <div key={i} className="rounded-lg border border-slate-200 p-3 dark:border-ink-700">
                <dt className="font-semibold text-ink-900 dark:text-white">{g.term}</dt><dd>{g.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {(doc.requiredDocs?.length > 0 || doc.deadlines?.length > 0) && (
        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          {doc.requiredDocs?.length > 0 && (<div><h3 className={H}>{tr("Papers you need")}</h3><ul className="list-disc space-y-1 pl-5">{doc.requiredDocs.map((d, i) => <li key={i}>{d}</li>)}</ul></div>)}
          {doc.deadlines?.length > 0 && (<div><h3 className={H}>{tr("Dates to remember")}</h3><ul className="list-disc space-y-1 pl-5">{doc.deadlines.map((d, i) => <li key={i}>{d}</li>)}</ul></div>)}
        </section>
      )}
      {steps.length > 0 && (
        <section className="mt-6">
          <h3 className={H}>{tr("What to do")}</h3>
          <ol className="space-y-2">
            {steps.map((s, i) => (
              <li key={i}>
                <button onClick={() => toggle(i)} disabled={readOnly} aria-pressed={s.done}
                  className="flex w-full items-start gap-3 rounded-lg border border-slate-200 p-3 text-left transition hover:border-brand-400 disabled:cursor-default dark:border-ink-700">
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${s.done ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 dark:border-slate-600"}`}>{s.done && <Check size={14} />}</span>
                  <span className={s.done ? "text-slate-400 line-through" : "text-ink-900 dark:text-slate-100"}>{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      {canAct && (
        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5 dark:border-ink-700">
          <button className="btn-outline" onClick={() => copy(main || doc.summary || "", tr("Copied"))}><Copy size={16} /> {tr("Copy")}</button>
          <button className="btn-outline" onClick={toggleShare}><Link2 size={16} /> {share.isPublic ? tr("Stop sharing") : tr("Share link")}</button>
          {share.isPublic && link && <button className="btn-ghost" onClick={() => copy(link, tr("Link copied"))}>{tr("Copy link")}</button>}
          <div className="ml-auto flex items-center gap-1" role="group" aria-label={tr("Helpful?")}>
            <span className="mr-1 text-sm text-slate-500">{tr("Helpful?")}</span>
            <button className={`btn-ghost px-3 ${rating === "helpful" ? "!bg-brand-100 !text-brand-800" : ""}`} onClick={() => vote("helpful")} aria-label={tr("Helpful")}><ThumbsUp size={16} /></button>
            <button className={`btn-ghost px-3 ${rating === "not-helpful" ? "!bg-red-100 !text-red-700" : ""}`} onClick={() => vote("not-helpful")} aria-label={tr("Not helpful")}><ThumbsDown size={16} /></button>
          </div>
        </div>
      )}
      <p className="mt-5 text-sm text-slate-500">{tr("AI can make mistakes. For official matters, please check with the office.")}</p>
    </article>
  );
}
