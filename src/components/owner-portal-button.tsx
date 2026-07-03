import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export function OwnerPortalButton() {
  return (
    <div className="fixed bottom-5 left-5 z-40 group">
      <Link
        to="/owner"
        aria-label="Owner Portal"
        className="glass-strong relative flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 shadow-xl transition-all hover:scale-110 hover:text-foreground"
      >
        <ShieldCheck size={16} />
        <span className="absolute inset-0 rounded-full bg-gradient-brand opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-40" />
      </Link>
      <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-medium uppercase tracking-widest text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
        Owner Portal
      </span>
    </div>
  );
}
