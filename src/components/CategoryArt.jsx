"use client";
import { useEffect, useRef, useState } from "react";

// Real photo for each guide category. If the photo is missing, the drawn illustration below is shown instead.
const PHOTOS = {
  Reading: { src: "/guides/reading.jpg", alt: "A person reading an instruction leaflet" },
  "Money & Bills": { src: "/guides/bills.jpg", alt: "A person holding 1000 taka notes" },
  "Forms & Documents": { src: "/guides/forms.jpg", alt: "A stack of papers and documents" },
  Health: { src: "/guides/health.jpg", alt: "A person checking a smartwatch" },
  Safety: { src: "/guides/safety.jpg", alt: "Safety helmets stored in yellow cages" },
};

const Dots = () => (
  <g opacity=".18" fill="#fff">
    {Array.from({ length: 11 }).map((_, r) => Array.from({ length: 18 }).map((_, c) => <circle key={`${r}-${c}`} cx={12 + c * 23} cy={10 + r * 20} r="1.6" />))}
  </g>
);

const Sparkle = ({ x, y, s = 1, c = "#FFD84D" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6 Z" fill={c} />
);

const SCENES = {
  Reading: {
    from: "#2447E8", to: "#5F84FF",
    body: (
      <>
        <path d="M200 72 C170 58 120 58 88 72 L88 172 C120 160 170 160 200 174 Z" fill="#fff" />
        <path d="M200 72 C230 58 280 58 312 72 L312 172 C280 160 230 160 200 174 Z" fill="#EEF3FF" />
        <path d="M200 72 V174" stroke="#BCD0FF" strokeWidth="3" />
        {[88, 104, 136, 150].map((y, i) => <rect key={i} x="108" y={y} width={i % 2 ? 56 : 70} height="6" rx="3" fill="#C7D2FE" />)}
        <rect x="108" y="116" width="48" height="13" rx="4" fill="#FFD84D" />
        {[88, 104, 120, 136, 150].map((y, i) => <rect key={i} x="222" y={y} width={i % 2 ? 60 : 72} height="6" rx="3" fill="#D5DEFB" />)}
        <circle cx="296" cy="100" r="30" fill="#fff" fillOpacity=".25" stroke="#fff" strokeWidth="7" />
        <path d="M318 122 L344 150" stroke="#FFD84D" strokeWidth="10" strokeLinecap="round" />
        <rect x="44" y="46" width="58" height="50" rx="13" fill="#fff" />
        <text x="73" y="82" textAnchor="middle" fontSize="27" fontWeight="800" fill="#2447E8" fontFamily="sans-serif">Aa</text>
        <Sparkle x={140} y={40} s={1.1} /><Sparkle x={352} y={56} s={0.8} c="#99F6E4" /><Sparkle x={52} y={160} s={0.8} c="#99F6E4" />
      </>
    ),
  },
  "Money & Bills": {
    from: "#0F766E", to: "#2DD4BF",
    body: (
      <>
        <path d="M120 36 h120 v150 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 z" fill="#fff" />
        <rect x="136" y="52" width="88" height="10" rx="5" fill="#99F6E4" />
        {[76, 94, 112].map((y, i) => <g key={i}><rect x="136" y={y} width="44" height="7" rx="3.5" fill="#D1D5DB" /><rect x="196" y={y} width="28" height="7" rx="3.5" fill="#E5E7EB" /></g>)}
        <rect x="136" y="138" width="88" height="24" rx="8" fill="#FFD84D" />
        <rect x="146" y="146" width="30" height="8" rx="4" fill="#14243A" /><rect x="190" y="146" width="24" height="8" rx="4" fill="#14243A" />
        {[0, 1, 2, 3].map((i) => { const y = 170 - i * 15; return <g key={i}><rect x="252" y={y} width="76" height="15" fill="#F5C400" /><ellipse cx="290" cy={y} rx="38" ry="11" fill="#FFD84D" stroke="#E0A800" strokeWidth="2" /><ellipse cx="290" cy={y + 15} rx="38" ry="11" fill="#F5C400" opacity=".0" /></g>; })}
        <circle cx="72" cy="140" r="30" fill="#FFD84D" stroke="#E0A800" strokeWidth="4" />
        <text x="72" y="152" textAnchor="middle" fontSize="32" fontWeight="800" fill="#B45309" style={{ fontFamily: "var(--font-hind), sans-serif" }}>৳</text>
        <Sparkle x={60} y={52} s={1} c="#fff" /><Sparkle x={356} y={44} s={0.9} />
      </>
    ),
  },
  Safety: {
    from: "#1A2D75", to: "#5F84FF",
    body: (
      <>
        <path d="M200 30 L272 56 V112 C272 152 238 178 200 192 C162 178 128 152 128 112 V56 Z" fill="#fff" />
        <path d="M200 30 L272 56 V112 C272 152 238 178 200 192 Z" fill="#EEF3FF" />
        <path d="M168 110 l22 22 l44 -50" stroke="#14B8A6" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="302" y="66" width="58" height="104" rx="13" fill="#0F1830" stroke="#fff" strokeWidth="4" />
        <rect x="320" y="116" width="22" height="18" rx="4" fill="#FFD84D" />
        <path d="M324 116 v-8 a7 7 0 0 1 14 0 v8" stroke="#FFD84D" strokeWidth="4" fill="none" />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={20 + i * 23} y="92" width="18" height="28" rx="6" fill="#fff" fillOpacity=".92" /><circle cx={29 + i * 23} cy="106" r="4" fill="#2447E8" /></g>)}
        <Sparkle x={70} y={52} s={0.9} c="#99F6E4" /><Sparkle x={270} y={20} s={0.8} />
      </>
    ),
  },
  "Forms & Documents": {
    from: "#F59E0B", to: "#FB923C",
    body: (
      <>
        <rect x="124" y="28" width="148" height="164" rx="13" fill="#fff" />
        <rect x="140" y="44" width="70" height="11" rx="5.5" fill="#14243A" />
        {[0, 1, 2].map((i) => { const y = 72 + i * 36; return <g key={i}><rect x="140" y={y} width="20" height="20" rx="5" fill="#D7F5F0" stroke="#14B8A6" strokeWidth="2.5" /><path d={`M144 ${y + 10} l5 5 l8 -10`} stroke="#0D9488" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x="170" y={y + 3} width={i === 1 ? 66 : 82} height="7" rx="3.5" fill="#CBD5E1" /><rect x="170" y={y + 14} width="46" height="6" rx="3" fill="#E2E8F0" /></g>; })}
        <g transform="rotate(35 316 120)"><rect x="306" y="56" width="20" height="104" rx="5" fill="#2447E8" /><polygon points="306,160 326,160 316,184" fill="#FFD84D" /><rect x="306" y="56" width="20" height="16" rx="5" fill="#14243A" /></g>
        <circle cx="72" cy="140" r="34" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="9 6" />
        <text x="72" y="150" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff" fontFamily="sans-serif">OK</text>
        <Sparkle x={66} y={50} s={1} c="#fff" /><Sparkle x={350} y={30} s={0.8} c="#fff" />
      </>
    ),
  },
  Health: {
    from: "#E11D48", to: "#FB7185",
    body: (
      <>
        <path d="M200 176 C116 124 108 70 150 56 C176 48 196 62 200 76 C204 62 224 48 250 56 C292 70 284 124 200 176 Z" fill="#fff" />
        <path d="M118 112 H168 l12 -28 l18 56 l14 -38 l10 10 H284" stroke="#E11D48" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="rotate(-32 330 90)"><rect x="296" y="76" width="70" height="28" rx="14" fill="#fff" /><path d="M310 76 H331 V104 H310 a14 14 0 0 1 0 -28 Z" fill="#FFD84D" /></g>
        <rect x="40" y="72" width="58" height="58" rx="15" fill="#fff" />
        <rect x="62" y="84" width="14" height="34" rx="4" fill="#14B8A6" /><rect x="52" y="94" width="34" height="14" rx="4" fill="#14B8A6" />
        <circle cx="342" cy="156" r="9" fill="#fff" fillOpacity=".9" /><circle cx="316" cy="172" r="6" fill="#FFD84D" />
        <Sparkle x={150} y={34} s={0.9} c="#fff" /><Sparkle x={60} y={168} s={0.8} c="#FFD84D" />
      </>
    ),
  },
};

// The drawn cover (used when there is no photo)
function CategoryIllustration({ category, className = "" }) {
  const s = SCENES[category] || SCENES.Reading;
  const id = `bg-${(category || "x").replace(/[^a-z]/gi, "")}`;
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={`${category} guide illustration`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={s.from} /><stop offset="1" stopColor={s.to} /></linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${id})`} />
      <circle cx="350" cy="30" r="86" fill="#fff" opacity=".10" />
      <circle cx="30" cy="205" r="74" fill="#fff" opacity=".08" />
      <Dots />
      {s.body}
    </svg>
  );
}

// Shows the real photo. If the photo file is missing or fails to load, it falls back to the drawn cover.
export default function CategoryArt({ category, className = "" }) {
  const photo = PHOTOS[category];
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);

  // If the image failed before React attached its error handler, catch it here.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setBroken(true);
  }, []);

  if (!photo || broken) return <CategoryIllustration category={category} className={className} />;
  return (
    <img
      ref={ref}
      src={photo.src}
      alt={photo.alt}
      loading="lazy"
      onError={() => setBroken(true)}
      className={`${className} object-cover`}
    />
  );
}