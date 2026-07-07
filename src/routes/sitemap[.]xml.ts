import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const BASE_URL = "https://arunkuamr-k.lovable.app";

interface Entry {
  path: string;
  lastmod?: string;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticEntries: Entry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/engineering", changefreq: "weekly", priority: "0.9" },
          { path: "/graphic-design", changefreq: "weekly", priority: "0.9" },
          { path: "/profile", changefreq: "monthly", priority: "0.8" },
          { path: "/testimonials", changefreq: "weekly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
        ];

        let dynamicEntries: Entry[] = [];
        try {
          const supabase = createClient<Database>(
            process.env.SUPABASE_URL!,
            process.env.SUPABASE_PUBLISHABLE_KEY!,
            { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
          );
          const [eng, gfx] = await Promise.all([
            supabase.from("engineering_projects").select("id, updated_at").eq("is_published", true),
            supabase.from("graphic_projects").select("id, updated_at").eq("is_published", true),
          ]);
          const engRows = (eng.data ?? []).map((r) => ({
            path: `/engineering/${r.id}`,
            lastmod: r.updated_at ?? undefined,
            changefreq: "monthly" as const,
            priority: "0.7",
          }));
          const gfxRows = (gfx.data ?? []).map((r) => ({
            path: `/graphic-design/${r.id}`,
            lastmod: r.updated_at ?? undefined,
            changefreq: "monthly" as const,
            priority: "0.7",
          }));
          dynamicEntries = [...engRows, ...gfxRows];
        } catch {
          // Sitemap must never fail — fall back to static entries only.
        }

        const entries = [...staticEntries, ...dynamicEntries];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${new Date(e.lastmod).toISOString()}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});
