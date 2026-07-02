import type { ReactNode } from "react";

type Tone = "brand" | "accent" | "success";

const toneVars: Record<Tone, string> = {
  brand: "",
  // Yellow + Black (skills, experience, education, testimonials)
  accent:
    "[--brand:oklch(0.86_0.17_92)] [--brand-2:oklch(0.78_0.19_70)] [--brand-foreground:oklch(0.12_0.01_260)]",
  // Green + Black (contact)
  success:
    "[--brand:oklch(0.72_0.19_150)] [--brand-2:oklch(0.82_0.17_170)] [--brand-foreground:oklch(0.12_0.01_260)]",
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  tone = "brand",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: Tone;
}) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${toneVars[tone]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {(eyebrow || title || subtitle) && (
          <header className="scroll-reveal mb-14 max-w-3xl">
            {eyebrow && (
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                <span className="inline-block h-px w-8 bg-gradient-brand" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  tone = "brand",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div className={`relative pt-36 pb-10 sm:pt-44 ${toneVars[tone]}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl scroll-reveal">
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              <span className="inline-block h-px w-8 bg-gradient-brand" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-pretty text-lg text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
