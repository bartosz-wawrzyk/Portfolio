import { useCallback, useEffect, useMemo, useState } from "react";
import { LocaleContext } from "./locale";

const STORAGE_KEY = "lang";
const SUPPORTED = ["en", "pl"];

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage unavailable (private mode) - fall through */
  }
  return navigator.language?.toLowerCase().startsWith("pl") ? "pl" : "en";
};

export const LocaleProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  /** Resolves a plain string or an { en, pl } object to the active language. */
  const t = useCallback((value) => (typeof value === "string" ? value : (value?.[lang] ?? value?.en)), [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};
