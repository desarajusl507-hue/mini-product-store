"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ThemeContextValue {
  mode: "light" | "dark";
  toggleTheme: () => void;
}

const initialTheme: ThemeContextValue["mode"] = "light";

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeContextValue["mode"]>(initialTheme);

  useEffect(() => {
    const storedMode = window.localStorage.getItem("electro-theme") as
      | ThemeContextValue["mode"]
      | null;

    if (storedMode === "light" || storedMode === "dark") {
      setMode(storedMode);
      return;
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setMode(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.style.colorScheme = mode;
    window.localStorage.setItem("electro-theme", mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(
    () => ({ mode, toggleTheme }),
    [mode, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
