import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// Beta auth.oauth namespace — local typed wrapper.
type OAuthDetails = {
  client?: { name?: string; client_uri?: string; redirect_uris?: string[] } | null;
  scopes?: string[] | null;
  redirect_url?: string | null;
  redirect_to?: string | null;
};
type OAuthResult<T> = { data: T | null; error: { message: string } | null };
type OAuthNS = {
  getAuthorizationDetails(id: string): Promise<OAuthResult<OAuthDetails>>;
  approveAuthorization(id: string): Promise<OAuthResult<{ redirect_url?: string; redirect_to?: string }>>;
  denyAuthorization(id: string): Promise<OAuthResult<{ redirect_url?: string; redirect_to?: string }>>;
};
function oauthApi(): OAuthNS {
  return (supabase.auth as unknown as { oauth: OAuthNS }).oauth;
}

function isSameOriginPath(p: string): boolean {
  return typeof p === "string" && p.startsWith("/") && !p.startsWith("//");
}

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({
    authorization_id: typeof s.authorization_id === "string" ? s.authorization_id : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("Missing authorization_id");
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      const next = location.pathname + location.searchStr;
      throw redirect({ to: "/owner", search: { next } as never });
    }
  },
  loader: async ({ location }) => {
    const authorizationId = new URLSearchParams(location.search).get("authorization_id")!;
    const { data, error } = await oauthApi().getAuthorizationDetails(authorizationId);
    if (error) throw new Error(error.message);
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) {
      if (typeof window !== "undefined") window.location.href = immediate;
      return data;
    }
    return data;
  },
  component: Consent,
  errorComponent: ({ error }) => (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="glass-strong max-w-md rounded-3xl p-8 text-sm">
        <h1 className="font-display text-lg mb-2">Authorization error</h1>
        <p className="text-muted-foreground">{String((error as Error)?.message ?? error)}</p>
      </div>
    </main>
  ),
});

function Consent() {
  const details = Route.useLoaderData() as OAuthDetails | null;
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function decide(approve: boolean) {
    setBusy(true);
    setError(null);
    const { data, error } = approve
      ? await oauthApi().approveAuthorization(authorization_id)
      : await oauthApi().denyAuthorization(authorization_id);
    if (error) {
      setBusy(false);
      setError(error.message);
      return;
    }
    const target = data?.redirect_url ?? data?.redirect_to;
    if (!target) {
      setBusy(false);
      setError("No redirect returned by the authorization server.");
      return;
    }
    window.location.href = target;
  }

  const clientName = details?.client?.name ?? "an application";
  const scopes = details?.scopes ?? [];

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="glass-strong w-full max-w-md rounded-3xl p-8 space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-brand-foreground">
            <ShieldCheck size={18} />
          </span>
          <div>
            <h1 className="font-display text-xl">Connect {clientName}</h1>
            <p className="text-xs text-muted-foreground">to your ARUNKUMAR K portfolio account</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          This lets <span className="text-foreground">{clientName}</span> call this app's tools as you.
          Your Row-Level Security still decides what data it can access.
        </p>

        {scopes.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
            <div className="mb-2 uppercase tracking-[0.2em] text-muted-foreground">Requested scopes</div>
            <ul className="space-y-1">
              {scopes.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <Lock size={12} className="opacity-60" /> {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && <p role="alert" className="text-xs text-red-400">{error}</p>}

        <div className="flex gap-3">
          <button
            disabled={busy}
            onClick={() => decide(false)}
            className="flex-1 rounded-full border border-white/15 px-6 py-3 text-sm hover:bg-white/5 disabled:opacity-60"
          >
            Deny
          </button>
          <button
            disabled={busy}
            onClick={() => decide(true)}
            className="flex-1 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground hover-lift disabled:opacity-60"
          >
            {busy ? "Working…" : "Approve"}
          </button>
        </div>
      </div>
    </main>
  );
}

// Keep the unused import from being trimmed by the linter when the layout changes.
void isSameOriginPath;
