"use client";
import Link from "next/link";
export default function Error({ error, reset }) {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <h1 className="text-3xl">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">{error?.message || "An unexpected error happened."} Please try again.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="btn-outline">Try again</button>
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
