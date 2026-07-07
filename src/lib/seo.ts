import { SITE } from "@/lib/site-config";

export const BASE_URL = "https://arunkuamr-k.lovable.app";

const DEFAULT_OG =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/567b66c0-2d80-4bdf-ae27-380148623381";

interface HeadOpts {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  image?: string | null;
  ogType?: "website" | "article" | "profile";
  noindex?: boolean;
}

export function seoMeta({
  path,
  title,
  description,
  keywords,
  image,
  ogType = "website",
  noindex = false,
}: HeadOpts) {
  const url = `${BASE_URL}${path}`;
  const img = image || DEFAULT_OG;
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    ...(keywords ? [{ name: "keywords", content: keywords }] : []),
    ...(noindex ? [{ name: "robots", content: "noindex,nofollow" }] : [{ name: "robots", content: "index,follow" }]),
    // Open Graph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { property: "og:image:alt", content: title },
    { property: "og:site_name", content: SITE.fullName },
    { property: "og:locale", content: "en_IN" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img },
    { name: "twitter:image:alt", content: title },
  ];
  const links = [{ rel: "canonical", href: url }];
  return { meta, links };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${BASE_URL}${it.path}`,
    })),
  };
}
