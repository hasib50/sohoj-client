"use client";
import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import Pagination from "@/components/Pagination";
import { fmtDate, useFetch } from "@/lib/api";

export default function AdminFeedback() {
  const [rating, setRating] = useState(""); const [page, setPage] = useState(1);
  const qs = new URLSearchParams({ page, limit: 10, ...(rating && { rating }) });
  const { data, loading, error } = useFetch(`/api/admin/feedback?${qs}`);
  return (
    <div>
      <h1 className="text-3xl">Feedback</h1>
      <div className="mt-5 flex gap-2" role="group" aria-label="Filter feedback">
        {[["", "All"], ["helpful", "Helpful"], ["not-helpful", "Not helpful"]].map(([v, l]) => (
          <button key={v} onClick={() => { setRating(v); setPage(1); }} aria-pressed={rating === v} className={`rounded-lg px-3.5 py-2 text-sm font-medium ${rating === v ? "bg-brand-600 text-white" : "border border-slate-200 bg-white dark:border-ink-700 dark:bg-ink-900"}`}>{l}</button>
        ))}
      </div>
      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500 dark:border-ink-700"><tr><th className="p-4 font-semibold">Result</th><th className="p-4 font-semibold">From</th><th className="p-4 font-semibold">Rating</th><th className="p-4 font-semibold">Date</th></tr></thead>
          <tbody className="divide-y divide-slate-100 dark:divide-ink-800">
            {loading ? <tr><td colSpan={4} className="p-6"><div className="skeleton h-8" /></td></tr> : error ? <tr><td colSpan={4} className="p-6 text-red-600">{error}</td></tr> : data.items.length === 0 ? <tr><td colSpan={4} className="p-8 text-center text-slate-500">No feedback yet.</td></tr> : data.items.map((f) => (
              <tr key={f._id}>
                <td className="p-4 font-medium text-ink-900 dark:text-white">{f.documentTitle}</td>
                <td className="p-4 text-slate-500">{f.userEmail}</td>
                <td className="p-4">{f.rating === "helpful" ? <span className="inline-flex items-center gap-1.5 text-emerald-600"><ThumbsUp size={15} /> Helpful</span> : <span className="inline-flex items-center gap-1.5 text-red-600"><ThumbsDown size={15} /> Not helpful</span>}</td>
                <td className="p-4 text-slate-500">{fmtDate(f.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </div>
  );
}
