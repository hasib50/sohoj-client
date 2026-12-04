"use client";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckSquare, ClipboardPaste, Eye, FileText, Headphones, HeartHandshake, Library, Link2, Moon, ScanText, SlidersHorizontal, Sparkles, Timer, Users } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import HeroDemo from "@/components/HeroDemo";
import ComfortDemo from "@/components/ComfortDemo";
import UseCaseMarquee from "@/components/UseCaseMarquee";
import Reveal from "@/components/Reveal";
import PeopleArt from "@/components/PeopleArt";
import { useT } from "@/components/LangProvider";

const TOOLS = [
  {
    icon: ScanText, title: "Simplify text", href: "/try", cta: "Try it free", grad: "from-brand-500 to-brand-700 shadow-glow",
    text: "Paste a hard paragraph and get simple Bangla, a three line summary, and a list of hard words with their meaning.",
    before: "বকেয়া পরিশোধে ব্যর্থ হইলে সংযোগ বিচ্ছিন্ন করা হইবে।", after: "বাকি টাকা না দিলে সংযোগ কেটে দেওয়া হবে।",
  },
  {
    icon: FileText, title: "Explain a form or notice", href: "/dashboard/explain", cta: "Open the tool", grad: "from-aqua-400 to-aqua-600 shadow-[0_12px_30px_-12px_rgba(20,184,166,.7)]",
    text: "Understand what a notice asks. Sohoj lists the papers you need, the dates to remember, and the steps to follow.",
    list: ["দরকারি কাগজ জোগাড় করুন", "ফর্ম পূরণ করুন", "শেষ তারিখের আগে জমা দিন"],
  },
  {
    icon: Eye, title: "Describe an image", href: "/dashboard/describe", cta: "Open the tool", grad: "from-marker-300 to-marker-500 !text-ink-950 shadow-marker",
    text: "Upload a photo or screenshot. Sohoj tells you what is in it and reads any visible text, so nobody has to guess.",
    after: "ছবিতে কী আছে তা সহজ বাংলায় বলে দেওয়া হয়, আর পড়েও শোনানো যায়।",
  },
];

const STEPS = [
  { icon: ClipboardPaste, t: "Add your text or image", d: "Paste it, or upload a photo." },
  { icon: Sparkles, t: "Sohoj makes it simple", d: "AI rewrites it in everyday Bangla and builds a checklist." },
  { icon: Headphones, t: "Read, listen, keep", d: "Hear it aloud, tick off steps, save it, or share a link." },
];

