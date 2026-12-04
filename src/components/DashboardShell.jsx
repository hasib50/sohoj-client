"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Eye, FileText, LayoutDashboard, Library, Menu, MessageSquare, PanelLeftClose, PanelLeftOpen, ScanText, ShieldCheck, SlidersHorizontal, UserCog, Users, X, LogOut } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { Avatar, RoleBadge, signOut } from "./UserMenu";
import { PageLoader } from "./Skeleton";
import { useA11y } from "./A11yProvider";
import LangToggle from "./LangToggle";
import { useT } from "./LangProvider";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/simplify", label: "Simplify text", icon: ScanText },
  { href: "/dashboard/explain", label: "Explain a notice", icon: FileText },
  { href: "/dashboard/describe", label: "Describe image", icon: Eye },
  { href: "/dashboard/library", label: "My library", icon: Library },
  { href: "/dashboard/settings", label: "Reading settings", icon: SlidersHorizontal },
  { href: "/dashboard/profile", label: "Profile", icon: UserCog },
];
const ADMIN = [
  { href: "/dashboard/admin", label: "Admin overview", icon: ShieldCheck, exact: true },
  { href: "/dashboard/admin/users", label: "Users", icon: Users },
  { href: "/dashboard/admin/guides", label: "Guides", icon: BookOpen },
  { href: "/dashboard/admin/feedback", label: "Feedback", icon: MessageSquare },
];

export default function DashboardShell({ children }) {
  const { data: session, isPending } = authClient.useSession();
  const { setA11y } = useA11y();
  const router = useRouter();
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const tr = useT();

  useEffect(() => {
    if (!isPending && !session) router.replace(`/sign-in?next=${encodeURIComponent(path)}`);
  }, [isPending, session, path, router]);

  // load saved reading settings from the account
  useEffect(() => {
    if (!session) return;
    api("/api/users/me").then((me) => me.a11y && setA11y(me.a11y)).catch(() => {});
  }, [session?.user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setDrawer(false), [path]);

  if (isPending || !session) return <PageLoader label={tr("Opening your dashboard")} />;
  const user = session.user;

  const item = (n, mini) => {
    const on = n.exact ? path === n.href : path.startsWith(n.href);
    return (
      <Link key={n.href} href={n.href} title={mini ? tr(n.label) : undefined} aria-current={on ? "page" : undefined}
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${on ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-ink-800"} ${mini ? "justify-center" : ""}`}>
        <n.icon size={19} className="shrink-0" />{!mini && <span className="truncate">{tr(n.label)}</span>}
      </Link>
    );
  };

  const sidebar = (mini) => (
    <div className="flex h-full flex-col">
      <div className={`flex h-16 items-center border-b border-slate-200 dark:border-ink-800 ${mini ? "justify-center" : "px-4"}`}>
        {mini ? <Logo className="[&_span]:hidden" /> : <Logo />}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label={tr("Dashboard")}>
        {NAV.map((n) => item(n, mini))}
        {user.role === "admin" && (<>
          <div className={`pb-1 pt-5 text-xs font-semibold text-slate-400 ${mini ? "text-center" : "px-3"}`}>{mini ? "Admin" : "Administration"}</div>
          {ADMIN.map((n) => item(n, mini))}
        </>)}
      </nav>
      <div className="border-t border-slate-200 p-3 dark:border-ink-800">
        <button onClick={() => signOut(router)} title={tr("Sign out")} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 ${mini ? "justify-center" : ""}`}><LogOut size={19} />{!mini && tr("Sign out")}</button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-slate-50 to-slate-100/60 dark:from-ink-950 dark:to-ink-950">
      <motion.aside animate={{ width: collapsed ? 76 : 264 }} transition={{ duration: 0.25, ease: "easeInOut" }}
        className="sticky top-0 hidden h-screen shrink-0 border-r border-slate-200 bg-white shadow-soft lg:block dark:border-ink-800 dark:bg-ink-900 dark:shadow-none">
        {sidebar(collapsed)}
      </motion.aside>

      <AnimatePresence>
        {drawer && (<>
          <motion.div className="fixed inset-0 z-40 bg-black/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
          <motion.aside className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl lg:hidden dark:bg-ink-900" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.22 }}>
            <button onClick={() => setDrawer(false)} className="absolute right-3 top-4 rounded-lg p-2" aria-label={tr("Close menu")}><X size={20} /></button>
            {sidebar(false)}
          </motion.aside>
        </>)}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-slate-50/85 px-4 backdrop-blur-lg sm:px-6 dark:border-ink-800 dark:bg-ink-950/85">
          <button className="grid h-10 w-10 place-items-center rounded-lg hover:bg-slate-200/70 lg:hidden dark:hover:bg-ink-800" onClick={() => setDrawer(true)} aria-label={tr("Open menu")}><Menu size={22} /></button>
          <button className="hidden h-10 w-10 place-items-center rounded-lg hover:bg-slate-200/70 lg:grid dark:hover:bg-ink-800" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? tr("Expand sidebar") : tr("Collapse sidebar")}>{collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}</button>
          <div className="ml-auto flex items-center gap-3">
            <LangToggle />
            <ThemeToggle />
            <Link href="/dashboard/profile" className="flex items-center gap-3 rounded-lg py-1 pl-1 pr-2 hover:bg-slate-200/70 dark:hover:bg-ink-800" aria-label={tr("Your profile")}>
              <Avatar user={user} size={36} />
              <span className="hidden text-left sm:block"><span className="block max-w-[10rem] truncate text-sm font-semibold text-ink-900 dark:text-white">{user.name}</span><RoleBadge role={user.role} /></span>
            </Link>
          </div>
        </header>
        <main id="main" className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
