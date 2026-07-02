import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV, SITE } from "@/lib/site-config";
import { useBrandTheme } from "@/lib/brand-theme";
import { Menu, X } from "lucide-react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const { theme } = useBrandTheme();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - last;
      if (y > 120 && delta > 4) setHidden(true);
      else if (delta < -4 || y < 80) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`glass flex items-center justify-between rounded-full pl-5 pr-2 py-2 transition-all ${
            scrolled ? "shadow-2xl" : ""
          }`}
        >
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand text-[11px] font-bold text-brand-foreground">
              AK
              <span className="absolute inset-0 rounded-full bg-gradient-brand opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-70" />
            </span>
            <span className="hidden text-sm font-medium tracking-wide sm:inline">
              {SITE.fullName}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <span className="absolute inset-0 rounded-full bg-white/5" />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span
              className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-muted-foreground md:flex"
              aria-label="Current theme"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-gradient-brand pulse-glow"
                aria-hidden
              />
              {theme === "graphic" ? "Design" : "Engineering"}
            </span>
            <Link
              to="/contact"
              className="magnetic-btn hidden rounded-full border border-white/10 px-4 py-1.5 text-[13px] font-medium text-foreground sm:inline-flex"
            >
              Let's talk
            </Link>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-foreground lg:hidden"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="glass-strong mt-2 flex flex-col gap-1 rounded-3xl p-3 lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-2xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
