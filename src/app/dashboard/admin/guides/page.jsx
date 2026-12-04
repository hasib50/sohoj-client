"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { api, useFetch } from "@/lib/api";

const CATS = ["Reading", "Money & Bills", "Safety", "Forms & Documents", "Health"];
const EMPTY = { title: "", titleEn: "", category: "Reading", summary: "", steps: "" };

export default function AdminGuides() {
  const { data, loading, reload } = useFetch("/api/guides?limit=50", { auth: false });
  const [form, setForm] = useState(null); // null = closed
  const [editId, setEditId] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const open = (g) => {
    setEditId(g?._id || null);
    setForm(g ? { title: g.title, titleEn: g.titleEn || "", category: g.category, summary: g.summary, steps: g.steps.join("\n") } : EMPTY);
  };
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    const body = { ...form, steps: form.steps.split("\n").map((s) => s.trim()).filter(Boolean) };
    try {
      await api(editId ? `/api/guides/${editId}` : "/api/guides", { method: editId ? "PUT" : "POST", body });
      toast.success(editId ? "Guide updated" : "Guide created");
      setForm(null); reload();
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  async function remove(g) {
    if (!window.confirm(`Delete "${g.title}"?`)) return;
    try { await api(`/api/guides/${g._id}`, { method: "DELETE" }); toast.success("Guide deleted"); reload(); }
    catch (e) { toast.error(e.message); }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">Guides</h1>
        <button className="btn-primary" onClick={() => open(null)}><Plus size={16} /> New guide</button>
      </div>

      {form && (
        <form onSubmit={save} className="card mt-6 space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between"><h2 className="text-xl">{editId ? "Edit guide" : "New guide"}</h2><button type="button" onClick={() => setForm(null)} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-ink-800" aria-label="Close form"><X size={18} /></button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="g-title">Title (Bangla)</label><input id="g-title" className="input" value={form.title} onChange={set("title")} required /></div>
            <div><label className="label" htmlFor="g-en">Title (English, optional)</label><input id="g-en" className="input" value={form.titleEn} onChange={set("titleEn")} /></div>
          </div>
          <div><label className="label" htmlFor="g-cat">Category</label><select id="g-cat" className="input sm:w-64" value={form.category} onChange={set("category")}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label" htmlFor="g-sum">Short summary</label><input id="g-sum" className="input" value={form.summary} onChange={set("summary")} required maxLength={300} /></div>
          <div><label className="label" htmlFor="g-steps">Steps (one per line, at least 2)</label><textarea id="g-steps" rows={6} className="input" value={form.steps} onChange={set("steps")} required /></div>
          <div className="flex gap-3"><button className="btn-primary" disabled={busy}>{busy ? "Saving..." : "Save guide"}</button><button type="button" className="btn-ghost" onClick={() => setForm(null)}>Cancel</button></div>
        </form>
      )}

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500 dark:border-ink-700"><tr><th className="p-4 font-semibold">Guide</th><th className="p-4 font-semibold">Category</th><th className="p-4 font-semibold">Steps</th><th className="p-4" /></tr></thead>
          <tbody className="divide-y divide-slate-100 dark:divide-ink-800">
            {loading ? <tr><td colSpan={4} className="p-6"><div className="skeleton h-8" /></td></tr> : data?.items?.map((g) => (
              <tr key={g._id}>
                <td className="p-4 font-medium text-ink-900 dark:text-white">{g.title}</td>
                <td className="p-4 text-slate-500">{g.category}</td>
                <td className="p-4 text-slate-500">{g.steps.length}</td>
                <td className="p-4"><div className="flex justify-end gap-1">
                  <button className="btn-ghost px-3" onClick={() => open(g)} aria-label={`Edit ${g.title}`}><Pencil size={16} /></button>
                  <button className="btn-ghost px-3 text-red-600" onClick={() => remove(g)} aria-label={`Delete ${g.title}`}><Trash2 size={16} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
