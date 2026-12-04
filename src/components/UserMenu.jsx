"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, LogOut, UserCog } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useT } from "./LangProvider";

export function Avatar({ user, size = 36 }) {
  const initials = (user?.name || "U").split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
  return user?.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={user.image} alt="" width={size} height={size} referrerPolicy="no-referrer" className="rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="grid place-items-center rounded-full bg-brand-600 font-semibold text-white" style={{ width: size, height: size, fontSize: size / 2.6 }}>{initials}</span>
  );
}

export const RoleBadge = ({ role }) => {
  const tr = useT();
  return <span className={`badge ${role === "admin" ? "bg-marker-300 text-ink-950" : "bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100"}`}>{role === "admin" ? tr("Admin") : tr("User")}</span>;
};

export async function signOut(router) {
  await authClient.signOut({ fetchOptions: { onSuccess: () => { toast.success("Signed out"); router.push("/"); router.refresh(); } } });
}

export default function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const router = useRouter();
  const tr = useT();
  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, []);
  const item = "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-ink-800";
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open} aria-label={tr("Account menu")} className="rounded-full ring-2 ring-transparent transition hover:ring-brand-400">
        <Avatar user={user} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="menu" initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-ink-700 dark:bg-ink-900">
            <div className="flex items-center gap-3 border-b border-slate-100 p-3 dark:border-ink-800">
              <Avatar user={user} size={40} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink-900 dark:text-white">{user.name}</p>
                <RoleBadge role={user.role} />
              </div>
            </div>
            <div className="pt-2">
              <Link href="/dashboard" className={item} onClick={() => setOpen(false)}><LayoutDashboard size={16} /> {tr("Dashboard")}</Link>
              <Link href="/dashboard/profile" className={item} onClick={() => setOpen(false)}><UserCog size={16} /> {tr("Update profile")}</Link>
              <button className={`${item} text-red-600`} onClick={() => signOut(router)}><LogOut size={16} /> {tr("Sign out")}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
