import { useEffect } from "react";
import { useBrandTheme, type BrandTheme } from "./brand-theme";

export function useAutoBrandTheme(theme: BrandTheme) {
  const { setTheme } = useBrandTheme();
  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);
}
