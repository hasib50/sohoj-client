"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ResultView from "@/components/ResultView";
import { PageLoader } from "@/components/Skeleton";
import { api, useFetch } from "@/lib/api";
import { useT } from "@/components/LangProvider";

export default function Detail() {
  const { id } = useParams();
  const router = useRouter();
  const tr = useT();
  const { data, loading, error } = useFetch(`/api/documents/${id}`);
  async function remove() {
    if (!window.confirm(tr("Delete this item? This cannot be undone."))) return;
    try { await api(`/api/documents/${id}`, { method: "DELETE" }); toast.success(tr("Deleted")); router.push("/dashboard/library"); }
    catch (e) { toast.error(e.message); }
  }
  if (loading) return <PageLoader />;
  if (error) return <div className="py-16 text-center"><h1 className="text-2xl">{tr("Item not found")}</h1><Link href="/dashboard/library" className="btn-primary mt-5">{tr("Back to library")}</Link></div>;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between">
        <Link href="/dashboard/library" className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 dark:text-brand-300"><ArrowLeft size={16} /> {tr("Library")}</Link>
        <button onClick={remove} className="btn-ghost text-red-600"><Trash2 size={16} /> {tr("Delete")}</button>
      </div>
      <ResultView doc={data} />
    </div>
  );
}
