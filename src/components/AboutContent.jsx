"use client";
import Link from "next/link";
import { Cpu, Heart, ShieldAlert, Users } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { useT } from "@/components/LangProvider";
const Block = ({ icon: Icon, title, tone, children }) => (
  <section className="card card-hover p-6 sm:p-8">
    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon size={22} /></span>
    <h2 className="mt-4 text-2xl">{title}</h2>
    <div className="mt-3 space-y-3 text-lg text-slate-600 dark:text-slate-400">{children}</div>
  </section>
);

export default function AboutContent() {
  const tr = useT();
  return (
    <>
      <PageBanner icon={Heart} title={tr("About Sohoj")} text={tr("Many people cannot easily read official notices, bills and forms. Sohoj rewrites them in simple Bangla, reads them aloud, and turns them into steps you can follow.")} />
      <div className="wrap max-w-4xl pb-16">
        <div className="relative z-10 -mt-8 grid gap-5 md:grid-cols-2">
          <Block icon={Users} title={tr("Who it is for")} tone="bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
            <p>{tr("People with low literacy, reading difficulty or low vision, elderly people, first-time internet users, and family members or volunteers who help them.")}</p>
          </Block>
          <Block icon={Heart} title={tr("What it does")} tone="bg-aqua-200/70 text-aqua-700 dark:bg-aqua-700/30 dark:text-aqua-200">
            <p>{tr("Simplify any text, explain a notice or form with a checklist, describe an image aloud, and keep everything in a personal library. You choose text size, spacing, contrast and speech speed.")}</p>
          </Block>
          <Block icon={ShieldAlert} title={tr("What it cannot do")} tone="bg-marker-200 text-ink-950 dark:bg-marker-400/20 dark:text-marker-300">
            <p>{tr("Sohoj uses AI, and AI can make mistakes. It is a reading helper, not an official source. For legal, medical or government matters, check with the office or a professional.")}</p>
            <p>{tr("Please do not paste ID numbers, passwords or bank details. Unsaved guest text is not stored.")}</p>
          </Block>
          <Block icon={Cpu} title={tr("Built with")} tone="bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
            <p>{tr("Next.js, Express, MongoDB, BetterAuth (email and Google sign-in), JWT, Google Gemini, and the browser speech feature for listening.")}</p>
          </Block>
        </div>
        <div className="mt-10 text-center"><Link href="/try" className="btn-primary px-7 py-3 text-base">{tr("Try it free")}</Link></div>
      </div>
    </>
  );
}
