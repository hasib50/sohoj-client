"use client";
import { BookOpen, Eye, FileText, ScanText, ThumbsDown, ThumbsUp, Users } from "lucide-react";
import StatCard from "@/components/StatCard";
import { useFetch } from "@/lib/api";

export default function AdminOverview() {
  const { data: s, loading, error } = useFetch("/api/admin/stats");
  const total = (s?.helpful || 0) + (s?.notHelpful || 0);
  const pct = total ? Math.round((s.helpful / total) * 100) : 0;
  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl">Admin overview</h1><p className="mt-1 text-slate-600 dark:text-slate-400">How Sohoj is being used.</p></div>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total users" value={s?.totalUsers} loading={loading} />
        <StatCard icon={BookOpen} label="Guides" value={s?.totalGuides} loading={loading} tone="marker" />
        <StatCard icon={FileText} label="Saved results" value={s?.totalDocs} loading={loading} tone="green" />
        <StatCard icon={Users} label="Admins" value={s?.admins} loading={loading} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={ScanText} label="Simplified texts" value={s?.types.simplify} loading={loading} />
        <StatCard icon={FileText} label="Explained notices" value={s?.types.explain} loading={loading} tone="green" />
        <StatCard icon={Eye} label="Image descriptions" value={s?.types.image} loading={loading} tone="marker" />
      </div>
      <section className="card p-6">
        <h2 className="text-xl">Result quality</h2>
        {loading ? <div className="skeleton mt-4 h-6" /> : total === 0 ? <p className="mt-3 text-slate-500">No feedback yet.</p> : (
          <>
            <div className="mt-4 h-4 overflow-hidden rounded-full bg-red-200 dark:bg-red-900/40" role="img" aria-label={`${pct}% helpful`}><div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${pct}%` }} /></div>
            <p className="mt-3 flex gap-6 text-sm"><span className="flex items-center gap-1.5"><ThumbsUp size={16} className="text-emerald-600" /> {s.helpful} helpful</span><span className="flex items-center gap-1.5"><ThumbsDown size={16} className="text-red-600" /> {s.notHelpful} not helpful</span></p>
          </>
        )}
      </section>
    </div>
  );
}
