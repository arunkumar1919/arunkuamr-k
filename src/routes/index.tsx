import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Palette, Sparkles, Star } from "lucide-react";
import profileAsset from "@/assets/profile-photo.png.asset.json";
const profileImg = profileAsset.url;
import { SITE } from "@/lib/site-config";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { useEngineeringProjects, useGraphicProjects, useApprovedReviews } from "@/lib/data";
import { useBrandTheme } from "@/lib/brand-theme";
import { useEffect } from "react";
import { seoMeta } from "@/lib/seo";

const HOME_TITLE = "ARUNKUMAR K | Civil Engineer, Architectural Designer & Graphic Designer";
const HOME_DESC =
  "Portfolio of Arunkumar K — civil engineering, architectural planning & visualization (AutoCAD, Revit, SketchUp, Enscape, D5 Render) and graphic design (brand identity, packaging, social). Based in Chennai, India.";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => {
    const seo = seoMeta({
      path: "/",
      title: HOME_TITLE,
      description: HOME_DESC,
      keywords:
        "Arunkumar K, civil engineer Chennai, architectural designer, graphic designer, AutoCAD, Revit, SketchUp, Enscape, D5 Render, brand identity, packaging design, portfolio",
    });
    return {
      meta: seo.meta,
      links: [
        ...seo.links,
        { rel: "preload", as: "image", href: profileImg, fetchpriority: "high" },
      ],
    };
  },
});


