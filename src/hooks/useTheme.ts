"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

const THEME_KEY = "app-theme";

type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>(THEME_KEY, "light");

  const applyTheme = useCallback((nextTheme: Theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      applyTheme(next);
      return next;
    });
  }, [applyTheme, setTheme]);

  const setExplicitTheme = useCallback(
    (nextTheme: Theme) => {
      setTheme(nextTheme);
      applyTheme(nextTheme);
    },
    [applyTheme, setTheme]
  );

  return {
    theme,
    toggleTheme,
    setTheme: setExplicitTheme
  };
}