const WHO = [
  { kind: "lowvision", icon: Eye, t: "People who find reading hard", d: "Dyslexia, low vision or low literacy should not stop anyone from understanding a bill.", c: "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200" },
  { kind: "elder", icon: Users, t: "Elderly people and new internet users", d: "Official language is the biggest wall. Sohoj takes it down.", c: "bg-aqua-200/70 text-aqua-700 dark:bg-aqua-700/30 dark:text-aqua-200" },
  { kind: "helper", icon: HeartHandshake, t: "Family and volunteers who help", d: "Explain a notice once, then share a clear page with a link.", c: "bg-marker-200 text-ink-950 dark:bg-marker-400/20 dark:text-marker-300" },
  { kind: "student", icon: Timer, t: "Anyone in a hurry", d: "Get the short version first, then read the details if you want.", c: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300" },
];

const FEATURES = [
  [Headphones, "Read aloud", "Listen in Bangla. The word being spoken is highlighted."],
  [SlidersHorizontal, "Reading settings", "Text size, spacing and high contrast, saved to your account."],
  [Library, "Personal library", "Every result is saved. Search, filter and find it again."],
  [Link2, "Share by link", "Send a clear, read-only page to a parent or neighbour."],
  [BookOpen, "Step by step guides", "Short guides for bills, forms and staying safe online."],
  [Moon, "Light and dark", "Comfortable in a bright room and at night."],
];

export default function Home() {
  const tr = useT();
  return (
    <>
      <HeroBanner />

      <div className="py-14"><UseCaseMarquee /></div>

      <section id="tools" className="wrap scroll-mt-24 py-12">
        <Reveal>
          <h2 className="section-title max-w-2xl">{tr("Three tools for the things that are")} <span className="gradient-text-brand">{tr("hardest to read")}</span></h2>
          <p className="section-sub">{tr("Three tools, one goal: make hard things simple.")}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <article className="card card-hover relative flex h-full flex-col overflow-hidden p-7">
                <div aria-hidden className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-brand-500/10 to-aqua-400/10" />
                <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white ${t.grad}`}><t.icon size={26} /></span>
                <h3 className="mt-5 text-2xl">{tr(t.title)}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{tr(t.text)}</p>
                <div className="mt-6 flex-1 rounded-xl bg-slate-100 p-4 dark:bg-ink-800/60">
                  <p className="mb-2 text-xs font-semibold text-slate-500">{tr("Example")}</p>
                  {t.before && <p className="font-display text-slate-500 line-through decoration-slate-400/60">{t.before}</p>}
                  {t.after && <p className="mt-2 font-display text-lg font-semibold text-ink-900 dark:text-white"><span className="mark">{t.after}</span></p>}
                  {t.list && <ul className="space-y-2">{t.list.map((x, k) => <li key={x} className="flex items-center gap-3 font-display text-lg text-ink-900 dark:text-white"><CheckSquare size={20} className={k === 0 ? "text-aqua-600" : "text-brand-600"} />{x}</li>)}</ul>}
                </div>
                <Link href={t.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-700 transition hover:gap-3 dark:text-brand-300">{tr(t.cta)} <ArrowRight size={18} /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band-bg relative isolate mt-16 overflow-hidden py-20 text-white">
        <div aria-hidden className="dotgrid absolute inset-0 -z-10 opacity-25" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="section-title !text-white">{tr("See it happen, right here")}</h2>
            <p className="mt-4 max-w-md text-lg text-slate-300">{tr("Pick an example. Watch a hard sentence turn into words anyone can follow. Then try your own text for free.")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/try" className="btn-marker px-6 py-3 text-base"><Sparkles size={18} /> {tr("Try your own text")}</Link>
              <Link href="/guides" className="btn-glass px-6 py-3 text-base">{tr("Browse guides")}</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}><HeroDemo /></Reveal>
        </div>
      </section>

      <section className="wrap py-24">
        <Reveal><h2 className="section-title">{tr("How it works")}</h2></Reveal>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-3">
          <div aria-hidden className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-brand-300 md:block dark:border-ink-700" />
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1}>
              <li className="relative text-center">
                <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow"><s.icon size={32} />
                  <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-marker-400 text-sm font-extrabold text-ink-950">{i + 1}</span>
                </span>
                <h3 className="mt-5 text-xl">{tr(s.t)}</h3>
                <p className="mx-auto mt-2 max-w-xs text-slate-600 dark:text-slate-400">{tr(s.d)}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <h2 className="section-title">{tr("Who Sohoj is for")}</h2>
            <p className="section-sub">{tr("Digital services are growing fast. Reading them should not be a privilege.")}</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHO.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07}>
                <div className="card card-hover h-full overflow-hidden">
                  <PeopleArt kind={w.kind} className="h-36 w-full" />
                  <div className="p-6">
                    <h3 className="flex items-center gap-2 text-lg"><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${w.c}`}><w.icon size={16} /></span>{tr(w.t)}</h3>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">{tr(w.d)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-20 dark:border-ink-800 dark:bg-ink-900/40">
        <div className="wrap">
          <Reveal><h2 className="section-title text-center">{tr("Everything you need to read with confidence")}</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.07}>
                <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-brand-300 hover:bg-white dark:border-ink-700 dark:bg-ink-900 dark:hover:border-brand-500">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200"><Icon size={20} /></span>
                  <div><h3 className="text-base">{tr(t)}</h3><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tr(d)}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24"><ComfortDemo /></section>

      <section className="wrap pb-4">
        <div className="hero-bg relative isolate overflow-hidden rounded-[2rem] p-8 text-white sm:p-14">
          <div aria-hidden className="dotgrid absolute inset-0 -z-10 opacity-30" />
          <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-marker-400/25 blur-3xl" />
          <h2 className="max-w-2xl text-3xl !text-white sm:text-4xl">{tr("Start with one sentence you could not understand")}</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">{tr("Try it without an account, or sign in with Google to keep your results.")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/try" className="btn-marker px-7 py-3.5 text-base">{tr("Try it free")} <ArrowRight size={18} /></Link>
            <Link href="/sign-up" className="btn-glass px-7 py-3.5 text-base">{tr("Create an account")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
