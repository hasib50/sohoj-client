import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
      <button className="btn-outline px-3" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-1.5">
          {i > 0 && n - nums[i - 1] > 1 && <span className="px-1 text-slate-400">...</span>}
          <button onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined}
            className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${n === page ? "bg-brand-600 text-white" : "hover:bg-slate-200 dark:hover:bg-ink-800"}`}>{n}</button>
        </span>
      ))}
      <button className="btn-outline px-3" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
    </nav>
  );
}
