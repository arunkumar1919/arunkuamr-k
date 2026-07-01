import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, Section } from "@/components/section";
import { SITE } from "@/lib/site-config";
import { supabase } from "@/integrations/supabase/client";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({ meta: [{ title: "Contact — Arunkumar K" }] }),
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
    <>
      <PageHeader eyebrow="Contact" title={<>Let's build <span className="text-gradient-brand">something.</span></>} subtitle="Tell me about your project — engineering, architectural, or graphic design. I usually reply within 24 hours." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: <Mail size={16} />, label: "Email", val: SITE.email, href: `mailto:${SITE.email}` },
              { icon: <Phone size={16} />, label: "Phone", val: SITE.phone, href: `tel:${SITE.phone}` },
              { icon: <MessageCircle size={16} />, label: "WhatsApp", val: SITE.whatsapp, href: `https://wa.me/91${SITE.whatsapp}` },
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
    </>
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
