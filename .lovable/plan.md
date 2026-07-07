
This is a big request — proposing to ship it in two focused slices so each can be reviewed cleanly.

## Slice 1 — SEO, social sharing, performance

### Head metadata (per route)
Give every route its own `head()` with a unique title, description, keywords, canonical, og:*, and twitter:card. Root keeps only sitewide defaults (charset, viewport, favicon, og:site_name, Person JSON-LD).

| Route | Title |
|---|---|
| `/` | ARUNKUMAR K — Civil Engineer, Architectural Designer & Graphic Designer |
| `/engineering` | Engineering Portfolio — ARUNKUMAR K |
| `/engineering/$id` | `{project title}` — Engineering — ARUNKUMAR K (from loader) |
| `/graphic-design` | Graphic Design Portfolio — ARUNKUMAR K |
| `/graphic-design/$id` | `{project title}` — Graphic Design — ARUNKUMAR K (from loader) |
| `/profile` | Professional Profile — ARUNKUMAR K |
| `/about` | About — ARUNKUMAR K |
| `/contact` | Contact — ARUNKUMAR K |
| `/testimonials` | Client Feedback — ARUNKUMAR K |
| `/owner` | Owner Login |
| `/dashboard` | Dashboard |

- Project detail routes will convert to loader-fed (`ensureQueryData`) so `head()` can pull `title`, `description`, and `thumbnail_url` as `og:image` / `twitter:image`.
- Add `robots: noindex,nofollow` on `/owner` and `/dashboard`.

### Structured data (JSON-LD)
- Root: `Person` + `WebSite` with `sameAs` social links.
- `/contact`: `ContactPoint`.
- Project detail routes: `CreativeWork` / `ImageObject` with breadcrumb.
- Portfolio index routes: `BreadcrumbList` + `CollectionPage`.

### Sitemap & robots
- New `src/routes/sitemap[.]xml.tsx` — server route that lists all public routes plus one entry per published engineering + graphic project.
- New `public/robots.txt` — allow all except `/owner`, `/dashboard`, `/admin`, `/settings`; reference sitemap URL.
- Google Search Console meta-tag placeholder in root head, ready to swap.

### Favicon
Only if the user provides a logo will I generate one — otherwise leave the current favicon (avoids inventing branding).

### Performance
- Add `loading="lazy"` and `decoding="async"` to every non-hero `<img>`; add `fetchpriority="high"` + preload link to the homepage LCP image.
- Convert project detail videos to `preload="none"` with a poster.
- Convert engineering/graphic list pages to paginated views (12 per page, "Load more" — infinite scroll not appropriate for SEO-crawlable content).
- React Query: raise `staleTime` on public lists to 5 min; keep dashboard at 0.
- Route-level code splitting is already automatic (TanStack). Verify by checking build output; no manual splitting unless there's a big offender.

**Not doing (would break current design or is impractical):**
- Full AVIF/WebP pipeline on user-uploaded images — Supabase Storage doesn't transform on the fly and adding a server-side sharp transform would need Cloudflare Image Resizing (paid) or a similar service. I'll add proper `loading`/`sizes`/`srcset` and lazy-loading, which is the meaningful win.
- I won't run Lighthouse in the sandbox; targets are aspirational.

---

## Slice 2 — Recycle Bin

### Database
Add nullable `deleted_at timestamptz` and `deleted_by uuid` columns to:
`engineering_projects`, `graphic_projects`, `achievements`, `education_items`, `reviews`.

- Update public SELECT policies to add `AND deleted_at IS NULL`.
- Owner delete policy stays; the dashboard's "Delete" button becomes an `UPDATE ... SET deleted_at=now(), deleted_by=auth.uid()` (soft delete).
- New `app_settings` table (single row) with `trash_retention_days int default 30` — configurable by owner from a new Settings tab.
- `pg_cron` job (daily) that hard-deletes rows where `deleted_at < now() - retention_days`. On hard delete, a trigger reads media URLs from the row and inserts them into a `pending_storage_cleanup` queue table.
- New server function `purgeStorageQueue` (owner-only) that the cron also invokes via `pg_net` to delete files from the `projects` bucket. Storage files aren't touched on soft-delete — restore keeps them intact.

### Dashboard
- New "Recycle Bin" tab (🗑 icon). Table view with thumbnail, name, type, deleted date, filters (type/date), search, sort.
- Row actions: **Restore** (`deleted_at = null`) and **Delete permanently** (confirm dialog → hard delete + storage cleanup for that item's files inline).
- Overview cards: Total in trash, Recently deleted (7d), Retention policy in effect.
- New "Settings" tab with retention selector (7/15/30/60/90).

### Not doing
- "Deleted by" will just show the owner's email since this is a single-owner app — no separate `deleted_by` display beyond that.
- "Storage saved" metric is not a meaningful number without tracking per-file bytes; will show "N files pending purge" instead.
- Images/videos/documents as standalone Recycle Bin entries — those don't exist as independent DB rows in the current schema (they're columns/arrays on a project). Deleting a project trashes all its media as a unit, which matches how they were created. If you want per-file trash for individual gallery images, that's a separate schema change — flag if needed.

---

## Technical details

- **Head/SEO:** all changes in route files' `head()`; loader-fed for dynamic routes using `context.queryClient.ensureQueryData(queryOptions)` so metadata is available at SSR.
- **Sitemap:** server route (not static) so new published projects appear automatically.
- **Soft delete migration:** additive columns + policy replacement; existing data unaffected. Cron uses `pg_cron` + `pg_net` calling a new `/api/public/hooks/purge-trash` server route authorized with the anon apikey header.
- **Storage cleanup:** hard delete parses signed URLs (already handled in `src/lib/storage.ts` via `deleteProjectFileByUrl`) and removes objects from the `projects` bucket.

## Order of work
1. Slice 1 (SEO + performance) — one turn.
2. Slice 2 (Recycle Bin + settings + cron) — one turn.

Reply **"go"** to build Slice 1, or tell me what to change.
