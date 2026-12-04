"use client";
// Small illustrations for empty states and the 404 page.
export function NotFoundArt({ className = "" }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
      <defs><linearGradient id="nf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5F84FF" /><stop offset="1" stopColor="#2DD4BF" /></linearGradient></defs>
      <circle cx="120" cy="84" r="64" fill="url(#nf)" opacity=".18" />
      <rect x="70" y="30" width="88" height="112" rx="12" fill="#fff" stroke="#BCD0FF" strokeWidth="3" />
      {[52, 68, 84].map((y, i) => <rect key={i} x="84" y={y} width={i === 2 ? 40 : 60} height="7" rx="3.5" fill="#D5DEFB" />)}
      <circle cx="150" cy="106" r="30" fill="#fff" fillOpacity=".85" stroke="#2447E8" strokeWidth="8" />
      <path d="M172 128 L204 158" stroke="#FFD84D" strokeWidth="11" strokeLinecap="round" />
      <text x="150" y="118" textAnchor="middle" fontSize="34" fontWeight="800" fill="#2447E8" fontFamily="sans-serif">?</text>
    </svg>
  );
}

export function EmptyArt({ className = "" }) {
  return (
    <svg viewBox="0 0 240 150" className={className} aria-hidden="true">
      <circle cx="120" cy="78" r="58" fill="#BCD0FF" opacity=".35" />
      <rect x="64" y="40" width="112" height="76" rx="12" fill="#fff" stroke="#BCD0FF" strokeWidth="3" />
      <path d="M64 58 L120 94 L176 58" fill="none" stroke="#5F84FF" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="176" cy="40" r="14" fill="#FFD84D" /><path d="M170 40 h12 M176 34 v12" stroke="#14243A" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
