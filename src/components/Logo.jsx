import Link from "next/link";

export default function Logo({ href = "/", className = "", light = false }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Sohoj home">
      <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-6">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4F73FF" />
            <stop offset="1" stopColor="#2447E8" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#logo-g)" />
        <rect x="14" y="38" width="36" height="9" rx="3" fill="#FFD84D" />
        <path d="M18 22h28M18 30h20" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <span className={`font-sans text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink-900 dark:text-white"}`}>
        Sohoj <span className={`font-medium ${light ? "text-white/60" : "text-slate-400"}`}>সহজ</span>
      </span>
    </Link>
  );
}
