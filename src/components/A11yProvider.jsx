"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

export const DEFAULTS = { textSize: 100, lineSpacing: "normal", letterSpacing: "normal", highContrast: false, reduceMotion: false, speechRate: 0.9 };
const Ctx = createContext({ a11y: DEFAULTS, setA11y: () => {}, reset: () => {} });
export const useA11y = () => useContext(Ctx);

export default function A11yProvider({ children }) {
  const [a11y, setState] = useState(DEFAULTS);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("sohoj-a11y") || "null");
      if (saved) setState({ ...DEFAULTS, ...saved });
    } catch {}
  }, []);

  useEffect(() => {
    const r = document.documentElement;
    r.style.fontSize = `${a11y.textSize}%`;
    r.dataset.spacing = a11y.lineSpacing;
    r.dataset.tracking = a11y.letterSpacing;
    r.classList.toggle("hc", a11y.highContrast);
    r.classList.toggle("reduce-motion", a11y.reduceMotion);
  }, [a11y]);

  const setA11y = (patch) =>
    setState((prev) => {
      const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      try { localStorage.setItem("sohoj-a11y", JSON.stringify(next)); } catch {}
      return next;
    });

  return (
    <Ctx.Provider value={{ a11y, setA11y, reset: () => setA11y(DEFAULTS) }}>
      <MotionConfig reducedMotion={a11y.reduceMotion ? "always" : "user"}>{children}</MotionConfig>
    </Ctx.Provider>
  );
}
