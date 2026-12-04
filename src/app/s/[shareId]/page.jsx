"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import ResultView from "@/components/ResultView";
import { useFetch } from "@/lib/api";
import { PageLoader } from "@/components/Skeleton";

export default function SharedPage() {
  const { shareId } = useParams();
  const { data, loading, error } = useFetch(`/api/shared/${shareId}`, { auth: false });
  if (loading) return <PageLoader label="Opening shared page" />;
  if (error) return (
    <div className="wrap grid min-h-[50vh] place-items-center text-center">
      <div><h1 className="text-3xl">This page is not available</h1><p className="mt-2 text-slate-600">The owner may have stopped sharing it.</p><Link href="/" className="btn-primary mt-6">Back to Home</Link></div>
    </div>
  );
  return (
    <div className="wrap max-w-3xl py-12">
      <p className="mb-4 text-sm text-slate-500">Shared with Sohoj</p>
      <ResultView doc={data} readOnly />
      <div className="mt-6 text-center"><Link href="/try" className="btn-outline">Try Sohoj yourself</Link></div>
    </div>
  );
}
