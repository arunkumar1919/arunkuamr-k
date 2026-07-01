import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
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
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div className="relative pt-36 pb-10 sm:pt-44">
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
