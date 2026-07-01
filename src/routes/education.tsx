import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/section";
import { EDUCATION } from "@/lib/site-config";
import { Award, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/education")({
  component: Education,
  head: () => ({ meta: [{ title: "Education — Arunkumar K" }] }),
});

function Education() {
  return (
    <>
      <PageHeader eyebrow="Education" title={<>Academic <span className="text-gradient-brand">foundation.</span></>} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-24 grid gap-6">
        <div className="glass scroll-reveal rounded-3xl p-8">
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <GraduationCap size={14} /> Degree
          </div>
          <h3 className="font-display text-2xl">{EDUCATION.degree}</h3>
          <p className="mt-1 text-muted-foreground">{EDUCATION.college}</p>
          <p className="mt-3 text-sm">Expected completion: <span className="text-foreground">{EDUCATION.expected}</span></p>
        </div>
        <div className="glass scroll-reveal rounded-3xl p-8">
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Award size={14} /> Certifications
          </div>
          <div className="flex flex-wrap gap-2">
            {EDUCATION.certificates.map((c) => (
              <span key={c} className="rounded-full border border-white/10 px-3 py-1.5 text-sm">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
