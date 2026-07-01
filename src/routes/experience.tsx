import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/section";
import { EXPERIENCE } from "@/lib/site-config";
import { Briefcase } from "lucide-react";

export const Route = createFileRoute("/experience")({
  component: Experience,
  head: () => ({ meta: [{ title: "Experience — Arunkumar K" }] }),
});

function Experience() {
  return (
    <>
      <PageHeader eyebrow="Experience" title={<>Where I've <span className="text-gradient-brand">worked & built.</span></>} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pb-24">
        <ol className="relative border-l border-white/10 pl-8">
          {EXPERIENCE.map((e, i) => (
            <li key={i} className="scroll-reveal mb-10 last:mb-0">
              <span className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full bg-gradient-brand" />
              <div className="glass rounded-3xl p-6">
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <Briefcase size={12} /> {e.kind}
                </div>
                <h3 className="font-display text-xl">{e.role}</h3>
                <p className="text-sm text-muted-foreground">{e.org}</p>
                <p className="mt-3 text-sm text-foreground/85">{e.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
