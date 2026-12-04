"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function AdminLayout({ children }) {
  const { data: session } = authClient.useSession();
  if (session?.user?.role !== "admin") {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl">Admins only</h1>
        <p className="mt-2 text-slate-600">You do not have permission to open this page.</p>
        <Link href="/dashboard" className="btn-primary mt-6">Back to dashboard</Link>
      </div>
    );
  }
  return children;
}
