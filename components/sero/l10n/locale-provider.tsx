"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { SeroLocale } from "@/lib/sero/l10n";

export type SeroTheme =
  | "bold"
  | "clean"
  | "bold-dark"
  | "clean-dark"
  | "doodle"
  | "doodle-dark";

type LocaleContextValue = {
  locale: SeroLocale;
  setLocale: (next: SeroLocale) => void;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

const ThemeContext = createContext<SeroTheme>("bold");

export function SeroLocaleProvider({
  children,
  defaultLocale = "en",
  locale: controlledLocale,
  onLocaleChange,
}: {
  children: ReactNode;
  defaultLocale?: SeroLocale;
  locale?: SeroLocale;
  onLocaleChange?: (next: SeroLocale) => void;
}) {
  const [internal, setInternal] = useState<SeroLocale>(defaultLocale);
  const locale = controlledLocale ?? internal;

  const setLocale = (next: SeroLocale) => {
    if (controlledLocale === undefined) setInternal(next);
    onLocaleChange?.(next);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useSeroLocale() {
  return useContext(LocaleContext);
}

export function SeroThemeProvider({
  theme,
  children,
}: {
  theme: SeroTheme;
  children: ReactNode;
}) {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useSeroTheme() {
  return useContext(ThemeContext);
}
