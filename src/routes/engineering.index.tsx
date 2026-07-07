import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { useEngineeringProjects } from "@/lib/data";
import { useBrandTheme } from "@/lib/brand-theme";
import { ENGINEERING_CATEGORIES, ENGINEERING_SUBSKILLS } from "@/lib/site-config";
import { seoMeta, breadcrumbLd, BASE_URL } from "@/lib/seo";

const ENG_TITLE = "Engineering Portfolio | ARUNKUMAR K";
const ENG_DESC =
  "Architectural planning, drafting, working drawings and 3D visualization projects by Arunkumar K — AutoCAD, Revit, SketchUp, Enscape and D5 Render work for residential and commercial builds.";

export const Route = createFileRoute("/engineering/")({
  component: EngineeringList,
  head: () => {
    const seo = seoMeta({
      path: "/engineering",
      title: ENG_TITLE,
      description: ENG_DESC,
      keywords:
        "engineering portfolio, architectural visualization, AutoCAD, Revit, SketchUp, Enscape, D5 Render, floor planning, construction drawings, Chennai architect",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: ENG_TITLE,
            url: `${BASE_URL}/engineering`,
            description: ENG_DESC,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Engineering", path: "/engineering" },
            ]),
          ),
        },
      ],
    };
  },
});


function EngineeringList() {
  const { setTheme } = useBrandTheme();
  useEffect(() => setTheme("engineering"), [setTheme]);
  const q = useEngineeringProjects();
  const [cat, setCat] = useState<string>("All");

  const projects = (q.data ?? []).filter((p) => cat === "All" || p.category === cat);

  return (
    <>
      <PageHeader
        eyebrow="Engineering · Architecture"
        title={<>Planning, drafting & <span className="text-gradient-brand">visualization.</span></>}
        subtitle="Civil engineering documentation and architectural visualization work in AutoCAD, Revit, STAAD Pro, and QGIS."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="scroll-reveal grid gap-4 md:grid-cols-2">
          {ENGINEERING_CATEGORIES.map((c) => (
            <div key={c} className="glass rounded-3xl p-6">
              <h3 className="font-display text-xl">{c}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ENGINEERING_SUBSKILLS[c].map((s) => (
                  <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="scroll-reveal mt-12 flex flex-wrap gap-2">
          {["All", ...ENGINEERING_CATEGORIES].map((c) => (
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
            <SkeletonGrid />
          ) : projects.length === 0 ? (
            <div className="glass rounded-3xl p-12 text-center text-sm text-muted-foreground">
              No projects published yet. The owner will add them soon.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} hrefBase="/engineering" />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="glass overflow-hidden rounded-3xl">
          <div className="aspect-[4/3] loading-shimmer" />
          <div className="space-y-2 p-5">
            <div className="h-4 w-3/4 rounded loading-shimmer" />
            <div className="h-3 w-1/2 rounded loading-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
