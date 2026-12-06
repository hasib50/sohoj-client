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

  // close the menu when the page changes
  useEffect(() => setOpen(false), [path]);

  // close on Escape, and go back to the desktop layout if the window gets wide
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  if (path.startsWith("/dashboard")) return null; // dashboard has its own top bar

  const home = path === "/";
  const overlay = home && !scrolled && !open; // transparent, white text over the hero
  const active = (h) => (h === "/" ? path === "/" : path.startsWith(h));

  const shell = overlay
    ? "border-transparent bg-transparent"
    : "border-slate-200/70 bg-slate-50/80 shadow-sm backdrop-blur-xl dark:border-ink-800 dark:bg-ink-950/80";

  const aaLook = overlay
    ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
    : "border-slate-200 bg-white text-ink-900 hover:border-brand-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white";

  const aaButton = (
    <button type="button" onClick={bigger}
      className={`h-10 whitespace-nowrap rounded-xl border px-3 text-sm font-bold transition ${aaLook}`}
      aria-label={tr("Change text size")} title={tr("Change text size")}>Aa</button>
  );

  return (
    <header className={`${home ? "fixed inset-x-0" : "sticky"} top-0 z-40 border-b transition-colors duration-300 ${shell}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">{tr("Skip to content")}</a>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Logo light={overlay} className="shrink-0 whitespace-nowrap" />

        {/* Desktop links (large screens only) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                overlay
                  ? active(l.href) ? "bg-white/15 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  : active(l.href) ? "bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100" : "hover:bg-slate-200/70 dark:hover:bg-ink-800"
              }`}>{tr(l.label)}</Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* Desktop tools (large screens only). On phones and tablets these live in the menu. */}
          <div className="hidden items-center gap-2 lg:flex">
            {aaButton}
            <LangToggle onDark={overlay} />
            <ThemeToggle onDark={overlay} />
          </div>

          {isPending ? <div className="skeleton h-9 w-24" /> : session ? (
            <UserMenu user={session.user} />
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/sign-in" className={`whitespace-nowrap ${overlay ? "btn text-white hover:bg-white/10" : "btn-ghost"}`}>{tr("Sign in")}</Link>
              <Link href="/sign-up" className={`whitespace-nowrap ${overlay ? "btn-marker" : "btn-primary"}`}>{tr("Sign up")}</Link>
            </div>
          )}

          {/* Hamburger (phones and tablets) */}
          <button type="button"
            className={`grid h-10 w-10 place-items-center rounded-xl border transition lg:hidden ${overlay ? "border-white/20 bg-white/10 text-white" : "border-slate-200 bg-white text-ink-900 dark:border-ink-700 dark:bg-ink-900 dark:text-white"}`}
            onClick={() => setOpen(!open)} aria-label={open ? tr("Close menu") : tr("Open menu")} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-slate-200 bg-slate-50 lg:hidden dark:border-ink-800 dark:bg-ink-950" aria-label="Mobile">
            <div className="wrap flex flex-col gap-1 py-3">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 font-medium ${active(l.href) ? "bg-brand-100 text-brand-800 dark:bg-brand-900/60 dark:text-brand-100" : "hover:bg-slate-200/70 dark:hover:bg-ink-800"}`}>{tr(l.label)}</Link>
              ))}

              {/* tools */}
              <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 dark:border-ink-800">
                {aaButton}
                <LangToggle />
                <ThemeToggle />
              </div>

              {!session && !isPending && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href="/sign-in" onClick={() => setOpen(false)} className="btn-outline whitespace-nowrap">{tr("Sign in")}</Link>
                  <Link href="/sign-up" onClick={() => setOpen(false)} className="btn-primary whitespace-nowrap">{tr("Sign up")}</Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
