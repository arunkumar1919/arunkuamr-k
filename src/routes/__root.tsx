import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BrandThemeProvider } from "@/lib/brand-theme";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollRevealMount } from "@/components/scroll-reveal";
import { CursorGlow } from "@/components/cursor-glow";
import { FloatingContact } from "@/components/floating-contact";
import { OwnerPortalButton } from "@/components/owner-portal-button";
import { LoadingScreen } from "@/components/loading-screen";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="text-gradient-brand text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This route drifted off the blueprint.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="magnetic-btn inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-2 text-sm font-medium"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="magnetic-btn inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-2 text-sm font-medium"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-2 text-sm font-medium hover:bg-white/5"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Arunkumar K — Civil Engineer · Architectural Designer · Graphic Designer" },
      {
        name: "description",
        content:
          "Engineering Precision. Creative Expression. Portfolio of Arunkumar K — civil engineering, architectural design, and graphic design.",
      },
      { name: "author", content: "Arunkumar K" },
      { name: "theme-color", content: "#0a0a0f" },
      { property: "og:title", content: "Arunkumar K — Civil Engineer · Architectural Designer · Graphic Designer" },
      { property: "og:description", content: "Engineering Precision. Creative Expression. Portfolio of Arunkumar K — civil engineering, architectural design, and graphic design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Arunkumar K — Civil Engineer · Architectural Designer · Graphic Designer" },
      { name: "description", content: "Engineering Precision. Creative Expression. Portfolio of Arunkumar K — civil engineering, architectural design, and graphic design." },
      { name: "twitter:description", content: "Engineering Precision. Creative Expression. Portfolio of Arunkumar K — civil engineering, architectural design, and graphic design." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/567b66c0-2d80-4bdf-ae27-380148623381" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/567b66c0-2d80-4bdf-ae27-380148623381" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isOwnerArea =
    location.pathname.startsWith("/owner") || location.pathname.startsWith("/dashboard");

  return (
    <QueryClientProvider client={queryClient}>
      <BrandThemeProvider>
        {!isOwnerArea && <LoadingScreen />}
        <ScrollProgress />
        <ScrollRevealMount />
        {!isOwnerArea && <CursorGlow />}
        {!isOwnerArea && <SiteHeader />}
        <main className="relative z-10 min-h-screen">
          <Outlet />
        </main>
        {!isOwnerArea && <FloatingContact />}
        {!isOwnerArea && <OwnerPortalButton />}
        {!isOwnerArea && <SiteFooter />}
        <Toaster position="top-center" theme="dark" richColors closeButton />
      </BrandThemeProvider>
    </QueryClientProvider>
  );
}
