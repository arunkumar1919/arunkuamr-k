import { Link } from "@tanstack/react-router";
import { useRef, type MouseEvent } from "react";
import { ImageIcon } from "lucide-react";

export interface ProjectCardData {
  id: string;
  title: string;
  category: string;
  cover_url: string | null;
  thumbnail_url?: string | null;
  description?: string | null;
  software_used?: string[] | null;
}

export function ProjectCard({
  project,
  hrefBase,
}: {
  project: ProjectCardData;
  hrefBase: "/engineering" | "/graphic-design";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const img = project.cover_url || project.thumbnail_url || null;

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  }

  return (
    <Link
      ref={ref}
      to={`${hrefBase}/$id` as "/engineering/$id"}
      params={{ id: project.id }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group tilt-card scroll-reveal relative block overflow-hidden rounded-3xl glass"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-2 text-muted-foreground">
            <ImageIcon size={32} />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--brand) 22%, transparent), transparent 55%)",
          }}
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="relative p-5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        )}
        {project.software_used && project.software_used.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.software_used.slice(0, 4).map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
