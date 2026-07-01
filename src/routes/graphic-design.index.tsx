import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { useGraphicProjects } from "@/lib/data";
import { useBrandTheme } from "@/lib/brand-theme";
import { GRAPHIC_CATEGORIES } from "@/lib/site-config";

export const Route = createFileRoute("/graphic-design/")({
  component: GraphicList,
  head: () => ({ meta: [{ title: "Graphic Design — Arunkumar K" }] }),
});

function GraphicList() {
  const { setTheme } = useBrandTheme();
  useEffect(() => setTheme("graphic"), [setTheme]);
  const q = useGraphicProjects();
  const [cat, setCat] = useState<string>("All");
  const projects = (q.data ?? []).filter((p) => cat === "All" || p.category === cat);

  return (
    <>
      <PageHeader
        eyebrow="Graphic · Motion · Video"
        title={<>Brands, packaging & <span className="text-gradient-brand">visuals.</span></>}
        subtitle="Selected freelance and personal graphic design work — from identity systems to motion content."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="scroll-reveal flex flex-wrap gap-2">
          {["All", ...GRAPHIC_CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                cat === c
                  ? "border-transparent bg-gradient-brand text-brand-foreground"
                  : "border-white/10 text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 pb-24">
          {q.isLoading ? (
            <div className="glass rounded-3xl p-12 text-center text-sm text-muted-foreground">Loading…</div>
          ) : projects.length === 0 ? (
            <div className="glass rounded-3xl p-12 text-center text-sm text-muted-foreground">
              No design work published yet.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} hrefBase="/graphic-design" />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
