import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/section";
import { CIVIL_SKILLS, DESIGN_SKILLS, ENGINEERING_SUBSKILLS } from "@/lib/site-config";
import { Compass, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/skills")({
  component: Skills,
  head: () => ({ meta: [{ title: "Skills — Arunkumar K" }] }),
});

function CircleSkill({ label, value, tint }: { label: string; value: number; tint: "engineering" | "graphic" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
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
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  const size = 132;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (shown / 100) * c;

  const gradId = `g-${tint}-${label.replace(/\s+/g, "")}`;
  const stops =
    tint === "engineering"
      ? ["oklch(0.65 0.22 250)", "oklch(0.82 0.16 210)"]
      : ["oklch(0.65 0.24 25)", "oklch(0.72 0.2 40)"];

  return (
    <div ref={ref} className="scroll-reveal glass rounded-3xl p-5 flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={stops[0]} />
              <stop offset="100%" stopColor={stops[1]} />
            </linearGradient>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={`url(#${gradId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 60ms linear", filter: "drop-shadow(0 0 8px color-mix(in oklab, var(--brand) 45%, transparent))" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-2xl">{shown}%</div>
      </div>
      <p className="mt-3 text-sm font-medium">{label}</p>
    </div>
  );
}

function Skills() {
  return (
    <>
      <PageHeader eyebrow="Skills" title={<>The toolkit behind <span className="text-gradient-brand">the work.</span></>} subtitle="Software fluency across engineering and design disciplines." />
      <Section eyebrow="Civil & Architectural Software" tone="accent">
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {CIVIL_SKILLS.map((s) => <CircleSkill key={s.name} label={s.name} value={s.level} tint="engineering" />)}
        </div>
        <div className="mt-10 glass rounded-3xl p-6">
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
      </Section>
      <Section eyebrow="Graphic Software" tone="accent" className="[--brand:oklch(0.65_0.24_25)] [--brand-2:oklch(0.72_0.2_40)]">
        <div className="grid gap-5 sm:grid-cols-3 max-w-3xl mx-auto">
          {DESIGN_SKILLS.map((s) => <CircleSkill key={s.name} label={s.name} value={s.level} tint="graphic" />)}
        </div>
        <div className="mt-10 glass rounded-3xl p-6">
          <div className="mb-4 flex items-center gap-2"><Palette size={16} /><h3 className="font-display text-lg">Services</h3></div>
          <div className="flex flex-wrap gap-1.5">
            {["Brand Identity","Packaging","Social Media","Business Cards","Catalogues","Posters","Video Editing"].map((s) => (
              <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground/80">{s}</span>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
