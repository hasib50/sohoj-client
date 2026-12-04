"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import { authClient } from "@/lib/auth-client";
import { useA11y } from "./A11yProvider";
import LangToggle from "./LangToggle";
import { useT } from "./LangProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/try", label: "Try it" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const { a11y, setA11y } = useA11y();
  const tr = useT();
  const bigger = () => setA11y({ textSize: a11y.textSize >= 130 ? 100 : a11y.textSize + 15 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (path.startsWith("/dashboard")) return null; // dashboard has its own top bar

  const home = path === "/";
  const overlay = home && !scrolled && !open; // transparent, white text over the hero
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));

  const shell = overlay
    ? "border-transparent bg-transparent"
    : "border-slate-200/70 bg-slate-50/80 shadow-sm backdrop-blur-xl dark:border-ink-800 dark:bg-ink-950/80";

  return (
    <header className={`${home ? "fixed inset-x-0" : "sticky"} top-0 z-40 border-b transition-colors duration-300 ${shell}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">{tr("Skip to content")}</a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo light={overlay} />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                overlay
                  ? active(l.href) ? "bg-white/15 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  : active(l.href) ? "bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100" : "hover:bg-slate-200/70 dark:hover:bg-ink-800"
              }`}>{tr(l.label)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={bigger}
            className={`hidden h-10 rounded-xl border px-3 text-sm font-bold transition sm:block ${overlay ? "border-white/20 bg-white/10 text-white hover:bg-white/20" : "border-slate-200 bg-white text-ink-900 hover:border-brand-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white"}`}
            aria-label={tr("Change text size")} title={tr("Change text size")}>Aa</button>
          <LangToggle onDark={overlay} />
          <ThemeToggle onDark={overlay} />
          {isPending ? <div className="skeleton h-9 w-24" /> : session ? (
            <UserMenu user={session.user} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/sign-in" className={overlay ? "btn text-white hover:bg-white/10" : "btn-ghost"}>{tr("Sign in")}</Link>
              <Link href="/sign-up" className={overlay ? "btn-marker" : "btn-primary"}>{tr("Sign up")}</Link>
            </div>
          )}
          <button className={`grid h-10 w-10 place-items-center rounded-xl md:hidden ${overlay ? "text-white" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? tr("Close menu") : tr("Open menu")} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-slate-50 md:hidden dark:border-ink-800 dark:bg-ink-950" aria-label="Mobile">
            <div className="wrap flex flex-col gap-1 py-3">
              {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-medium hover:bg-slate-200/70 dark:hover:bg-ink-800">{tr(l.label)}</Link>)}
              {!session && !isPending && (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Link href="/sign-in" onClick={() => setOpen(false)} className="btn-outline">{tr("Sign in")}</Link>
                  <Link href="/sign-up" onClick={() => setOpen(false)} className="btn-primary">{tr("Sign up")}</Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
