"use client";
import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Avatar, RoleBadge } from "@/components/UserMenu";
import { PageLoader } from "@/components/Skeleton";
import { authClient } from "@/lib/auth-client";
import { api, useFetch } from "@/lib/api";
import { useT } from "@/components/LangProvider";

export default function Profile() {
  const { refetch } = authClient.useSession();
  const tr = useT();
  const { data: me, loading } = useFetch("/api/users/me");
  const [f, setF] = useState({ name: "", phone: "", bio: "", image: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (me) setF({ name: me.name || "", phone: me.phone || "", bio: me.bio || "", image: me.image || "" }); }, [me]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function save(e) {
    e.preventDefault();
    if (f.name.trim().length < 2) return toast.error(tr("Name must be at least 2 characters."));
    setBusy(true);
    try { await api("/api/users/me", { method: "PATCH", body: f }); await refetch?.(); toast.success(tr("Profile updated")); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  if (loading) return <PageLoader />;
  if (!me) return <p className="text-red-600">{tr("Could not load your profile. Please refresh the page.")}</p>;
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl">{tr("Update profile")}</h1>
      <div className="card mt-6 p-5 sm:p-7">
        <div className="mb-6 flex items-center gap-4">
          <Avatar user={{ name: f.name, image: f.image }} size={64} />
          <div><p className="font-semibold text-ink-900 dark:text-white">{me.email}</p><RoleBadge role={me.role} /></div>
        </div>
        <form onSubmit={save} className="space-y-4">
          <div><label className="label" htmlFor="name">{tr("Full name")}</label><input id="name" className="input" value={f.name} onChange={set("name")} /></div>
          <div><label className="label" htmlFor="phone">{tr("Phone")}</label><input id="phone" className="input" value={f.phone} onChange={set("phone")} inputMode="tel" placeholder="01XXXXXXXXX" /></div>
          <div><label className="label" htmlFor="image">{tr("Profile photo link")}</label><input id="image" className="input" value={f.image} onChange={set("image")} placeholder="https://..." /></div>
          <div><label className="label" htmlFor="bio">{tr("About you")}</label><textarea id="bio" rows={4} maxLength={300} className="input" value={f.bio} onChange={set("bio")} /></div>
          <button className="btn-primary" disabled={busy}><Save size={16} /> {busy ? tr("Saving...") : tr("Save changes")}</button>
        </form>
      </div>
    </div>
  );
}
