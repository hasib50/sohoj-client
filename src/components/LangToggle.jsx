"use client";
import { Languages } from "lucide-react";
import { useLang } from "./LangProvider";

// Switches the whole interface between English and Bangla.
export default function LangToggle({ onDark = false }) {
  const { lang, setLang } = useLang();
  const bn = lang === "bn";
  const look = onDark
    ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
    : "border-slate-200 bg-white text-ink-900 hover:border-brand-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white";
  return (
    <button
      type="button"
      onClick={() => setLang(bn ? "en" : "bn")}
      aria-label={bn ? "Switch to English" : "বাংলায় দেখুন"}
      title={bn ? "Switch to English" : "বাংলায় দেখুন"}
      className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-sm font-bold transition ${look}`}
    >
      <Languages size={16} aria-hidden="true" />
      {bn ? "English" : "বাংলা"}
    </button>
  );
}
