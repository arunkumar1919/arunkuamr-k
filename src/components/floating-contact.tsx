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
        className="group relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-transform hover:scale-110"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
      >
        <span className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ background: "#25D366" }} />
        <span className="absolute inset-0 rounded-full opacity-60 blur-lg" style={{ background: "#25D366" }} />
        <MessageCircle size={22} className="relative" />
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
