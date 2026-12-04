import { ClipboardList, FileText, Landmark, Mail, Pill, Receipt, ScrollText, Smartphone } from "lucide-react";

const ITEMS = [
  [Receipt, "বিদ্যুৎ বিল"], [Landmark, "ব্যাংকের নোটিস"], [FileText, "সরকারি ফর্ম"], [Pill, "ওষুধের লেবেল"],
  [Mail, "চিঠি ও আবেদন"], [ScrollText, "চুক্তিপত্র"], [Smartphone, "মোবাইল স্ক্রিনশট"], [ClipboardList, "রসিদ ও টিকিট"],
];

export default function UseCaseMarquee() {
  const row = (suffix) => ITEMS.map(([Icon, label]) => (
    <li key={label + suffix} className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-ink-900 shadow-soft dark:border-ink-700 dark:bg-ink-900 dark:text-white">
      <Icon size={18} className="text-brand-600 dark:text-brand-300" /><span className="font-medium">{label}</span>
    </li>
  ));
  return (
    <section aria-label="What you can simplify" className="mx-auto mt-4 max-w-6xl">
      <p className="mb-5 text-center text-sm font-semibold text-slate-500">যা কিছু সহজ করা যায়</p>
      <div className="mask-fade-x overflow-hidden">
        <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {row("a")}
          {row("b")}
        </ul>
      </div>
    </section>
  );
}
