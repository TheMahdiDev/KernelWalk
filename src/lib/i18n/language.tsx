"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

import { subsystems as subsystemsEn, glossary as glossaryEn } from "@/data/kernel";
import { subsystemsFa, glossaryFa } from "@/data/kernel-fa";
import type { Subsystem } from "@/data/kernel/types";
import type { GlossaryEntry } from "@/data/kernel/glossary";
import { dictionaries, type Lang, type UI } from "./ui";

const STORAGE_KEY = "kw.lang";

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: UI;
  subsystems: Subsystem[];
  glossary: GlossaryEntry[];
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyDocumentLang(lang: Lang) {
  const doc = document.documentElement;
  doc.lang = lang;
  doc.dir = lang === "fa" ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Read the persisted choice once on mount (the inline script in layout.tsx
  // has already flipped lang/dir before paint to avoid a flash).
  // With no stored choice, follow the browser locale: Persian browsers
  // get the Persian edition, everyone else gets English.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
    let next: Lang = "en";
    if (stored === "fa" || stored === "en") {
      next = stored;
    } else {
      try {
        if (navigator.language?.toLowerCase().startsWith("fa")) next = "fa";
      } catch {
        /* navigator unavailable */
      }
    }
    setLangState(next);
    applyDocumentLang(next);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    applyDocumentLang(next);
  }, []);

  // Flip from the React state, not the DOM attribute — the DOM is only a
  // side-effect and can never drift from what the UI actually rendered.
  const toggle = useCallback(() => {
    setLangState((cur) => {
      const next: Lang = cur === "fa" ? "en" : "fa";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable */
      }
      applyDocumentLang(next);
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const fa = lang === "fa";
    return {
      lang,
      dir: fa ? "rtl" : "ltr",
      t: dictionaries[lang],
      subsystems: fa ? subsystemsFa : subsystemsEn,
      glossary: fa ? glossaryFa : glossaryEn,
      setLang,
      toggle,
    };
  }, [lang, setLang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
