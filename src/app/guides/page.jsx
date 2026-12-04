"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CategoryArt from "@/components/CategoryArt";
import { EmptyArt } from "@/components/MiniArt";
import Pagination from "@/components/Pagination";
import { CardSkeletons } from "@/components/Skeleton";
import { useFetch } from "@/lib/api";
import { useT } from "@/components/LangProvider";

const CATS = ["All", "Reading", "Money & Bills", "Safety", "Forms & Documents", "Health"];

export default function GuidesPage() {
  const tr = useT();
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  useEffect(() => { const t = setTimeout(() => { setSearch(q); setPage(1); }, 350); return () => clearTimeout(t); }, [q]);
  const qs = new URLSearchParams({ page, limit: 9, ...(search && { search }), ...(cat !== "All" && { category: cat }) });
  const { data, loading, error } = useFetch(`/api/guides?${qs}`, { auth: false });

  return (
    <>
    <PageBanner icon={BookOpen} title={tr("Guides")} text={tr("Short, step by step help for everyday things like bills, forms and staying safe online.")} />
    <div className="wrap pb-16">
      <div className="card relative z-10 -mt-8 flex flex-col gap-4 p-4 shadow-lift lg:flex-row lg:items-center">
        <div className="relative lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="input pl-10" placeholder={tr("Search guides")} aria-label={tr("Search guides")} />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={tr("Filter by category")}>
          {CATS.map((c) => (
            <button key={c} onClick={() => { setCat(c); setPage(1); }} aria-pressed={cat === c}
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${cat === c ? "bg-brand-600 text-white shadow-glow" : "border border-slate-200 bg-white hover:border-brand-400 dark:border-ink-700 dark:bg-ink-900"}`}>{tr(c)}</button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {loading ? <CardSkeletons /> : error ? <p className="text-red-600">{error}</p> : data.items.length === 0 ? (
          <div className="card flex flex-col items-center p-10 text-center"><EmptyArt className="h-32 w-48" /><p className="mt-2 font-semibold text-ink-900 dark:text-white">{tr("No guides found")}</p><p className="mt-1 text-slate-500">{tr("Try a different word or category.")}</p></div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((g) => (
              <Link key={g._id} href={`/guides/${g._id}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative h-40 overflow-hidden"><CategoryArt category={g.category} className="h-full w-full transition duration-500 group-hover:scale-105" />
                  <span className="badge absolute left-4 top-4 bg-white/90 text-ink-950 shadow-soft">{tr(g.category)}</span></div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl group-hover:text-brand-700 dark:group-hover:text-brand-300">{g.title}</h2>
                  {g.titleEn && <p className="mt-1 text-sm text-slate-500">{g.titleEn}</p>}
                  <p className="mt-3 flex-1 text-slate-600 dark:text-slate-400">{g.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-brand-700 dark:text-brand-300">{g.steps.length} {tr("steps")} <span aria-hidden className="inline-block transition group-hover:translate-x-1">&rarr;</span></p>
                </div>
              </Link>
            ))}
          </div>
        )}
        {data && <Pagination page={data.page} pages={data.pages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}
      </div>
    </div>
    </>
  );
}
