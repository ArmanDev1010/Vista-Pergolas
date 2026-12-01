"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ConsultContext = createContext(null);

// The free consultation dialog and the navbar's phone menu: whether each is
// open, and the one place that locks the page's scroll while either is (as
// on LeTara: a second lock elsewhere fights this one). `openConsult({
// system, structure })` opens the dialog with those already picked ("Plan
// one like this" on a project).
//
// Even locked, an iPhone scrolls the page under the dialog to bring a field
// above its keyboard and leaves it there; once no field has focus, the page
// goes back to where it was (LeTara's fix).
export function ConsultProvider({ children }) {
  const [consult, setConsult] = useState(null); // null, or { system, structure }
  const [menuOpen, setMenuOpen] = useState(false);

  const openConsult = useCallback((preset = {}) => {
    setMenuOpen(false);
    setConsult({ system: preset.system ?? null, structure: preset.structure ?? null });
  }, []);
  const closeConsult = useCallback(() => setConsult(null), []);

  const locked = consult !== null || menuOpen;
  useEffect(() => {
    if (!locked) return;
    const y = window.scrollY;
    let timer;
    const settle = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (document.activeElement?.matches("input, textarea, select")) return;
        if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: "instant" });
      }, 350);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("focusout", settle);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("focusout", settle);
      document.body.style.overflow = "";
    };
  }, [locked]);

  const value = useMemo(
    () => ({ consult, openConsult, closeConsult, menuOpen, setMenuOpen }),
    [consult, openConsult, closeConsult, menuOpen]
  );
  return <ConsultContext.Provider value={value}>{children}</ConsultContext.Provider>;
}

export function useConsult() {
  const ctx = useContext(ConsultContext);
  if (!ctx) throw new Error("useConsult must be used inside ConsultProvider");
  return ctx;
}