function Home() {
  const { setTheme } = useBrandTheme();
  useEffect(() => setTheme("engineering"), [setTheme]);
  const engQ = useEngineeringProjects();
  const gfxQ = useGraphicProjects();
  const revQ = useApprovedReviews();

  const engFeatured = (engQ.data ?? []).slice(0, 3);
  const gfxFeatured = (gfxQ.data ?? []).slice(0, 3);
  const featuredReviews = (revQ.data ?? []).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-20 top-10 h-[420px] w-[420px] rounded-full bg-gradient-brand opacity-20 blur-[100px] float-slow" />
          <div
            className="absolute right-0 top-40 h-[520px] w-[520px] rounded-full opacity-25 blur-[110px] float-slow"
            style={{ background: "radial-gradient(circle, var(--brand-2), transparent 60%)", animationDelay: "-4s" }}
          />
          {/* subtle blueprint grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage: "radial-gradient(ellipse at center, black, transparent 75%)",
            }}
          />
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div className="scroll-reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              <Sparkles size={12} className="text-[oklch(var(--brand))]" />
              Portfolio · 2025
            </span>
            <h1 className="mt-6 text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-tight">
              <span className="block">ARUNKUMAR</span>
              <span className="text-gradient-brand block">K</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              {SITE.title}
            </p>
            <p className="mt-6 max-w-lg font-display text-2xl italic tracking-tight text-foreground/90 sm:text-3xl">
              "{SITE.tagline}"
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/engineering"
                className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium"
              >
                <Compass size={16} /> View Engineering
              </Link>
              <Link
                to="/graphic-design"
                onClick={() => setTheme("graphic")}
                className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium"
              >
                <Palette size={16} /> View Design
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-semibold text-brand-foreground hover-lift"
              >
                Hire Me <ArrowRight size={16} />
              </Link>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4">
              {[
                { k: "Disciplines", v: "3" },
                { k: "Software", v: "8+" },
                { k: "Years learning", v: "3+" },
              ].map((s) => (
                <div key={s.k} className="glass rounded-2xl px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.k}</dt>
                  <dd className="mt-1 font-display text-2xl">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative scroll-reveal flex flex-col items-center">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md float-slow">
              <div className="absolute inset-8 -z-10 rounded-full bg-gradient-brand opacity-40 blur-3xl pulse-glow" />
              <div className="absolute inset-16 -z-10 rounded-full bg-[oklch(var(--brand-2))] opacity-30 blur-3xl" />
              <img
                src={profileImg}
                alt="Arunkumar K"
                className="relative h-full w-full object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.6)] transition-transform duration-[1200ms] hover:scale-[1.03]"
              />
            </div>
            <p
              className="mt-6 max-w-md text-center font-display text-base sm:text-lg tracking-[0.05em] text-foreground/90 animate-fade-in"
              style={{
                textShadow:
                  "0 0 24px color-mix(in oklab, var(--brand) 55%, transparent), 0 0 60px color-mix(in oklab, var(--brand-2) 30%, transparent)",
              }}
            >
              {SITE.title}
            </p>
          </div>
        </div>
      </section>

      {/* DUAL FOCUS */}
      <Section
        eyebrow="What I do"
        title={<>Two disciplines. <span className="text-gradient-brand">One craft.</span></>}
        subtitle="I bridge the analytical rigor of civil engineering with the expressive language of visual design. Every plan is buildable. Every brand is intentional."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/engineering"
            onClick={() => setTheme("engineering")}
            className="group glass hover-lift scroll-reveal relative overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute inset-0 -z-10 opacity-40 transition-opacity group-hover:opacity-70"
              style={{ background: "radial-gradient(600px 260px at 20% 0%, color-mix(in oklab, #3b82f6 40%, transparent), transparent 60%)" }}
            />
            <Compass className="text-[oklch(0.75_0.18_240)]" />
            <h3 className="mt-5 text-2xl font-semibold">Engineering & Architecture</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Planning, working drawings, and visualization for residential and commercial projects. AutoCAD · Revit · STAAD Pro · QGIS.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Explore projects <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to="/graphic-design"
            onClick={() => setTheme("graphic")}
            className="group glass hover-lift scroll-reveal relative overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute inset-0 -z-10 opacity-40 transition-opacity group-hover:opacity-70"
              style={{ background: "radial-gradient(600px 260px at 80% 0%, color-mix(in oklab, #ef4444 40%, transparent), transparent 60%)" }}
            />
            <Palette className="text-[oklch(0.72_0.22_25)]" />
            <h3 className="mt-5 text-2xl font-semibold">Graphic Design</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Brand identity, packaging, catalogues, social media, and video editing. Photoshop · Canva.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Explore work <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Section>

      {/* FEATURED ENGINEERING */}
      <Section
        eyebrow="Featured · Engineering"
        title="Selected planning & visualization work"
        subtitle="A snapshot of recent architectural and civil projects."
      >
        {engFeatured.length === 0 ? (
          <EmptyState label="Engineering projects will appear here once published." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {engFeatured.map((p) => (
              <ProjectCard key={p.id} project={p} hrefBase="/engineering" />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link
            to="/engineering"
            onClick={() => setTheme("engineering")}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5"
          >
            All engineering projects <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      {/* FEATURED GRAPHIC */}
      <Section
        eyebrow="Featured · Graphic Design"
        title={<span className="text-gradient-brand">Recent visual work</span>}
        subtitle="Brand systems, packaging, and social content."
        className="[--brand:oklch(0.65_0.24_25)] [--brand-2:oklch(0.72_0.2_40)]"
      >
        {gfxFeatured.length === 0 ? (
          <EmptyState label="Graphic design work will appear here once published." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gfxFeatured.map((p) => (
              <ProjectCard key={p.id} project={p} hrefBase="/graphic-design" />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link
            to="/graphic-design"
            onClick={() => setTheme("graphic")}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5"
          >
            All design work <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      {/* CLIENT FEEDBACK */}
      <Section
        eyebrow="Client Feedback"
        title="What clients & collaborators say"
      >
        {featuredReviews.length === 0 ? (
          <EmptyState label="Reviews will show here once approved." />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {featuredReviews.map((r) => (
              <figure key={r.id} className="glass scroll-reveal rounded-3xl p-6">
                <div className="mb-3 flex gap-0.5 text-[oklch(0.82_0.16_80)]">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed text-foreground/90">
                  "{r.review}"
                </blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  — {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5"
          >
            Read all & leave a review <ArrowRight size={14} />
          </Link>
        </div>
      </Section>

      {/* CTA */}
      <Section eyebrow="Let's build" title="Have a project in mind?">
        <div className="glass-strong scroll-reveal flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h3 className="max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              From blueprints to brand systems — I'd love to hear about it.
            </h3>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground">
              Reach me by email, WhatsApp, or the contact form. Typical reply within 24 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover-lift"
          >
            Start a project <ArrowRight size={16} />
          </Link>
        </div>
      </Section>
    </>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="glass scroll-reveal flex min-h-[220px] items-center justify-center rounded-3xl p-10 text-center text-sm text-muted-foreground">
      {label}
    </div>
  );
}
