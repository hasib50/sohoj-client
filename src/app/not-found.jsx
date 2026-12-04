import Link from "next/link";
import { NotFoundArt } from "@/components/MiniArt";
export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <NotFoundArt className="mx-auto h-44 w-64" />
        <p className="mt-2 font-display text-6xl font-bold text-brand-600">404</p>
        <h1 className="mt-4 text-3xl">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600 dark:text-slate-400">The link may be broken or the page was moved. Go back to the home page and try again.</p>
        <Link href="/" className="btn-primary mt-8">Back to Home</Link>
      </div>
    </div>
  );
}
