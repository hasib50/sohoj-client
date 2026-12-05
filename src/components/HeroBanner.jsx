"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";
import { useT } from "./LangProvider";
import { CalendarClock, CheckCircle2, ChevronDown, Eye, Headphones, Languages, Sparkles, Type, Volume2 } from "lucide-react";

const HARD = ["উক্ত", "আবেদনপত্রের", "সহিত", "যথাযথভাবে", "সত্যায়িত", "দলিলাদি", "সংযুক্ত", "করিয়া", "নির্ধারিত", "তারিখের", "মধ্যে", "দাখিল", "করিতে", "হইবে।"];
const HARD_WORDS = new Set(["সত্যায়িত", "দলিলাদি", "সংযুক্ত", "দাখিল", "যথাযথভাবে"]);
const SIMPLE = "ফর্মের সাথে সব দরকারি কাগজ জুড়ে দিন। শেষ তারিখের আগে জমা দিন।".split(" ");
const BARS = [0.5, 0.9, 0.6, 1, 0.45, 0.8, 0.55, 0.95, 0.4, 0.75, 0.6, 0.9, 0.5, 0.7];

function Float({ children, className = "", delay = 0, dist = 10, dur = 6 }) {
  return (
    <motion.div className={className} animate={{ y: [0, -dist, 0] }} transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

function HeroVisual() {
  const reduce = useSafeReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => { if (reduce) setActive(3); }, [reduce]);

  // a yellow marker walks through the words, like read-aloud highlighting
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % (SIMPLE.length + 3)), 520);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="relative mx-auto h-[31rem] w-full max-w-[34rem] sm:h-[35rem]" aria-label="A hard notice turning into simple Bangla that is read aloud" role="img">
      {/* glow and rings */}
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-500/45 via-aqua-400/20 to-transparent blur-2xl" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />

      {/* hard paper notice */}
      <Float className="absolute left-0 top-4 w-[82%] sm:top-6" dist={8} dur={7}>
        <div className="-rotate-[5deg] rounded-2xl bg-white p-5 text-ink-900 shadow-lift">
          <div className="flex items-center justify-between">
            <span className="rounded-md border-2 border-red-500/70 px-2 py-0.5 text-[11px] font-bold tracking-wider text-red-600">বিজ্ঞপ্তি</span>
            <div className="flex gap-1.5" aria-hidden><span className="h-1.5 w-8 rounded bg-slate-200" /><span className="h-1.5 w-4 rounded bg-slate-200" /></div>
          </div>
          <p className="mt-3 font-display text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8">
            {HARD.map((w, i) => (
              <span key={i} className={HARD_WORDS.has(w) ? "mr-1 underline decoration-red-400 decoration-wavy underline-offset-4" : "mr-1"}>{w}</span>
            ))}
          </p>
          <div className="mt-3 space-y-1.5" aria-hidden><span className="block h-1.5 w-full rounded bg-slate-100" /><span className="block h-1.5 w-2/3 rounded bg-slate-100" /></div>
        </div>
      </Float>

      {/* curved arrow */}
      <svg aria-hidden viewBox="0 0 120 120" className="absolute left-[44%] top-[34%] z-10 h-24 w-24 text-marker-400 sm:h-28 sm:w-28">
        <path d="M14 14 C 90 10, 104 60, 70 104" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 7" className="animate-dash" />
        <path d="M58 94 L70 106 L84 92" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* simple, read-aloud card */}
      <Float className="absolute bottom-2 right-0 z-20 w-[88%]" delay={0.6} dist={10} dur={6.4}>
        <div className="rotate-[2deg] rounded-3xl border border-white/20 bg-ink-900/80 p-5 shadow-glow backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-marker-400 text-ink-950">
                <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-marker-400" />
                <Volume2 size={20} className="relative" />
              </span>
              <div><p className="text-sm font-semibold text-white">সহজ বাংলা</p><p className="text-xs text-slate-400">পড়ে শোনানো হচ্ছে...</p></div>
            </div>
            <div className="flex h-9 items-center gap-[3px]" aria-hidden>
              {BARS.map((b, i) => (
                <span key={i} className="block w-[3px] origin-center animate-bar rounded-full bg-aqua-300" style={{ height: `${b * 100}%`, animationDelay: `${i * 0.09}s` }} />
              ))}
            </div>
          </div>
          <p className="mt-4 font-display text-xl font-semibold leading-9 text-white sm:text-2xl sm:leading-10">
            {SIMPLE.map((w, i) => (
              <span key={i} className={`mr-1.5 inline-block rounded-md px-1 transition-colors duration-200 ${i === active ? "bg-marker-400 text-ink-950" : ""}`}>{w}</span>
            ))}
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
            <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-aqua-300 transition-all duration-500" style={{ width: `${Math.min(100, ((active + 1) / (SIMPLE.length + 1)) * 100)}%` }} />
          </div>
        </div>
      </Float>

      {/* floating chips */}
      <Float className="absolute right-0 top-0 z-30" delay={0.3} dist={8} dur={5.5}>
        <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-white shadow-lift">
          <CheckCircle2 size={20} className="text-aqua-300" /><span className="text-sm font-semibold">কাগজ জোগাড় করুন</span>
        </div>
      </Float>
      <Float className="absolute left-1 top-[46%] z-30 hidden sm:block" delay={1.1} dist={9} dur={6.8}>
        <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-white shadow-lift">
          <CalendarClock size={20} className="text-marker-300" /><span className="text-sm font-semibold">শেষ তারিখ মনে রাখুন</span>
        </div>
      </Float>
      <Float className="absolute right-3 top-[40%] z-30" delay={0.9} dist={7} dur={5}>
        <span className="glass grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lift"><Type size={20} /></span>
      </Float>
      <Float className="absolute -left-1 bottom-24 z-30 hidden sm:block" delay={1.5} dist={8} dur={6}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-white shadow-glow"><Headphones size={22} /></span>
      </Float>
    </div>
  );
}

