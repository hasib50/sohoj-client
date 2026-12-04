"use client";
// Simple flat, faceless characters for the "Who Sohoj is for" cards.
const Body = ({ shirt, skin, children }) => (
  <>
    <path d="M22 130 C22 96 40 84 60 84 C80 84 98 96 98 130 Z" fill={shirt} />
    <rect x="52" y="70" width="16" height="18" rx="6" fill={skin} />
    <circle cx="60" cy="54" r="22" fill={skin} />
    {children}
  </>
);

const KINDS = {
  lowvision: { bg: ["#DCE6FF", "#BCD0FF"], node: (
    <Body shirt="#2447E8" skin="#F2C9A5">
      <path d="M38 50 C38 30 82 30 82 50 C76 40 44 40 38 50 Z" fill="#14243A" />
      <circle cx="51" cy="56" r="8" fill="none" stroke="#14243A" strokeWidth="3" /><circle cx="69" cy="56" r="8" fill="none" stroke="#14243A" strokeWidth="3" /><path d="M59 56 h2" stroke="#14243A" strokeWidth="3" />
      <circle cx="98" cy="96" r="12" fill="#fff" fillOpacity=".6" stroke="#FFD84D" strokeWidth="4" /><path d="M106 105 L118 118" stroke="#FFD84D" strokeWidth="5" strokeLinecap="round" />
    </Body>) },
  elder: { bg: ["#CCFBF1", "#99F6E4"], node: (
    <Body shirt="#0D9488" skin="#E8B992">
      <path d="M36 54 C34 28 86 28 84 54 C80 40 40 40 36 54 Z" fill="#E5E7EB" /><circle cx="60" cy="27" r="9" fill="#E5E7EB" />
      <circle cx="51" cy="57" r="7" fill="none" stroke="#475569" strokeWidth="2.5" /><circle cx="69" cy="57" r="7" fill="none" stroke="#475569" strokeWidth="2.5" />
      <path d="M22 130 C28 108 44 100 60 100 C44 110 38 120 38 130 Z" fill="#FACC15" />
    </Body>) },
  helper: { bg: ["#FFF0A8", "#FFE680"], node: (
    <Body shirt="#F97316" skin="#D9A57A">
      <path d="M38 50 C38 28 82 28 82 50 C80 38 66 34 60 34 C54 34 40 38 38 50 Z" fill="#3B2A20" />
      <path d="M100 38 c0 -8 12 -8 12 0 c0 8 -12 14 -12 14 c0 0 -12 -6 -12 -14 c0 -8 12 -8 12 0 z" fill="#E11D48" transform="translate(-4 -4)" />
      <rect x="94" y="92" width="20" height="32" rx="5" fill="#0F1830" /><rect x="97" y="97" width="14" height="20" rx="2" fill="#99F6E4" />
    </Body>) },
  student: { bg: ["#FFE4E6", "#FECDD3"], node: (
    <Body shirt="#5F84FF" skin="#F2C9A5">
      <path d="M38 52 C38 30 82 30 82 52 C80 40 40 40 38 52 Z" fill="#14243A" />
      <path d="M36 54 C34 22 86 22 84 54" stroke="#14243A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="29" y="50" width="10" height="18" rx="5" fill="#FFD84D" /><rect x="81" y="50" width="10" height="18" rx="5" fill="#FFD84D" />
    </Body>) },
};

export default function PeopleArt({ kind = "lowvision", className = "" }) {
  const k = KINDS[kind] || KINDS.lowvision;
  const id = `pa-${kind}`;
  return (
    <svg viewBox="0 0 140 130" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={k.bg[0]} /><stop offset="1" stopColor={k.bg[1]} /></linearGradient></defs>
      <rect width="140" height="130" fill={`url(#${id})`} />
      <circle cx="116" cy="24" r="26" fill="#fff" opacity=".45" /><circle cx="14" cy="112" r="22" fill="#fff" opacity=".35" />
      <g transform="translate(10 0)">{k.node}</g>
    </svg>
  );
}
