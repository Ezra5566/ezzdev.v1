"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

const STORAGE_KEY = "theme";

/* ── External store ─────────────────────────────────────── */

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

const prefersDarkQuery = () =>
  typeof window === "undefined"
    ? null
    : window.matchMedia("(prefers-color-scheme: dark)");

function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // storage unavailable — fall back to the system preference
  }
  return "system";
}

const getThemeSnapshot = (): Theme => readStoredTheme();
const getServerThemeSnapshot = (): Theme => "system";

function subscribeTheme(callback: () => void) {
  listeners.add(callback);

  const media = prefersDarkQuery();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };

  media?.addEventListener("change", callback);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    media?.removeEventListener("change", callback);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribePrefersDark(callback: () => void) {
  const media = prefersDarkQuery();
  media?.addEventListener("change", callback);
  return () => media?.removeEventListener("change", callback);
}

const getPrefersDark = () => prefersDarkQuery()?.matches ?? false;
const getServerPrefersDark = () => true;

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const prefersDark = useSyncExternalStore(
    subscribePrefersDark,
    getPrefersDark,
    getServerPrefersDark
  );

  const resolvedTheme: ResolvedTheme =
    theme === "system" ? (prefersDark ? "dark" : "light") : theme;

  // The <html> element is the external system this provider drives.
  useEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write failures
    }
    emit();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
