import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, Section } from "@/components/section";
import { useApprovedReviews } from "@/lib/data";
import { supabase } from "@/integrations/supabase/client";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/testimonials")({
  component: Testimonials,
  head: () =>
    seoMeta({
      path: "/testimonials",
      title: "Client Feedback | ARUNKUMAR K",
      description:
        "Reviews and testimonials from clients and collaborators for Arunkumar K's engineering visualization and graphic design work. Leave your own review.",
      keywords: "Arunkumar K reviews, client testimonials, civil engineer feedback, graphic designer reviews",
    }),
});


function Testimonials() {
  const q = useApprovedReviews();
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !review.trim()) return;
    setBusy(true);
    const { error } = await supabase.from("reviews").insert({ name, review, rating });
    setBusy(false);
    if (error) return toast.error("Could not submit. Please try again.");
    toast.success("Thank you! Your review is awaiting approval.");
    setName(""); setReview(""); setRating(5);
  }

  return (
    <div className="[--brand:oklch(0.86_0.17_92)] [--brand-2:oklch(0.78_0.19_70)] [--brand-foreground:oklch(0.12_0.01_260)]">
      <PageHeader eyebrow="Client Feedback" title={<>Kind words from <span className="text-gradient-brand">clients.</span></>} subtitle="Reviews are moderated before appearing publicly." tone="accent" />
      <Section tone="accent">
        {q.isLoading ? (
          <div className="glass rounded-3xl p-10 text-center text-sm text-muted-foreground">Loading…</div>
        ) : (q.data ?? []).length === 0 ? (
          <div className="glass rounded-3xl p-10 text-center text-sm text-muted-foreground">Be the first to leave a review.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {q.data!.map((r) => (
              <figure key={r.id} className="glass hover-lift scroll-reveal rounded-3xl p-6">
                <div className="mb-3 flex gap-0.5 text-[oklch(0.86_0.17_92)]">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
                </div>
                <blockquote className="text-sm leading-relaxed text-foreground/90">"{r.review}"</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">— {r.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </Section>

      <Section eyebrow="Leave a review" title="Share your experience" tone="accent">
        <form onSubmit={submit} className="glass-strong scroll-reveal mx-auto max-w-2xl rounded-3xl p-6 sm:p-8 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Your name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Rating</label>
            <div className="flex gap-1">
              {[1,2,3,4,5].map((n) => (
                <button type="button" key={n} onClick={() => setRating(n)} className={n <= rating ? "text-[oklch(0.86_0.17_92)]" : "text-white/20"}>
                  <Star size={22} fill="currentColor" strokeWidth={0} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Review</label>
            <textarea value={review} onChange={(e) => setReview(e.target.value)} required rows={5} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <button disabled={busy} className="rounded-full bg-gradient-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground hover-lift disabled:opacity-60">
            {busy ? "Submitting…" : "Submit review"}
          </button>
        </form>
      </Section>
    </div>
  );
}
