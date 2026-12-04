export default function StatCard({ icon: Icon, label, value, loading, tone = "brand" }) {
  const tones = {
    brand: "from-brand-500 to-brand-700 text-white shadow-glow",
    marker: "from-marker-300 to-marker-500 text-ink-950 shadow-marker",
    green: "from-aqua-400 to-aqua-600 text-white shadow-[0_12px_30px_-12px_rgba(20,184,166,.7)]",
  };
  return (
    <div className="card card-hover flex items-center gap-4 p-5">
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tones[tone]}`}><Icon size={22} /></span>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        {loading ? <div className="skeleton mt-1 h-7 w-12" /> : <p className="font-sans text-3xl font-bold text-ink-900 dark:text-white">{value}</p>}
      </div>
    </div>
  );
}
