import { Instagram, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site-config";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/91${SITE.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="glass-strong pulse-glow flex h-12 w-12 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105"
      >
        <MessageCircle size={18} />
      </a>
      <a
        href={SITE.instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="glass-strong flex h-12 w-12 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105"
      >
        <Instagram size={18} />
      </a>
    </div>
  );
}
