import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section } from "@/components/section";
import { CIVIL_SKILLS, DESIGN_SKILLS, ENGINEERING_SUBSKILLS } from "@/lib/site-config";
import { Compass, Palette } from "lucide-react";

export const Route = createFileRoute("/skills")({
  component: Skills,
  head: () => ({ meta: [{ title: "Skills — Arunkumar K" }] }),
});

const CIVIL_LEVELS: Record<string, number> = { AutoCAD: 92, Revit: 85, "STAAD Pro": 70, QGIS: 65 };
const DESIGN_LEVELS: Record<string, number> = { Photoshop: 90, Canva: 95, "Video Editing": 80, "Motion Graphics": 72 };

function Bar({ label, value, tint }: { label: string; value: number; tint: "engineering" | "graphic" }) {
  const grad = tint === "engineering"
    ? "linear-gradient(90deg, oklch(0.65 0.22 250), oklch(0.82 0.16 210))"
    : "linear-gradient(90deg, oklch(0.65 0.24 25), oklch(0.72 0.2 40))";
  return (
    <div className="scroll-reveal">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: grad }} />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <>
      <PageHeader eyebrow="Skills" title={<>The toolkit behind <span className="text-gradient-brand">the work.</span></>} subtitle="Software fluency across engineering and design disciplines." />
      <Section eyebrow="Civil & Architectural">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <div className="mb-5 flex items-center gap-2"><Compass size={16} /><h3 className="font-display text-lg">Software</h3></div>
            <div className="space-y-5">
              {CIVIL_SKILLS.map((s) => <Bar key={s} label={s} value={CIVIL_LEVELS[s]} tint="engineering" />)}
            </div>
          </div>
          <div className="glass rounded-3xl p-6">
            <h3 className="font-display text-lg mb-4">Focus areas</h3>
            {Object.entries(ENGINEERING_SUBSKILLS).map(([k, v]) => (
              <div key={k} className="mb-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{k}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {v.map((s) => <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground/80">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section eyebrow="Graphic & Motion" className="[--brand:oklch(0.65_0.24_25)] [--brand-2:oklch(0.72_0.2_40)]">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="glass rounded-3xl p-6">
            <div className="mb-5 flex items-center gap-2"><Palette size={16} /><h3 className="font-display text-lg">Software</h3></div>
            <div className="space-y-5">
              {DESIGN_SKILLS.map((s) => <Bar key={s} label={s} value={DESIGN_LEVELS[s]} tint="graphic" />)}
            </div>
          </div>
          <div className="glass rounded-3xl p-6">
            <h3 className="font-display text-lg mb-4">Services</h3>
            <div className="flex flex-wrap gap-1.5">
              {["Brand Identity","Packaging","Social Media","Business Cards","Catalogues","Posters","Motion Graphics","Video Editing"].map((s) => (
                <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground/80">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
