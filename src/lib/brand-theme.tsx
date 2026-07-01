import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type BrandTheme = "engineering" | "graphic";

interface ThemeCtx {
  theme: BrandTheme;
  setTheme: (t: BrandTheme) => void;
}

const Ctx = createContext<ThemeCtx>({ theme: "engineering", setTheme: () => {} });

export function BrandThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<BrandTheme>("engineering");

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export function useBrandTheme() {
  return useContext(Ctx);
}
