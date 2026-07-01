import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useBrandTheme } from "@/lib/brand-theme";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { BeforeAfter } from "@/components/before-after";
import { useLightbox } from "@/components/lightbox";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/engineering/$id")({
  component: EngineeringDetail,
});

function EngineeringDetail() {
  const { setTheme } = useBrandTheme();
  useEffect(() => setTheme("engineering"), [setTheme]);
  const { id } = useParams({ from: "/engineering/$id" });
  const q = useQuery({
    queryKey: ["engineering_projects", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("engineering_projects")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as Tables<"engineering_projects"> | null;
    },
  });
  const lb = useLightbox();

  if (q.isLoading) return <div className="pt-40 text-center text-sm text-muted-foreground">Loading…</div>;
  const p = q.data;
  if (!p) return <div className="pt-40 text-center">Project not found. <Link to="/engineering" className="underline">Back</Link></div>;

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
            <img src={cover} alt={p.title} className="w-full object-cover" />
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
                  <img src={url} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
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
