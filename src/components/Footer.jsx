"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headphones, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { useT } from "./LangProvider";

// Brand icons as inline SVG, so they do not depend on the lucide-react version.
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
);
const XLogo = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
);

// Put your real profile or page links here. An icon only shows when its link is filled in.
const SOCIALS = [
  { label: "Facebook", href: "", Icon: FacebookIcon },   // e.g. https://www.facebook.com/your.page
  { label: "X (Twitter)", href: "", Icon: XLogo },       // e.g. https://x.com/your_handle
  { label: "LinkedIn", href: "", Icon: LinkedInIcon },   // e.g. https://www.linkedin.com/in/your-name
];

export default function Footer() {
  const path = usePathname();
  const tr = useT();
  if (path.startsWith("/dashboard")) return null;
  const col = "text-sm text-slate-400 transition hover:text-white";
  const socials = SOCIALS.filter((s) => s.href);
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-ink-950 text-slate-300">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-slate-400">{tr("Making text, forms and images easy to read and listen to, in simple Bangla.")}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"><Headphones size={14} className="text-aqua-300" /> {tr("Read it. Understand it. Do it.")}</p>
          {socials.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={`Sohoj on ${label}`} title={label}
                  className="inline-grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                  <Icon />
                </a>
              ))}
            </div>
          )}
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