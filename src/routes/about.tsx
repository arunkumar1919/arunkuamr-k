import { createFileRoute } from "@tanstack/react-router";
import profileAsset from "@/assets/arunkumar-profile.jpeg.asset.json";
const profileImg = profileAsset.url;
import { PageHeader } from "@/components/section";
import { SITE, EDUCATION, EXPERIENCE } from "@/lib/site-config";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({ meta: [{ title: "About — Arunkumar K" }] }),
});

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={<>A builder of <span className="text-gradient-brand">spaces & stories.</span></>}
        subtitle="I'm Arunkumar K — a civil engineering student, architectural designer, and freelance graphic designer based in Chennai, Tamil Nadu, India."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="scroll-reveal">
            <div className="glass overflow-hidden rounded-3xl float-slow">
              <img src={profileImg} alt="Arunkumar K" className="w-full object-cover" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <InfoTile icon={<MapPin size={14} />} label="Based in" value={SITE.locationShort} />
              <InfoTile icon={<GraduationCap size={14} />} label="Studying" value={`${EDUCATION.degree} · ${EDUCATION.expected}`} />
            </div>
            <div className="mt-3 glass rounded-2xl p-4 text-xs text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 mr-2 align-middle pulse-glow" />
              {SITE.availability}
            </div>
          </div>

          <div className="scroll-reveal space-y-5 text-[15px] leading-relaxed text-foreground/85">
            <p>
              My work sits at the intersection of two disciplines that are rarely combined — the technical
              precision of civil engineering and the creativity of visual design. I enjoy bridging these
              worlds by creating solutions that are both functional and visually compelling.
            </p>
            <p>
              As a <span className="text-foreground">Civil Engineering Intern</span>, I contribute to
              residential and commercial projects through space planning, floor planning, drafting,
              construction documentation, and architectural visualization using AutoCAD, Revit, SketchUp,
              Enscape, and D5 Render. I believe every successful project begins with thoughtful planning,
              technical accuracy, and attention to detail.
            </p>
            <p>
              Alongside engineering, I work as a <span className="text-foreground">freelance graphic
              designer</span>, helping businesses build strong visual identities through branding,
              packaging design, catalogues, social media creatives, and digital design. My design approach
              focuses on clarity, creativity, and purposeful visual communication.
            </p>
            <p>
              Whether I'm developing architectural drawings or designing brand experiences, my goal
              remains the same: combining engineering precision with creative thinking to deliver
              meaningful, high-quality work.
            </p>
            <p className="text-gradient-brand font-display text-xl italic">
              "Engineering Precision. Creative Expression."
            </p>

            <div className="glass mt-8 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                <Sparkles size={12} /> Currently
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {EXPERIENCE.map((e) => (
                  <li key={e.role} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-brand" />
                    <span>
                      <span className="font-medium text-foreground">{e.role}</span>{" "}
                      <span className="text-muted-foreground">— {e.org}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function InfoTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {icon} {label}
      </div>
      <p className="mt-2 text-sm font-medium">{value}</p>
    </div>
  );
}
