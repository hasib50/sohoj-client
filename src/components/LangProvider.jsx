"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { BN } from "@/lib/bn";

// English text is the key. In Bangla mode we look it up in BN; if there is no match we show the English text.
const Ctx = createContext({ lang: "en", setLang: () => {}, tr: (s) => s });
export const useLang = () => useContext(Ctx);
export const useT = () => useContext(Ctx).tr;

export default function LangProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sohoj-lang");
      if (saved === "bn" || saved === "en") setLangState(saved);
    } catch { /* storage blocked */ }
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem("sohoj-lang", l); } catch { /* storage blocked */ }
  }, []);
  const tr = useCallback((s) => (lang === "bn" && BN[s]) || s, [lang]);

  return <Ctx.Provider value={{ lang, setLang, tr }}>{children}</Ctx.Provider>;
}
