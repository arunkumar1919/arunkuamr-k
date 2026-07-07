import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAchievements, useAllReviews, useContactMessages, useEducationItems, useEngineeringProjects, useGraphicProjects, type Achievement, type EducationItem, type EngineeringProject, type GraphicProject } from "@/lib/data";
import { uploadProjectFile, deleteProjectFileByUrl } from "@/lib/storage";
import {
  ENGINEERING_CATEGORIES,
  ENGINEERING_SOFTWARE,
  GRAPHIC_CATEGORIES,
  GRAPHIC_SOFTWARE,
} from "@/lib/site-config";
import { Check, LogOut, Mail, Plus, Star, Trash2, Upload, X } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Dashboard" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Owner-only content management dashboard." },
    ],
  }),
});


type Tab = "engineering" | "graphic" | "education" | "achievements" | "reviews" | "messages";

function Dashboard() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("engineering");

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        nav({ to: "/owner" });
        return;
      }
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id)
        .eq("role", "owner")
        .maybeSingle();
      if (!roleRow) {
        await supabase.auth.signOut();
        toast.error("This account is not authorized.");
        nav({ to: "/owner" });
        return;
      }
      setReady(true);
    })();
  }, [nav]);


  if (!ready) return <div className="pt-40 text-center text-sm text-muted-foreground">Loading…</div>;

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/owner" });
  }

  return (
    <div className="min-h-screen pt-10 pb-20">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 top-10 h-[420px] w-[420px] rounded-full bg-gradient-brand opacity-15 blur-[120px] float-slow" />
        <div className="absolute right-0 bottom-10 h-[420px] w-[420px] rounded-full opacity-15 blur-[120px] float-slow"
          style={{ background: "radial-gradient(circle, var(--brand-2), transparent 60%)", animationDelay: "-4s" }} />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="min-w-0">
            <h1 className="font-display text-2xl truncate">Owner Dashboard</h1>
            <p className="text-xs text-muted-foreground">Manage portfolio content, reviews, and inbox.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link to="/" className="rounded-full border border-white/10 px-4 py-2 text-xs hover:bg-white/5">View site</Link>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs hover:bg-white/5">
              <LogOut size={12} /> Sign out
            </button>
          </div>
        </header>

        <DashboardOverview onTab={setTab} />

        <div className="mt-10 mb-6 flex flex-wrap gap-2">
          {(["engineering","graphic","education","achievements","reviews","messages"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-1.5 text-xs capitalize transition-all ${tab === t ? "border-transparent bg-gradient-brand text-brand-foreground shadow-lg" : "border-white/10 text-muted-foreground hover:bg-white/5"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "engineering" && <ProjectsPanel kind="engineering" />}
        {tab === "graphic" && <ProjectsPanel kind="graphic" />}
        {tab === "education" && <EducationPanel />}
        {tab === "achievements" && <AchievementsPanel />}
        {tab === "reviews" && <ReviewsPanel />}
        {tab === "messages" && <MessagesPanel />}
      </div>
    </div>
  );
}

function DashboardOverview({ onTab }: { onTab: (t: Tab) => void }) {
  const engQ = useEngineeringProjects(false);
  const gfxQ = useGraphicProjects(false);
  const revQ = useAllReviews();
  const msgQ = useContactMessages();

  const eng = engQ.data ?? [];
  const gfx = gfxQ.data ?? [];
  const rev = revQ.data ?? [];
  const msg = msgQ.data ?? [];
  const pendingRev = rev.filter((r) => !r.is_approved).length;
  const unreadMsg = msg.filter((m) => !m.is_read).length;

  const stats = [
    { k: "Engineering projects", v: eng.length, sub: `${eng.filter((p) => p.is_published).length} published` },
    { k: "Graphic projects", v: gfx.length, sub: `${gfx.filter((p) => p.is_published).length} published` },
    { k: "Reviews", v: rev.length, sub: pendingRev ? `${pendingRev} pending` : "All reviewed" },
    { k: "Messages", v: msg.length, sub: unreadMsg ? `${unreadMsg} unread` : "Inbox clear" },
  ];

  const recentUploads = [...eng, ...gfx]
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.k} className="glass hover-lift rounded-3xl p-5" style={{ animationDelay: `${i * 80}ms` }}>
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{s.k}</p>
            <p className="mt-2 font-display text-3xl text-gradient-brand">{s.v}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass rounded-3xl p-5 lg:col-span-1">
          <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Quick actions</p>
          <div className="flex flex-col gap-2">
            <button onClick={() => onTab("engineering")} className="rounded-2xl border border-white/10 px-4 py-2.5 text-left text-sm hover:bg-white/5">+ New engineering project</button>
            <button onClick={() => onTab("graphic")} className="rounded-2xl border border-white/10 px-4 py-2.5 text-left text-sm hover:bg-white/5">+ New graphic project</button>
            <button onClick={() => onTab("reviews")} className="rounded-2xl border border-white/10 px-4 py-2.5 text-left text-sm hover:bg-white/5">Moderate reviews {pendingRev ? `(${pendingRev})` : ""}</button>
            <button onClick={() => onTab("messages")} className="rounded-2xl border border-white/10 px-4 py-2.5 text-left text-sm hover:bg-white/5">Read messages {unreadMsg ? `(${unreadMsg})` : ""}</button>
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Recent uploads</p>
          {recentUploads.length === 0 ? (
            <p className="text-xs text-muted-foreground">No uploads yet.</p>
          ) : (
            <ul className="space-y-2">
              {recentUploads.map((p) => (
                <li key={p.id} className="flex items-center gap-3 text-sm">
                  {p.thumbnail_url || p.cover_url ? (
                    <img src={(p.thumbnail_url || p.cover_url) as string} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  ) : (
                    <span className="h-10 w-10 rounded-lg bg-white/5" />
                  )}
                  <span className="min-w-0 flex-1 truncate">{p.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="glass rounded-3xl p-5">
          <p className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>Recent messages</span>
            <span className="normal-case tracking-normal text-muted-foreground">{unreadMsg} unread</span>
          </p>
          {msg.length === 0 ? (
            <p className="text-xs text-muted-foreground">No messages yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {msg.slice(0, 4).map((m) => (
                <li key={m.id} className="flex items-center gap-2">
                  <Mail size={12} className={m.is_read ? "text-muted-foreground" : "text-[color:var(--brand)]"} />
                  <span className="truncate">{m.name} — <span className="text-muted-foreground">{m.subject || m.message.slice(0, 40)}</span></span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectsPanel({ kind }: { kind: "engineering" | "graphic" }) {
  const engQ = useEngineeringProjects(false);
  const gfxQ = useGraphicProjects(false);
  const q = kind === "engineering" ? engQ : gfxQ;
  const table = kind === "engineering" ? "engineering_projects" : "graphic_projects";
  const qc = useQueryClient();
  const [editing, setEditing] = useState<EngineeringProject | GraphicProject | null>(null);
  const [creating, setCreating] = useState(false);

  async function remove(p: EngineeringProject | GraphicProject) {
    if (!confirm(`Delete "${p.title}"?`)) return;
    await deleteProjectFileByUrl(p.cover_url);
    await deleteProjectFileByUrl(p.thumbnail_url);
    await deleteProjectFileByUrl(p.before_url);
    await deleteProjectFileByUrl(p.after_url);
    for (const u of p.gallery_urls ?? []) await deleteProjectFileByUrl(u);
    const { error } = await supabase.from(table).delete().eq("id", p.id);
    if (error) toast.error(error.message); else toast.success("Deleted");
    qc.invalidateQueries({ queryKey: [table] });
  }

  async function togglePublish(p: EngineeringProject | GraphicProject) {
    const { error } = await supabase.from(table).update({ is_published: !p.is_published }).eq("id", p.id);
    if (error) toast.error(error.message);
    qc.invalidateQueries({ queryKey: [table] });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold text-brand-foreground">
          <Plus size={12} /> New project
        </button>
      </div>
      {q.isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <div className="grid gap-3">
          {(q.data ?? []).map((p) => (
            <div key={p.id} className="glass flex flex-wrap items-center gap-4 rounded-2xl p-3">
              <div className="h-14 w-20 overflow-hidden rounded-xl bg-white/5">
                {p.cover_url && <img src={p.cover_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.title}</p>
                <p className="text-xs text-muted-foreground">{p.category} · {p.is_published ? "Published" : "Draft"}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => togglePublish(p)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs">{p.is_published ? "Unpublish" : "Publish"}</button>
                <button onClick={() => setEditing(p)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs">Edit</button>
                <button onClick={() => remove(p)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-red-300"><Trash2 size={12} /></button>
              </div>
            </div>
          ))}
          {(q.data ?? []).length === 0 && <p className="text-sm text-muted-foreground">No projects yet.</p>}
        </div>
      )}
      {(editing || creating) && (
        <ProjectEditor
          kind={kind}
          project={editing}
          onClose={() => { setEditing(null); setCreating(false); qc.invalidateQueries({ queryKey: [table] }); }}
        />
      )}
    </div>
  );
}

function ProjectEditor({ kind, project, onClose }: { kind: "engineering" | "graphic"; project: EngineeringProject | GraphicProject | null; onClose: () => void }) {
  const table = kind === "engineering" ? "engineering_projects" : "graphic_projects";
  const folder = kind;
  const categories = kind === "engineering" ? ENGINEERING_CATEGORIES : GRAPHIC_CATEGORIES;
  const softwareOptions = kind === "engineering" ? ENGINEERING_SOFTWARE : GRAPHIC_SOFTWARE;
  const GALLERY_MAX = 10;

  const [f, setF] = useState({
    title: project?.title ?? "",
    category: project?.category ?? categories[0],
    description: project?.description ?? "",
    client: project?.client ?? "",
    duration: project?.duration ?? "",
    software_used: (project?.software_used ?? []) as string[],
    cover_url: project?.cover_url ?? "",
    thumbnail_url: project?.thumbnail_url ?? "",
    before_url: project?.before_url ?? "",
    after_url: project?.after_url ?? "",
    gallery_urls: project?.gallery_urls ?? [],
    is_published: project?.is_published ?? true,
    sort_order: project?.sort_order ?? 0,
  });
  const [busy, setBusy] = useState(false);

  async function upload(field: "cover_url" | "thumbnail_url" | "before_url" | "after_url", file: File) {
    const { signedUrl } = await uploadProjectFile(file, folder);
    setF((prev) => ({ ...prev, [field]: signedUrl }));
  }
  async function uploadGallery(files: FileList) {
    const remaining = GALLERY_MAX - f.gallery_urls.length;
    if (remaining <= 0) return toast.error(`Gallery limit reached (${GALLERY_MAX}).`);
    const arr = Array.from(files).slice(0, remaining);
    const uploaded: string[] = [];
    for (const file of arr) {
      const { signedUrl } = await uploadProjectFile(file, folder);
      uploaded.push(signedUrl);
    }
    setF((prev) => ({ ...prev, gallery_urls: [...prev.gallery_urls, ...uploaded] }));
    if (files.length > remaining) toast.message(`Only ${remaining} added — gallery capped at ${GALLERY_MAX}.`);
  }

  function toggleSoftware(name: string) {
    setF((prev) => ({
      ...prev,
      software_used: prev.software_used.includes(name)
        ? prev.software_used.filter((s) => s !== name)
        : [...prev.software_used, name],
    }));
  }

  async function save(publish?: boolean) {
    setBusy(true);
    const payload = {
      title: f.title, category: f.category, description: f.description || null,
      client: f.client || null, duration: f.duration || null,
      software_used: f.software_used,
      cover_url: f.cover_url || null, thumbnail_url: f.thumbnail_url || f.cover_url || null,
      before_url: f.before_url || null, after_url: f.after_url || null,
      gallery_urls: f.gallery_urls,
      is_published: publish ?? f.is_published,
      sort_order: f.sort_order,
    };
    const res = project
      ? await supabase.from(table).update(payload).eq("id", project.id)
      : await supabase.from(table).insert(payload);
    setBusy(false);
    if (res.error) return toast.error(res.error.message);
    toast.success(publish === false ? "Draft saved" : publish === true ? "Published" : "Saved");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur">
      <div className="glass-strong max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl">{project ? "Edit" : "New"} project</h3>
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {kind === "engineering" ? "Engineering" : "Graphic Design"}
            </p>
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10"><X size={14} /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Project title" value={f.title} onChange={(v) => setF({ ...f, title: v })} />
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Category</label>
            <select
              value={f.category}
              onChange={(e) => setF({ ...f, category: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm outline-none focus:border-white/25"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-black">{c}</option>
              ))}
            </select>
          </div>
          <Input label="Client (optional)" value={f.client} onChange={(v) => setF({ ...f, client: v })} />
          <Input label="Duration" value={f.duration} onChange={(v) => setF({ ...f, duration: v })} />
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Software used</label>
            <div className="flex flex-wrap gap-2">
              {softwareOptions.map((s) => {
                const active = f.software_used.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSoftware(s)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-all ${active ? "border-transparent bg-gradient-brand text-brand-foreground shadow" : "border-white/10 text-muted-foreground hover:bg-white/5"}`}
                  >
                    {active && <Check size={11} className="mr-1 inline" />}
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Description</label>
            <textarea rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <FileUpload label="Thumbnail (grid preview)" url={f.thumbnail_url} onFile={(file) => upload("thumbnail_url", file)} onClear={() => setF({ ...f, thumbnail_url: "" })} />
          <FileUpload label="Cover image" url={f.cover_url} onFile={(file) => upload("cover_url", file)} onClear={() => setF({ ...f, cover_url: "" })} />
          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
            <FileUpload label="Before image (optional)" url={f.before_url} onFile={(file) => upload("before_url", file)} onClear={() => setF({ ...f, before_url: "" })} />
            <FileUpload label="After image (optional)" url={f.after_url} onFile={(file) => upload("after_url", file)} onClear={() => setF({ ...f, after_url: "" })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span>Gallery images</span>
              <span className="normal-case tracking-normal">{f.gallery_urls.length}/{GALLERY_MAX}</span>
            </label>
            <label className={`glass flex items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 py-6 text-xs text-muted-foreground ${f.gallery_urls.length >= GALLERY_MAX ? "opacity-50" : "cursor-pointer hover:text-foreground"}`}>
              <Upload size={14} /> Add gallery images (max {GALLERY_MAX})
              <input type="file" accept="image/*" multiple hidden disabled={f.gallery_urls.length >= GALLERY_MAX} onChange={(e) => e.target.files && uploadGallery(e.target.files)} />
            </label>
            {f.gallery_urls.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {f.gallery_urls.map((u, i) => (
                  <div key={u + i} className="relative aspect-square overflow-hidden rounded-xl">
                    <img src={u} alt="" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setF({ ...f, gallery_urls: f.gallery_urls.filter((_, j) => j !== i) })} className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white"><X size={10} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="sm:col-span-2 flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={f.is_published} onChange={(e) => setF({ ...f, is_published: e.target.checked })} /> Published
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              Sort order
              <input type="number" value={f.sort_order} onChange={(e) => setF({ ...f, sort_order: Number(e.target.value) })} className="w-20 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-sm" />
            </label>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-xs">Cancel</button>
          <button onClick={() => save(false)} disabled={busy} className="rounded-full border border-white/10 px-5 py-2 text-xs disabled:opacity-60">Save draft</button>
          <button onClick={() => save()} disabled={busy} className="rounded-full border border-white/10 px-5 py-2 text-xs disabled:opacity-60">Save</button>
          <button onClick={() => save(true)} disabled={busy} className="rounded-full bg-gradient-brand px-5 py-2 text-xs font-semibold text-brand-foreground disabled:opacity-60">
            {busy ? "Saving…" : "Publish"}
          </button>
        </div>
      </div>
    </div>
  );
}


function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none focus:border-white/25" />
    </div>
  );
}

function FileUpload({ label, url, onFile, onClear }: { label: string; url: string; onFile: (f: File) => void | Promise<void>; onClear: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      {url ? (
        <div className="relative overflow-hidden rounded-2xl">
          <img src={url} alt="" className="h-32 w-full object-cover" />
          <button type="button" onClick={onClear} className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white"><X size={12} /></button>
        </div>
      ) : (
        <label className="glass flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 py-8 text-xs text-muted-foreground hover:text-foreground">
          <Upload size={14} /> {busy ? "Uploading…" : "Upload image"}
          <input type="file" accept="image/*" hidden onChange={async (e) => {
            const file = e.target.files?.[0]; if (!file) return;
            setBusy(true); try { await onFile(file); } finally { setBusy(false); }
          }} />
        </label>
      )}
    </div>
  );
}

function ReviewsPanel() {
  const q = useAllReviews();
  const qc = useQueryClient();
  async function approve(id: string, val: boolean) {
    const { error } = await supabase.from("reviews").update({ is_approved: val }).eq("id", id);
    if (error) toast.error(error.message); else qc.invalidateQueries({ queryKey: ["reviews"] });
  }
  async function remove(id: string) {
    if (!confirm("Delete review?")) return;
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) toast.error(error.message); else qc.invalidateQueries({ queryKey: ["reviews"] });
  }
  return (
    <div className="grid gap-3">
      {(q.data ?? []).map((r) => (
        <div key={r.id} className="glass rounded-2xl p-4">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{r.name}</p>
              <div className="mt-0.5 flex gap-0.5 text-[oklch(0.82_0.16_80)]">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={12} fill="currentColor" strokeWidth={0} />)}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => approve(r.id, !r.is_approved)} className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs ${r.is_approved ? "border-emerald-500/40 text-emerald-300" : "border-white/10"}`}>
                <Check size={12} /> {r.is_approved ? "Approved" : "Approve"}
              </button>
              <button onClick={() => remove(r.id)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-red-300"><Trash2 size={12} /></button>
            </div>
          </div>
          <p className="text-sm text-foreground/85">{r.review}</p>
        </div>
      ))}
      {(q.data ?? []).length === 0 && <p className="text-sm text-muted-foreground">No reviews yet.</p>}
    </div>
  );
}

function MessagesPanel() {
  const q = useContactMessages();
  const qc = useQueryClient();
  async function markRead(id: string, val: boolean) {
    const { error } = await supabase.from("contact_messages").update({ is_read: val }).eq("id", id);
    if (error) toast.error(error.message); else qc.invalidateQueries({ queryKey: ["contact_messages"] });
  }
  async function remove(id: string) {
    if (!confirm("Delete message?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) toast.error(error.message); else qc.invalidateQueries({ queryKey: ["contact_messages"] });
  }
  return (
    <div className="grid gap-3">
      {(q.data ?? []).map((m) => (
        <div key={m.id} className={`glass rounded-2xl p-4 ${!m.is_read ? "ring-1 ring-white/10" : ""}`}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-medium">{m.name} <span className="text-muted-foreground">· {m.email}</span></p>
              {m.subject && <p className="text-xs text-muted-foreground">{m.subject}</p>}
            </div>
            <div className="flex gap-2">
              <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs"><Mail size={12} /> Reply</a>
              <button onClick={() => markRead(m.id, !m.is_read)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs">{m.is_read ? "Mark unread" : "Mark read"}</button>
              <button onClick={() => remove(m.id)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-red-300"><Trash2 size={12} /></button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm text-foreground/85">{m.message}</p>
          {m.phone && <p className="mt-2 text-xs text-muted-foreground">Phone: {m.phone}</p>}
        </div>
      ))}
      {(q.data ?? []).length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
    </div>
  );
}

// ============================================================
// EDUCATION MANAGEMENT
// ============================================================
function EducationPanel() {
  const q = useEducationItems(false);
  const qc = useQueryClient();
  const [editing, setEditing] = useState<EducationItem | null>(null);
  const [creating, setCreating] = useState(false);

  async function remove(e: EducationItem) {
    if (!confirm(`Delete "${e.degree}"?`)) return;
    await deleteProjectFileByUrl(e.certificate_url);
    const { error } = await supabase.from("education_items").delete().eq("id", e.id);
    if (error) toast.error(error.message); else toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["education_items"] });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold text-brand-foreground">
          <Plus size={12} /> Add education
        </button>
      </div>
      {q.isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <div className="grid gap-3">
          {(q.data ?? []).map((e) => (
            <div key={e.id} className="glass flex flex-wrap items-center gap-4 rounded-2xl p-3">
              <div className="h-14 w-20 overflow-hidden rounded-xl bg-white/5">
                {e.certificate_url && <img src={e.certificate_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{e.degree}</p>
                <p className="text-xs text-muted-foreground">{e.college} · {e.duration || "—"}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(e)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs">Edit</button>
                <button onClick={() => remove(e)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-red-300"><Trash2 size={12} /></button>
              </div>
            </div>
          ))}
          {(q.data ?? []).length === 0 && <p className="text-sm text-muted-foreground">No education entries yet.</p>}
        </div>
      )}
      {(editing || creating) && (
        <EducationEditor item={editing} onClose={() => { setEditing(null); setCreating(false); qc.invalidateQueries({ queryKey: ["education_items"] }); }} />
      )}
    </div>
  );
}

function EducationEditor({ item, onClose }: { item: EducationItem | null; onClose: () => void }) {
  const [f, setF] = useState({
    college: item?.college ?? "",
    degree: item?.degree ?? "",
    duration: item?.duration ?? "",
    description: item?.description ?? "",
    certificates: (item?.certificates ?? []) as string[],
    certificate_url: item?.certificate_url ?? "",
    sort_order: item?.sort_order ?? 0,
    is_published: item?.is_published ?? true,
  });
  const [certInput, setCertInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(file: File) {
    const { signedUrl } = await uploadProjectFile(file, "education");
    setF((prev) => ({ ...prev, certificate_url: signedUrl }));
  }
  async function save() {
    setBusy(true);
    const payload = {
      college: f.college, degree: f.degree,
      duration: f.duration || null, description: f.description || null,
      certificates: f.certificates, certificate_url: f.certificate_url || null,
      sort_order: f.sort_order, is_published: f.is_published,
    };
    const res = item
      ? await supabase.from("education_items").update(payload).eq("id", item.id)
      : await supabase.from("education_items").insert(payload);
    setBusy(false);
    if (res.error) return toast.error(res.error.message);
    toast.success("Saved");
    onClose();
  }
  function addCert() {
    const v = certInput.trim();
    if (!v) return;
    setF({ ...f, certificates: [...f.certificates, v] });
    setCertInput("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur">
      <div className="glass-strong max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-xl">{item ? "Edit" : "Add"} education</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10"><X size={14} /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="College" value={f.college} onChange={(v) => setF({ ...f, college: v })} />
          <Input label="Degree" value={f.degree} onChange={(v) => setF({ ...f, degree: v })} />
          <Input label="Duration" value={f.duration} onChange={(v) => setF({ ...f, duration: v })} />
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Description</label>
            <textarea rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Certificates</label>
            <div className="mb-2 flex flex-wrap gap-2">
              {f.certificates.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs">
                  {c}
                  <button type="button" onClick={() => setF({ ...f, certificates: f.certificates.filter((_, j) => j !== i) })}><X size={10} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={certInput} onChange={(e) => setCertInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCert())} placeholder="Add certificate name" className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm outline-none focus:border-white/25" />
              <button type="button" onClick={addCert} className="rounded-full border border-white/10 px-4 py-2 text-xs">Add</button>
            </div>
          </div>
          <div className="sm:col-span-2">
            <FileUpload label="Certificate image (optional)" url={f.certificate_url} onFile={upload} onClear={() => setF({ ...f, certificate_url: "" })} />
          </div>
          <div className="sm:col-span-2 flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={f.is_published} onChange={(e) => setF({ ...f, is_published: e.target.checked })} /> Published
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              Sort order
              <input type="number" value={f.sort_order} onChange={(e) => setF({ ...f, sort_order: Number(e.target.value) })} className="w-20 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-sm" />
            </label>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-xs">Cancel</button>
          <button onClick={save} disabled={busy || !f.college || !f.degree} className="rounded-full bg-gradient-brand px-5 py-2 text-xs font-semibold text-brand-foreground disabled:opacity-60">
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ACHIEVEMENTS MANAGEMENT
// ============================================================
function AchievementsPanel() {
  const q = useAchievements(false);
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [creating, setCreating] = useState(false);

  async function remove(a: Achievement) {
    if (!confirm(`Delete "${a.title}"?`)) return;
    await deleteProjectFileByUrl(a.thumbnail_url);
    await deleteProjectFileByUrl(a.certificate_url);
    for (const u of a.gallery_urls ?? []) await deleteProjectFileByUrl(u);
    for (const u of a.document_urls ?? []) await deleteProjectFileByUrl(u);
    const { error } = await supabase.from("achievements").delete().eq("id", a.id);
    if (error) toast.error(error.message); else toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["achievements"] });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold text-brand-foreground">
          <Plus size={12} /> Add achievement
        </button>
      </div>
      {q.isLoading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
        <div className="grid gap-3">
          {(q.data ?? []).map((a) => (
            <div key={a.id} className="glass flex flex-wrap items-center gap-4 rounded-2xl p-3">
              <div className="h-14 w-20 overflow-hidden rounded-xl bg-white/5">
                {a.thumbnail_url && <img src={a.thumbnail_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.event || "—"} · {a.position || "—"}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(a)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs">Edit</button>
                <button onClick={() => remove(a)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-red-300"><Trash2 size={12} /></button>
              </div>
            </div>
          ))}
          {(q.data ?? []).length === 0 && <p className="text-sm text-muted-foreground">No achievements yet.</p>}
        </div>
      )}
      {(editing || creating) && (
        <AchievementEditor item={editing} onClose={() => { setEditing(null); setCreating(false); qc.invalidateQueries({ queryKey: ["achievements"] }); }} />
      )}
    </div>
  );
}

function AchievementEditor({ item, onClose }: { item: Achievement | null; onClose: () => void }) {
  const [f, setF] = useState({
    title: item?.title ?? "",
    event: item?.event ?? "",
    position: item?.position ?? "",
    description: item?.description ?? "",
    achieved_on: item?.achieved_on ?? "",
    thumbnail_url: item?.thumbnail_url ?? "",
    certificate_url: item?.certificate_url ?? "",
    gallery_urls: (item?.gallery_urls ?? []) as string[],
    document_urls: (item?.document_urls ?? []) as string[],
    sort_order: item?.sort_order ?? 0,
    is_published: item?.is_published ?? true,
  });
  const [busy, setBusy] = useState(false);

  async function upload(field: "thumbnail_url" | "certificate_url", file: File) {
    const { signedUrl } = await uploadProjectFile(file, "achievements");
    setF((prev) => ({ ...prev, [field]: signedUrl }));
  }
  async function uploadList(field: "gallery_urls" | "document_urls", files: FileList) {
    const arr = Array.from(files);
    const uploaded: string[] = [];
    for (const file of arr) {
      const { signedUrl } = await uploadProjectFile(file, "achievements");
      uploaded.push(signedUrl);
    }
    setF((prev) => ({ ...prev, [field]: [...prev[field], ...uploaded] }));
  }
  async function save() {
    setBusy(true);
    const payload = {
      title: f.title, event: f.event || null, position: f.position || null,
      description: f.description || null, achieved_on: f.achieved_on || null,
      thumbnail_url: f.thumbnail_url || null, certificate_url: f.certificate_url || null,
      gallery_urls: f.gallery_urls, document_urls: f.document_urls,
      sort_order: f.sort_order, is_published: f.is_published,
    };
    const res = item
      ? await supabase.from("achievements").update(payload).eq("id", item.id)
      : await supabase.from("achievements").insert(payload);
    setBusy(false);
    if (res.error) return toast.error(res.error.message);
    toast.success("Saved");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur">
      <div className="glass-strong max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-xl">{item ? "Edit" : "Add"} achievement</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10"><X size={14} /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Achievement title" value={f.title} onChange={(v) => setF({ ...f, title: v })} />
          <Input label="Competition / Event" value={f.event} onChange={(v) => setF({ ...f, event: v })} />
          <Input label="Position" value={f.position} onChange={(v) => setF({ ...f, position: v })} />
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Date</label>
            <input type="date" value={f.achieved_on} onChange={(e) => setF({ ...f, achieved_on: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none focus:border-white/25" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Description</label>
            <textarea rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <FileUpload label="Thumbnail" url={f.thumbnail_url} onFile={(file) => upload("thumbnail_url", file)} onClear={() => setF({ ...f, thumbnail_url: "" })} />
          <FileUpload label="Certificate" url={f.certificate_url} onFile={(file) => upload("certificate_url", file)} onClear={() => setF({ ...f, certificate_url: "" })} />

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Gallery images ({f.gallery_urls.length})</label>
            <label className="glass flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 py-6 text-xs text-muted-foreground hover:text-foreground">
              <Upload size={14} /> Add gallery images
              <input type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files && uploadList("gallery_urls", e.target.files)} />
            </label>
            {f.gallery_urls.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {f.gallery_urls.map((u, i) => (
                  <div key={u + i} className="relative aspect-square overflow-hidden rounded-xl">
                    <img src={u} alt="" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setF({ ...f, gallery_urls: f.gallery_urls.filter((_, j) => j !== i) })} className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white"><X size={10} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Supporting documents ({f.document_urls.length})</label>
            <label className="glass flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 py-6 text-xs text-muted-foreground hover:text-foreground">
              <Upload size={14} /> Add documents (PDF, images)
              <input type="file" multiple hidden onChange={(e) => e.target.files && uploadList("document_urls", e.target.files)} />
            </label>
            {f.document_urls.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {f.document_urls.map((u, i) => (
                  <li key={u + i} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs">
                    <a href={u} target="_blank" rel="noreferrer" className="truncate hover:underline">Document {i + 1}</a>
                    <button type="button" onClick={() => setF({ ...f, document_urls: f.document_urls.filter((_, j) => j !== i) })}><X size={12} /></button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="sm:col-span-2 flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={f.is_published} onChange={(e) => setF({ ...f, is_published: e.target.checked })} /> Published
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              Sort order
              <input type="number" value={f.sort_order} onChange={(e) => setF({ ...f, sort_order: Number(e.target.value) })} className="w-20 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-sm" />
            </label>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-xs">Cancel</button>
          <button onClick={save} disabled={busy || !f.title} className="rounded-full bg-gradient-brand px-5 py-2 text-xs font-semibold text-brand-foreground disabled:opacity-60">
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
