export const Skeleton = ({ className = "h-4 w-full" }) => <div className={`skeleton ${className}`} aria-hidden="true" />;

export function PageLoader({ label = "Loading" }) {
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        <p className="text-sm text-slate-500">{label}...</p>
      </div>
    </div>
  );
}

export function CardSkeletons({ n = 6 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="card space-y-3 p-5">
          <Skeleton className="h-5 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" />
        </div>
      ))}
    </div>
  );
}
