import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";

// index.html sets data-theme before first paint; read it back so state matches.
const getInitialTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
};
