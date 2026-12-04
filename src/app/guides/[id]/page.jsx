"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { useFetch } from "@/lib/api";
import ReadAloudText from "@/components/ReadAloudText";
import { PageLoader } from "@/components/Skeleton";
import CategoryArt from "@/components/CategoryArt";
import { useT } from "@/components/LangProvider";

export default function GuideDetail() {
  const { id } = useParams();
  const tr = useT();
  const { data: g, loading, error } = useFetch(`/api/guides/${id}`, { auth: false });
  const [done, setDone] = useState({});
  if (loading) return <PageLoader />;
  if (error) return <div className="wrap py-20 text-center"><h1 className="text-3xl">{tr("Guide not found")}</h1><Link href="/guides" className="btn-primary mt-6">{tr("All guides")}</Link></div>;

  // Listen button reads the summary AND all steps (summary first, so its highlight still works)
  const spoken = [g.summary, ...g.steps.map((s, i) => `${i + 1}. ${s}`)].join("\n");

  return (
    <div className="wrap max-w-3xl py-12 sm:py-16">
      <Link href="/guides" className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 dark:text-brand-300"><ArrowLeft size={16} /> {tr("All guides")}</Link>
      <div className="mt-6 overflow-hidden rounded-3xl shadow-lift"><CategoryArt category={g.category} className="h-48 w-full sm:h-56" /></div>
      <span className="badge mt-6 bg-marker-200 text-ink-950">{tr(g.category)}</span>
      <h1 className="mt-3 text-4xl">{g.title}</h1>
      {g.titleEn && <p className="mt-1 text-slate-500">{g.titleEn}</p>}
      <div className="mt-6"><ReadAloudText text={g.summary} speakText={spoken} /></div>
      <ol className="mt-10 space-y-3">
        {g.steps.map((s, i) => (
          <li key={i}>
            <button onClick={() => setDone({ ...done, [i]: !done[i] })} aria-pressed={!!done[i]} className="card flex w-full items-start gap-4 p-4 text-left transition hover:border-brand-400">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-bold transition ${done[i] ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100"}`}>{done[i] ? <Check size={18} /> : i + 1}</span>
              <span className={`pt-1 text-lg ${done[i] ? "text-slate-400 line-through" : "text-ink-900 dark:text-slate-100"}`}>{s}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}