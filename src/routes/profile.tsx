import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  CIVIL_SKILLS,
  DESIGN_SKILLS,
  ENGINEERING_SUBSKILLS,
  EXPERIENCE,
  GRAPHIC_SUBSKILLS,
} from "@/lib/site-config";
import { useAchievements, useEducationItems } from "@/lib/data";
import {
  Award,
  Briefcase,
  Compass,
  GraduationCap,
  Palette,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/profile")({
  component: Profile,
  head: () =>
    seoMeta({
      path: "/profile",
      title: "Professional Profile | ARUNKUMAR K",
      description:
        "Professional profile of Arunkumar K — engineering & design skills, work experience, education (Saveetha Engineering College), and awards including Indian Design Week 1st Prize.",
      keywords:
        "Arunkumar K resume, civil engineer skills, architectural designer experience, graphic designer education, Saveetha Engineering College, design achievements",
      ogType: "profile",
    }),
});


function Profile() {
  const [tab, setTab] = useState("skills");
  return (
    <div className="[--brand:oklch(0.86_0.17_92)] [--brand-2:oklch(0.78_0.19_70)] [--brand-foreground:oklch(0.12_0.01_260)]">
      <PageHeader
        eyebrow="Professional Profile"
        title={<>Skills, experience & <span className="text-gradient-brand">achievements.</span></>}
        subtitle="A single home for the toolkit, the timeline, the credentials, and the recognition behind the work."
        tone="accent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-24">
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="glass mx-auto flex h-auto w-full max-w-2xl justify-center gap-1 rounded-full bg-white/[0.03] p-1.5">
            {[
              { v: "skills", l: "Skills", i: <Sparkles size={13} /> },
              { v: "experience", l: "Experience", i: <Briefcase size={13} /> },
              { v: "education", l: "Education", i: <GraduationCap size={13} /> },
              { v: "achievements", l: "Achievements", i: <Trophy size={13} /> },
            ].map((t) => (
              <TabsTrigger
                key={t.v}
                value={t.v}
                className="flex-1 gap-2 rounded-full px-3 py-2 text-[13px] font-medium data-[state=active]:bg-gradient-brand data-[state=active]:text-brand-foreground data-[state=active]:shadow-lg"
              >
                {t.i} {t.l}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="skills" className="mt-10 animate-fade-in"><SkillsPanel /></TabsContent>
          <TabsContent value="experience" className="mt-10 animate-fade-in"><ExperiencePanel /></TabsContent>
          <TabsContent value="education" className="mt-10 animate-fade-in"><EducationPanel /></TabsContent>
          <TabsContent value="achievements" className="mt-10 animate-fade-in"><AchievementsPanel /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function SkillsPanel() {
  return (
    <div className="space-y-10">
      <div>
        <h3 className="mb-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">Civil & Architectural Software</h3>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {CIVIL_SKILLS.map((s) => <CircleSkill key={s.name} label={s.name} value={s.level} tint="engineering" />)}
        </div>
        <div className="mt-6 glass rounded-3xl p-6">
          <div className="mb-4 flex items-center gap-2"><Compass size={16} /><h3 className="font-display text-lg">Focus areas</h3></div>
          {Object.entries(ENGINEERING_SUBSKILLS).map(([k, v]) => (
            <div key={k} className="mb-4 last:mb-0">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{k}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {v.map((s) => <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground/80">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="[--brand:oklch(0.65_0.24_25)] [--brand-2:oklch(0.72_0.2_40)]">
        <h3 className="mb-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">Graphic Software</h3>
        <div className="grid gap-5 sm:grid-cols-3 max-w-3xl">
          {DESIGN_SKILLS.map((s) => <CircleSkill key={s.name} label={s.name} value={s.level} tint="graphic" />)}
        </div>
        <div className="mt-6 glass rounded-3xl p-6">
          <div className="mb-4 flex items-center gap-2"><Palette size={16} /><h3 className="font-display text-lg">Services</h3></div>
          {Object.entries(GRAPHIC_SUBSKILLS).map(([k, v]) => (
            <div key={k} className="mb-4 last:mb-0">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{k}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {v.map((s) => <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground/80">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExperiencePanel() {
  return (
    <ol className="relative mx-auto max-w-3xl border-l border-white/10 pl-8">
      {EXPERIENCE.map((e, i) => (
        <li key={i} className="mb-10 last:mb-0">
          <span className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full bg-gradient-brand pulse-glow" />
          <div className="glass hover-lift rounded-3xl p-6">
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <Briefcase size={12} /> {e.kind}
            </div>
            <h3 className="font-display text-xl">{e.role}</h3>
            <p className="text-sm text-muted-foreground">{e.org}</p>
            <p className="mt-3 text-sm text-foreground/85">{e.description}</p>
            {"clients" in e && e.clients && e.clients.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <Users size={11} /> Clients
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {e.clients.map((c) => (
                    <div key={c} className="glass hover-lift rounded-2xl border border-white/5 px-4 py-3 text-sm">
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

function EducationPanel() {
  const { data, isLoading } = useEducationItems(true);
  if (isLoading) return <p className="text-center text-sm text-muted-foreground">Loading…</p>;
  const items = data ?? [];
  if (items.length === 0) return <p className="text-center text-sm text-muted-foreground">No education entries yet.</p>;
  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      {items.map((ed) => (
        <div key={ed.id} className="glass hover-lift rounded-3xl p-8">
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <GraduationCap size={14} /> {ed.duration || "Degree"}
          </div>
          <h3 className="font-display text-2xl">{ed.degree}</h3>
          <p className="mt-1 text-muted-foreground">{ed.college}</p>
          {ed.description && <p className="mt-3 text-sm text-foreground/85">{ed.description}</p>}
          {ed.certificates.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <Award size={11} /> Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {ed.certificates.map((c) => (
                  <span key={c} className="rounded-full border border-white/10 px-3 py-1.5 text-sm">{c}</span>
                ))}
              </div>
            </div>
          )}
          {ed.certificate_url && (
            <img src={ed.certificate_url} alt="Certificate" loading="lazy" className="mt-5 w-full rounded-2xl border border-white/10 object-cover" />
          )}
        </div>
      ))}
    </div>
  );
}

function AchievementsPanel() {
  const { data, isLoading } = useAchievements(true);
  if (isLoading) return <p className="text-center text-sm text-muted-foreground">Loading…</p>;
  const items = data ?? [];
  if (items.length === 0) return <p className="text-center text-sm text-muted-foreground">No achievements yet.</p>;
  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
      {items.map((a) => (
        <div key={a.id} className="glass hover-lift group relative overflow-hidden rounded-3xl">
          {a.thumbnail_url && (
            <div className="relative aspect-[16/10] overflow-hidden">
              <img src={a.thumbnail_url} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
          )}
          <div className="p-6">
            <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <Trophy size={12} /> {a.position || "Achievement"}
              {a.achieved_on && <span>· {new Date(a.achieved_on).toLocaleDateString(undefined, { year: "numeric", month: "short" })}</span>}
            </div>
            <h3 className="font-display text-xl">{a.title}</h3>
            {a.event && <p className="mt-1 text-sm text-muted-foreground">{a.event}</p>}
            {a.description && <p className="mt-3 text-sm text-foreground/85">{a.description}</p>}
            {a.gallery_urls.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {a.gallery_urls.slice(0, 4).map((g, i) => (
                  <img key={i} src={g} alt="" loading="lazy" className="aspect-square rounded-lg object-cover" />
                ))}
              </div>
            )}
            {(a.certificate_url || a.document_urls.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {a.certificate_url && (
                  <a href={a.certificate_url} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-3 py-1.5 hover:bg-white/5">
                    View certificate
                  </a>
                )}
                {a.document_urls.map((d, i) => (
                  <a key={i} href={d} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-3 py-1.5 hover:bg-white/5">
                    Document {i + 1}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function CircleSkill({ label, value, tint }: { label: string; value: number; tint: "engineering" | "graphic" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1400;
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setShown(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  const size = 132;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (shown / 100) * c;
  const gradId = `pg-${tint}-${label.replace(/\s+/g, "")}`;
  const stops = tint === "engineering"
    ? ["oklch(0.65 0.22 250)", "oklch(0.82 0.16 210)"]
    : ["oklch(0.65 0.24 25)", "oklch(0.72 0.2 40)"];

  return (
    <div ref={ref} className="glass flex flex-col items-center rounded-3xl p-5 text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={stops[0]} />
              <stop offset="100%" stopColor={stops[1]} />
            </linearGradient>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} fill="none" />
          <circle cx={size / 2} cy={size / 2} r={r} stroke={`url(#${gradId})`} strokeWidth={stroke} strokeLinecap="round" fill="none"
            strokeDasharray={c} strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 60ms linear", filter: "drop-shadow(0 0 8px color-mix(in oklab, var(--brand) 45%, transparent))" }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-2xl">{shown}%</div>
      </div>
      <p className="mt-3 text-sm font-medium">{label}</p>
    </div>
  );
}
