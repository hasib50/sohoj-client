"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

const SAMPLES = [
  { hard: "উক্ত আবেদনপত্রের সহিত যথাযথভাবে সত্যায়িত দলিলাদি সংযুক্ত করিয়া নির্ধারিত তারিখের মধ্যে দাখিল করিতে হইবে।", simple: "ফর্মের সাথে সব দরকারি কাগজ জুড়ে দিন। শেষ তারিখের আগে জমা দিন।", label: "Form" },
  { hard: "বকেয়া পরিশোধে ব্যর্থ হইলে সংযোগ বিচ্ছিন্ন করা হইবে।", simple: "বাকি টাকা না দিলে সংযোগ কেটে দেওয়া হবে।", label: "Bill" },
  { hard: "The applicant must remit the outstanding balance prior to the stipulated due date to avoid penalties.", simple: "Pay the money you owe before the last date. If you pay late, you may have to pay extra.", label: "English" },
];

const sweep = { backgroundImage: "linear-gradient(#FFE680, #FFE680)", backgroundRepeat: "no-repeat", backgroundPosition: "0 90%" };

export default function HeroDemo() {
  const reduce = useSafeReducedMotion();
  const [i, setI] = useState(0);
  const [simple, setSimple] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => {
      if (!simple) setSimple(true);
      else { setSimple(false); setI((x) => (x + 1) % SAMPLES.length); }
    }, simple ? 4600 : 2800);
    return () => clearTimeout(t);
  }, [simple, i, reduce]);

  const s = SAMPLES[i];
  const words = s.simple.split(" ");

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-lift ring-1 ring-black/5 dark:border-ink-700 dark:bg-ink-900" aria-label="Live example of Sohoj simplifying a sentence">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3 dark:border-ink-800 dark:bg-ink-800/40">
        <div className="flex gap-1.5" aria-hidden="true"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-marker-400" /><span className="h-3 w-3 rounded-full bg-aqua-400" /></div>
        <div className="flex gap-1" role="group" aria-label="Choose an example">
          {SAMPLES.map((x, k) => (
            <button key={x.label} onClick={() => { setI(k); setSimple(reduce ? true : false); }} aria-pressed={k === i}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${k === i ? "bg-brand-600 text-white shadow-glow" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-ink-800"}`}>{x.label}</button>
          ))}
        </div>
      </div>

      <div className="min-h-[19rem] p-6 sm:p-8">
        {reduce ? (
          <div className="space-y-6">
            <div><p className="text-sm font-semibold text-slate-500">Before</p><p className="mt-2 font-display text-lg text-slate-500">{s.hard}</p></div>
            <div><p className="text-sm font-semibold text-brand-700 dark:text-brand-300">After</p><p className="mt-2 font-display text-2xl font-semibold text-ink-900 dark:text-white"><span className="mark">{s.simple}</span></p></div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {!simple ? (
              <motion.div key={`h${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.4 }}>
                <p className="text-sm font-semibold text-slate-500">Before</p>
                <p className="mt-3 font-display text-xl leading-relaxed text-slate-500 dark:text-slate-400">{s.hard}</p>
              </motion.div>
            ) : (
              <motion.div key={`s${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">After, in simple words</p>
                <p className="mt-3 font-display text-2xl font-semibold leading-relaxed text-ink-900 dark:text-white sm:text-3xl">
                  {words.map((w, k) => (
                    <motion.span key={k} className="mr-2 inline-block rounded-sm px-1 text-ink-950" style={sweep}
                      initial={{ opacity: 0, y: 8, backgroundSize: "0% 100%" }} animate={{ opacity: 1, y: 0, backgroundSize: "100% 100%" }}
                      transition={{ delay: k * 0.18, duration: 0.45, backgroundSize: { delay: k * 0.18 + 0.2, duration: 0.5 } }}>{w}</motion.span>
                  ))}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}