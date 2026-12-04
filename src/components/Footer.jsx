"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headphones, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { useT } from "./LangProvider";

const XLogo = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);

export default function Footer() {
  const path = usePathname();
  const tr = useT();
  if (path.startsWith("/dashboard")) return null;
  const col = "text-sm text-slate-400 transition hover:text-white";
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-ink-950 text-slate-300">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-slate-400">{tr("Making text, forms and images easy to read and listen to, in simple Bangla.")}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"><Headphones size={14} className="text-aqua-300" /> {tr("Read it. Understand it. Do it.")}</p>
          <div className="mt-5">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Sohoj on X" className="inline-grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white transition hover:bg-white/10"><XLogo /></a>
          </div>
        </div>
        <div>
          <h2 className="font-sans text-base font-semibold !text-white">{tr("Explore")}</h2>
          <ul className="mt-3 space-y-2">
            {[["/try", "Try it free"], ["/guides", "Guides"], ["/about", "About"], ["/sign-up", "Create account"]].map(([h, l]) => <li key={h}><Link href={h} className={col}>{tr(l)}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-base font-semibold !text-white">{tr("Contact")}</h2>
          <ul className="mt-3 space-y-2">
            <li className={`${col} flex items-center gap-2`}><Mail size={15} /> hello@sohoj.example</li>
            <li className={`${col} flex items-center gap-2`}><MapPin size={15} /> Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">&copy; {new Date().getFullYear()} Sohoj. {tr("Built for the TechArenaX Vibe Coding Challenge.")}</div>
    </footer>
  );
}
