"use client";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import Pagination from "@/components/Pagination";
import { Avatar } from "@/components/UserMenu";
import { authClient } from "@/lib/auth-client";
import { api, fmtDate, useFetch } from "@/lib/api";

export default function AdminUsers() {
  const { data: session } = authClient.useSession();
  const [q, setQ] = useState(""); const [search, setSearch] = useState(""); const [page, setPage] = useState(1);
  useEffect(() => { const t = setTimeout(() => { setSearch(q); setPage(1); }, 350); return () => clearTimeout(t); }, [q]);
  const qs = new URLSearchParams({ page, limit: 10, ...(search && { search }) });
  const { data, loading, error, reload } = useFetch(`/api/admin/users?${qs}`);

  async function setRole(id, role) {
    try { await api(`/api/admin/users/${id}/role`, { method: "PATCH", body: { role } }); toast.success("Role updated"); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <div>
      <h1 className="text-3xl">Users</h1>
      <div className="relative mt-5 sm:w-80"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input pl-10" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search users" /></div>
      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500 dark:border-ink-700"><tr><th className="p-4 font-semibold">User</th><th className="p-4 font-semibold">Joined</th><th className="p-4 font-semibold">Role</th></tr></thead>
          <tbody className="divide-y divide-slate-100 dark:divide-ink-800">
            {loading ? <tr><td colSpan={3} className="p-6"><div className="skeleton h-8" /></td></tr> : error ? <tr><td colSpan={3} className="p-6 text-red-600">{error}</td></tr> : data.items.map((u) => (
              <tr key={u._id}>
                <td className="p-4"><div className="flex items-center gap-3"><Avatar user={u} size={36} /><div className="min-w-0"><p className="truncate font-semibold text-ink-900 dark:text-white">{u.name}</p><p className="truncate text-slate-500">{u.email}</p></div></div></td>
                <td className="p-4 text-slate-500">{fmtDate(u.createdAt)}</td>
                <td className="p-4">
                  <select className="input w-32 py-1.5" value={u.role || "user"} disabled={u._id === session?.user?.id} onChange={(e) => setRole(u._id, e.target.value)} aria-label={`Role for ${u.name}`}>
                    <option value="user">User</option><option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </div>
  );
}
