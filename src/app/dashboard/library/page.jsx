"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import Pagination from "@/components/Pagination";
import { CardSkeletons } from "@/components/Skeleton";
import { fmtDate, useFetch } from "@/lib/api";
import { useT } from "@/components/LangProvider";

const TYPES = [["", "All"], ["simplify", "Simplified"], ["explain", "Explained"], ["image", "Images"]];
const LABEL = { simplify: "Simplified", explain: "Explained", image: "Image" };

export default function Library() {
  const tr = useT();
  const [q, setQ] = useState(""); const [search, setSearch] = useState("");
  const [type, setType] = useState(""); const [page, setPage] = useState(1);
  useEffect(() => { const t = setTimeout(() => { setSearch(q); setPage(1); }, 350); return () => clearTimeout(t); }, [q]);
  const qs = new URLSearchParams({ page, limit: 9, ...(search && { search }), ...(type && { type }) });
  const { data, loading, error } = useFetch(`/api/documents?${qs}`);

  return (
    <div>
      <h1 className="text-3xl">{tr("My library")}</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">{tr("Everything you simplified, explained or described.")}</p>
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative lg:w-80"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} className="input pl-10" placeholder={tr("Search your library")} aria-label={tr("Search your library")} /></div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={tr("Filter by type")}>
          {TYPES.map(([v, l]) => <button key={v} onClick={() => { setType(v); setPage(1); }} aria-pressed={type === v} className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${type === v ? "bg-brand-600 text-white" : "border border-slate-200 bg-white hover:border-brand-400 dark:border-ink-700 dark:bg-ink-900"}`}>{tr(l)}</button>)}
        </div>
      </div>
      <div className="mt-6">
        {loading ? <CardSkeletons /> : error ? <p className="text-red-600">{error}</p> : data.items.length === 0 ? (
          <div className="card p-10 text-center"><p className="font-semibold text-ink-900 dark:text-white">{tr("Nothing here yet")}</p><p className="mt-1 text-slate-500">{tr("Results you create are saved here automatically.")}</p><Link href="/dashboard/simplify" className="btn-primary mt-5">{tr("Simplify a text")}</Link></div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {data.items.map((d) => (
              <Link key={d._id} href={`/dashboard/library/${d._id}`} className="card flex h-full flex-col p-5 transition hover:border-brand-400 hover:shadow-md">
                <div className="flex items-center justify-between"><span className="badge bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100">{tr(LABEL[d.type])}</span>{d.isPublic && <span className="badge bg-emerald-100 text-emerald-800">{tr("Shared")}</span>}</div>
                <h2 className="mt-3 text-lg">{d.title}</h2>
                <p className="mt-2 line-clamp-3 flex-1 text-slate-600 dark:text-slate-400">{d.summary || d.simplified}</p>
                <p className="mt-4 text-sm text-slate-500">{fmtDate(d.createdAt)}</p>
              </Link>
            ))}
          </div>
        )}
        {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
      </div>
    </div>
  );
}
