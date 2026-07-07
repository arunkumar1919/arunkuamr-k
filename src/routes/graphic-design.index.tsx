import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { useGraphicProjects } from "@/lib/data";
import { useBrandTheme } from "@/lib/brand-theme";
import { GRAPHIC_CATEGORIES } from "@/lib/site-config";
import { seoMeta, breadcrumbLd, BASE_URL } from "@/lib/seo";

const GFX_TITLE = "Graphic Design Portfolio | ARUNKUMAR K";
const GFX_DESC =
  "Freelance graphic design portfolio of Arunkumar K — brand identity, packaging, catalogues, social media campaigns and motion content. Selected client and personal projects.";

export const Route = createFileRoute("/graphic-design/")({
  component: GraphicList,
  head: () => {
    const seo = seoMeta({
      path: "/graphic-design",
      title: GFX_TITLE,
      description: GFX_DESC,
      keywords:
        "graphic design portfolio, brand identity, packaging design, catalogue design, social media design, video editing, freelance graphic designer Chennai",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: GFX_TITLE,
            url: `${BASE_URL}/graphic-design`,
            description: GFX_DESC,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Graphic Design", path: "/graphic-design" },
            ]),
          ),
        },
      ],
    };
  },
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
        eyebrow="Graphic · Video"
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
