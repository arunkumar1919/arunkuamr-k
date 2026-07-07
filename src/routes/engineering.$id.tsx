import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useBrandTheme } from "@/lib/brand-theme";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { BeforeAfter } from "@/components/before-after";
import { useLightbox } from "@/components/lightbox";
import { seoMeta, breadcrumbLd, BASE_URL } from "@/lib/seo";
import type { Tables } from "@/integrations/supabase/types";

type EngProject = Tables<"engineering_projects">;

const engProjectQO = (id: string) =>
  queryOptions({
    queryKey: ["engineering_projects", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("engineering_projects")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as EngProject | null;
    },
  });

export const Route = createFileRoute("/engineering/$id")({
  component: EngineeringDetail,
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(engProjectQO(params.id));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return seoMeta({
        path: `/engineering/${params.id}`,
        title: "Project not found | ARUNKUMAR K",
        description: "This engineering project could not be found.",
        noindex: true,
      });
    }
    const p = loaderData;
    const title = `${p.title} — Engineering | ARUNKUMAR K`;
    const desc = (p.description ?? `${p.category} project by Arunkumar K.`).slice(0, 300);
    const image = p.cover_url ?? p.thumbnail_url ?? undefined;
    const path = `/engineering/${p.id}`;
    const seo = seoMeta({
      path,
      title,
      description: desc,
      keywords: [p.category, "engineering", "architectural visualization", ...(p.software_used ?? [])].join(", "),
      image,
      ogType: "article",
    });
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: desc,
            image: image ? [image] : undefined,
            url: `${BASE_URL}${path}`,
            creator: { "@type": "Person", name: "Arunkumar K" },
            about: p.category,
            keywords: p.software_used?.join(", "),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Engineering", path: "/engineering" },
              { name: p.title, path },
            ]),
          ),
        },
      ],
    };
  },
});

function EngineeringDetail() {
  const { setTheme } = useBrandTheme();
  useEffect(() => setTheme("engineering"), [setTheme]);
  const { id } = Route.useParams();
  const { data: p } = useSuspenseQuery(engProjectQO(id));
  const lb = useLightbox();

  if (!p)
    return (
      <div className="pt-40 text-center">
        Project not found. <Link to="/engineering" className="underline">Back</Link>
      </div>
    );

  const gallery = p.gallery_urls ?? [];
  const cover = p.cover_url || p.thumbnail_url;

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-32 sm:px-6">
        <Link to="/engineering" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={14} /> Back to Engineering
        </Link>
        <div className="mt-6">
          <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {p.category}
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
          {p.description && (
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{p.description}</p>
          )}
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            {p.client && <span className="inline-flex items-center gap-1.5"><User size={14} /> {p.client}</span>}
            {p.duration && <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> {p.duration}</span>}
          </div>
          {p.software_used && p.software_used.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.software_used.map((s) => (
                <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-muted-foreground">{s}</span>
              ))}
            </div>
          )}
        </div>

        {cover && (
          <div className="glass mt-10 overflow-hidden rounded-3xl">
            <img src={cover} alt={p.title} decoding="async" fetchPriority="high" className="w-full object-cover" />
          </div>
        )}

        {p.before_url && p.after_url && (
          <div className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold">Before / After</h2>
            <BeforeAfter before={p.before_url} after={p.after_url} />
          </div>
        )}

        {gallery.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold">Gallery</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((url, i) => (
                <button
                  key={url + i}
                  onClick={() => lb.open(gallery, i)}
                  className="glass group relative aspect-square overflow-hidden rounded-2xl"
                >
                  <img src={url} alt={`${p.title} gallery ${i + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {lb.node}
    </div>
  );
}
