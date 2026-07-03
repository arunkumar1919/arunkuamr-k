import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-32 border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-sm font-bold text-brand-foreground">
                AK
              </span>
              <span className="text-lg font-semibold tracking-tight">{SITE.fullName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Civil Engineer · Architectural Designer · Graphic Designer. Building precise
              spaces and expressive brands from Chennai, Tamil Nadu.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="text-foreground/80 hover:text-foreground">About</Link></li>
              <li><Link to="/engineering" className="text-foreground/80 hover:text-foreground">Engineering</Link></li>
              <li><Link to="/graphic-design" className="text-foreground/80 hover:text-foreground">Graphic Design</Link></li>
              <li><Link to="/testimonials" className="text-foreground/80 hover:text-foreground">Client Feedback</Link></li>
              <li><Link to="/contact" className="text-foreground/80 hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground">
                  <Mail size={14} /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/91${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground">
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground">
                  <Instagram size={14} /> @{SITE.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
          <p className="tracking-wide">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