export default function HeroBanner() {
  const tr = useT();
  return (
    <section className="hero-bg relative isolate flex min-h-[100svh] items-center overflow-hidden pb-28 pt-28 text-white" aria-label="Sohoj introduction">
      <div aria-hidden className="dotgrid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -left-24 top-24 -z-10 h-72 w-72 animate-drift rounded-full bg-aqua-500/20 blur-3xl" />
      <div aria-hidden className="absolute -right-20 bottom-24 -z-10 h-80 w-80 animate-drift rounded-full bg-brand-500/25 blur-3xl [animation-delay:-6s]" />

      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-aqua-400" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-aqua-400" /></span>
            সহজ বাংলায় পড়ুন, শুনুন, বুঝুন
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 text-5xl font-extrabold leading-[1.18] text-white sm:text-6xl lg:text-7xl">
            কঠিন লেখা,<br /><span className="gradient-text">এখন সহজ।</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18 }} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            {tr("Sohoj turns confusing text, forms and images into simple Bangla that you can read, listen to, and act on.")}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/try" className="btn-marker px-7 py-3.5 text-base"><Sparkles size={18} /> {tr("Try it free")}</Link>
            <Link href="/sign-up" className="btn-glass px-7 py-3.5 text-base">{tr("Create an account")}</Link>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2"><Headphones size={18} className="text-aqua-300" /> {tr("Read aloud with word highlight")}</li>
            <li className="flex items-center gap-2"><Languages size={18} className="text-aqua-300" /> {tr("Bangla and English")}</li>
            <li className="flex items-center gap-2"><Eye size={18} className="text-aqua-300" /> {tr("Comfortable reading settings")}</li>
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <HeroVisual />
        </motion.div>
      </div>

      <a href="#tools" aria-label={tr("Scroll to the tools")} className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 animate-bounce-soft rounded-full border border-white/20 p-2 text-white/70 transition hover:text-white sm:block"><ChevronDown size={22} /></a>

      <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full fill-slate-50 dark:fill-ink-950">
        <path d="M0,42 C240,92 480,0 720,32 C960,64 1200,92 1440,36 L1440,90 L0,90 Z" />
      </svg>
    </section>
  );
}