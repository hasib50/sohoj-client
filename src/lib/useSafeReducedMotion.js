"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Server and the first browser render must match, so we trust the real value only after mount.
export default function useSafeReducedMotion() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!reduce;
}