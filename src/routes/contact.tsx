import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, Section } from "@/components/section";
import { SITE } from "@/lib/site-config";
import { supabase } from "@/integrations/supabase/client";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { seoMeta, BASE_URL } from "@/lib/seo";

const CONTACT_TITLE = "Contact | ARUNKUMAR K — Civil Engineer & Designer";
const CONTACT_DESC =
  "Hire Arunkumar K for civil engineering, architectural visualization or graphic design work. Reach out by email, WhatsApp or the contact form — reply within 24 hours.";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => {
    const seo = seoMeta({
      path: "/contact",
      title: CONTACT_TITLE,
      description: CONTACT_DESC,
      keywords:
        "hire civil engineer Chennai, architectural designer contact, freelance graphic designer contact, Arunkumar K email, WhatsApp",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${BASE_URL}/contact`,
            name: CONTACT_TITLE,
            mainEntity: {
              "@type": "Person",
              name: "Arunkumar K",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  email: "arunkumar968814@gmail.com",
                  telephone: "+91-8072582553",
                  areaServed: "IN",
                  availableLanguage: ["en", "ta"],
                },
              ],
              sameAs: ["https://instagram.com/arun_kumar_57_"],
            },
          }),
        },
      ],
    };
  },
});


function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.message.trim()) return;
    setBusy(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: f.name, email: f.email, phone: f.phone || null,
      subject: f.subject || null, message: f.message,
    });
    setBusy(false);
    if (error) return toast.error("Could not send. Please try again.");
    toast.success("Message sent — I'll reply within 24 hours.");
    setF({ name: "", email: "", phone: "", subject: "", message: "" });
  }

  return (
    <div className="[--brand:oklch(0.72_0.19_150)] [--brand-2:oklch(0.82_0.17_170)] [--brand-foreground:oklch(0.12_0.01_260)]">
      <PageHeader eyebrow="Contact" title={<>Let's build <span className="text-gradient-brand">something.</span></>} subtitle={`${SITE.availability}. Typical reply within 24 hours.`} tone="success" />
      <Section tone="success">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <a
              href={`https://wa.me/91${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="glass-strong hover-lift scroll-reveal group relative flex items-center gap-4 overflow-hidden rounded-2xl p-5"
            >
              <span className="absolute -inset-px rounded-2xl bg-gradient-brand opacity-30 blur-md transition-opacity group-hover:opacity-60" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand text-brand-foreground pulse-glow">
                <MessageCircle size={20} />
              </span>
              <div className="relative">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Chat on WhatsApp</p>
                <p className="text-sm font-semibold">+91 {SITE.whatsapp}</p>
              </div>
            </a>
            {[
              { icon: <Mail size={16} />, label: "Email", val: SITE.email, href: `mailto:${SITE.email}` },
              { icon: <Phone size={16} />, label: "Phone", val: SITE.phone, href: `tel:${SITE.phone}` },
              { icon: <Instagram size={16} />, label: "Instagram", val: `@${SITE.instagram}`, href: SITE.instagramUrl },
              { icon: <MapPin size={16} />, label: "Location", val: SITE.location, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}` },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="glass hover-lift scroll-reveal flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-brand-foreground">{c.icon}</span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{c.label}</p>
                  <p className="text-sm font-medium">{c.val}</p>
                </div>
              </a>
            ))}
          </div>

          <form onSubmit={submit} className="glass-strong scroll-reveal rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" required value={f.name} onChange={(v) => setF({ ...f, name: v })} />
              <Field label="Email" required type="email" value={f.email} onChange={(v) => setF({ ...f, email: v })} />
              <Field label="Phone (optional)" value={f.phone} onChange={(v) => setF({ ...f, phone: v })} />
              <Field label="Subject" value={f.subject} onChange={(v) => setF({ ...f, subject: v })} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Message</label>
              <textarea required rows={6} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
            </div>
            <button disabled={busy} className="rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover-lift disabled:opacity-60">
              {busy ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>

      </Section>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
    </div>
  );
}
