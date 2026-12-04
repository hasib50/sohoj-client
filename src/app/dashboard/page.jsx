"use client";
import Link from "next/link";
import { ArrowRight, Eye, FileText, Headphones, Library, ScanText } from "lucide-react";
import StatCard from "@/components/StatCard";
import { authClient } from "@/lib/auth-client";
import { fmtDate, useFetch } from "@/lib/api";
import { useT } from "@/components/LangProvider";

const TYPE = { simplify: "Simplified", explain: "Explained", image: "Image" };

export default function Overview() {
  const tr = useT();
  const { data: session } = authClient.useSession();
  const { data, loading } = useFetch("/api/documents/summary");
  const first = session?.user?.name?.split(" ")[0];
  const tools = [
    ["/dashboard/simplify", ScanText, "Simplify text", "Make a hard paragraph easy"],
    ["/dashboard/explain", FileText, "Explain a notice", "Get papers, dates and steps"],
    ["/dashboard/describe", Eye, "Describe image", "Hear what a picture shows"],
  ];
  return (
    <div className="space-y-8">
      <section className="hero-bg relative isolate overflow-hidden rounded-3xl p-6 text-white sm:p-9">
        <div aria-hidden className="dotgrid absolute inset-0 -z-10 opacity-30" />
        <div aria-hidden className="absolute -right-10 -top-10 -z-10 h-52 w-52 rounded-full bg-marker-400/25 blur-3xl" />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-aqua-300">{tr("Welcome to Sohoj")}</p>
            <h1 className="mt-1 text-3xl !text-white sm:text-4xl">{tr("Welcome,")} {first}</h1>
            <p className="mt-2 max-w-lg text-slate-300">{tr("Pick a tool or open something you saved.")}</p>
            <Link href="/dashboard/simplify" className="btn-marker mt-5">{tr("Simplify a text")} <ArrowRight size={16} /></Link>
          </div>
          <span aria-hidden className="hidden h-24 w-24 place-items-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur sm:grid"><Headphones size={42} className="text-marker-300" /></span>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Library} label={tr("Saved items")} value={data?.total ?? 0} loading={loading} />
        <StatCard icon={ScanText} label={tr("Simplified texts")} value={data?.counts.simplify ?? 0} loading={loading} tone="marker" />
        <StatCard icon={FileText} label={tr("Explained notices")} value={data?.counts.explain ?? 0} loading={loading} tone="green" />
        <StatCard icon={Eye} label={tr("Image descriptions")} value={data?.counts.image ?? 0} loading={loading} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {tools.map(([h, I, t, d]) => (
          <Link key={h} href={h} className="card card-hover group flex items-center gap-4 p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow"><I size={22} /></span><div><p className="font-semibold text-ink-900 dark:text-white">{tr(t)}</p><p className="text-sm text-slate-500">{tr(d)}</p></div>
          </Link>
        ))}
      </div>
      <section className="card p-5 sm:p-6">
        <div className="flex items-center justify-between"><h2 className="text-xl">{tr("Recent items")}</h2><Link href="/dashboard/library" className="text-sm font-semibold text-brand-700 dark:text-brand-300">{tr("View all")}</Link></div>
        {loading ? <div className="skeleton mt-4 h-24" /> : data.recent.length === 0 ? (
          <p className="mt-4 text-slate-500">{tr("Nothing saved yet.")} <Link href="/dashboard/simplify" className="font-semibold text-brand-700 underline dark:text-brand-300">{tr("Try simplifying a text.")}</Link></p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 dark:divide-ink-800">
            {data.recent.map((d) => (
              <li key={d._id}><Link href={`/dashboard/library/${d._id}`} className="flex items-center justify-between gap-4 rounded-lg py-3 hover:bg-slate-50 dark:hover:bg-ink-800/50">
                <span className="truncate font-medium text-ink-900 dark:text-white">{d.title}</span>
                <span className="flex shrink-0 items-center gap-3 text-sm text-slate-500"><span className="badge bg-slate-100 dark:bg-ink-800">{tr(TYPE[d.type])}</span>{fmtDate(d.createdAt)}</span>
              </Link></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
