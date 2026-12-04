"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";
import ResultView from "@/components/ResultView";
import PageBanner from "@/components/PageBanner";
import { api } from "@/lib/api";
import { useT } from "@/components/LangProvider";

const SAMPLE = "উক্ত আবেদনপত্রের সহিত যথাযথভাবে সত্যায়িত দলিলাদি সংযুক্ত করিয়া নির্ধারিত তারিখের মধ্যে দাখিল করিতে হইবে।";

export default function TryPage() {
  const tr = useT();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [doc, setDoc] = useState(null);

  async function run(e) {
    e.preventDefault();
    setBusy(true);
    try { setDoc(await api("/api/ai/try", { method: "POST", body: { text }, auth: false })); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  }

  return (
    <>
    <PageBanner icon={Sparkles} title={tr("Try Sohoj, no account needed")} text={tr("Paste a hard sentence or paragraph. You get a simple Bangla version you can read and listen to.")} />
    <div className="wrap max-w-3xl pb-16 pt-0">
      <form onSubmit={run} className="card relative z-10 -mt-8 p-5 shadow-lift sm:p-6">
        <label htmlFor="t" className="label">{tr("Your text (Bangla or English, up to 800 characters)")}</label>
        <textarea id="t" rows={6} maxLength={800} value={text} onChange={(e) => setText(e.target.value)} className="input resize-y text-base" placeholder={tr("Paste text here")} />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="btn-primary" disabled={busy || text.trim().length < 10}>{busy ? tr("Simplifying...") : tr("Make it simple")}</button>
          <button type="button" className="btn-ghost" onClick={() => setText(SAMPLE)}>{tr("Use a sample")}</button>
          <span className="ml-auto text-sm text-slate-500">{text.length}/800</span>
        </div>
      </form>
      {busy && <div className="mt-8"><div className="skeleton h-40" /></div>}
      {doc && !busy && (
        <div className="mt-8 space-y-4">
          <ResultView doc={doc} guest />
          <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <p className="font-medium text-ink-900 dark:text-white">{tr("Want to save results, explain notices and describe images?")}</p>
            <Link href="/sign-up" className="btn-primary">{tr("Create a free account")}</Link>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
