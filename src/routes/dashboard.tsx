import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAllReviews, useContactMessages, useEngineeringProjects, useGraphicProjects, type EngineeringProject, type GraphicProject } from "@/lib/data";
import { uploadProjectFile, deleteProjectFileByUrl } from "@/lib/storage";
import { Check, LogOut, Mail, Plus, Star, Trash2, Upload, X } from "lucide-react";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

type Tab = "engineering" | "graphic" | "reviews" | "messages";

function Dashboard() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("engineering");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) nav({ to: "/owner" });
      else setReady(true);
    });
  }, [nav]);

  if (!ready) return <div className="pt-40 text-center text-sm text-muted-foreground">Loading…</div>;

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/owner" });
  }

  return (
    <div className="min-h-screen pt-10 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl">Owner Dashboard</h1>
            <p className="text-xs text-muted-foreground">Manage portfolio content, reviews, and inbox.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/" className="rounded-full border border-white/10 px-4 py-2 text-xs">View site</Link>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs">
              <LogOut size={12} /> Sign out
            </button>
          </div>
        </header>

        <div className="mb-6 flex flex-wrap gap-2">
          {(["engineering","graphic","reviews","messages"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-1.5 text-xs capitalize ${tab === t ? "border-transparent bg-gradient-brand text-brand-foreground" : "border-white/10 text-muted-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "engineering" && <ProjectsPanel kind="engineering" />}
        {tab === "graphic" && <ProjectsPanel kind="graphic" />}
        {tab === "reviews" && <ReviewsPanel />}
        {tab === "messages" && <MessagesPanel />}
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
  const [f, setF] = useState({
    title: project?.title ?? "",
    category: project?.category ?? "",
    description: project?.description ?? "",
    client: project?.client ?? "",
    duration: project?.duration ?? "",
    software_used: (project?.software_used ?? []).join(", "),
    cover_url: project?.cover_url ?? "",
    before_url: project?.before_url ?? "",
    after_url: project?.after_url ?? "",
    gallery_urls: project?.gallery_urls ?? [],
    is_published: project?.is_published ?? true,
    sort_order: project?.sort_order ?? 0,
  });
  const [busy, setBusy] = useState(false);

  async function upload(field: "cover_url" | "before_url" | "after_url", file: File) {
    const { signedUrl } = await uploadProjectFile(file, folder);
    setF((prev) => ({ ...prev, [field]: signedUrl }));
  }
  async function uploadGallery(files: FileList) {
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const { signedUrl } = await uploadProjectFile(file, folder);
      uploaded.push(signedUrl);
    }
    setF((prev) => ({ ...prev, gallery_urls: [...prev.gallery_urls, ...uploaded] }));
  }

  async function save() {
    setBusy(true);
    const payload = {
      title: f.title, category: f.category, description: f.description || null,
      client: f.client || null, duration: f.duration || null,
      software_used: f.software_used.split(",").map((s) => s.trim()).filter(Boolean),
      cover_url: f.cover_url || null, thumbnail_url: f.cover_url || null,
      before_url: f.before_url || null, after_url: f.after_url || null,
      gallery_urls: f.gallery_urls, is_published: f.is_published, sort_order: f.sort_order,
    };
    const res = project
      ? await supabase.from(table).update(payload).eq("id", project.id)
      : await supabase.from(table).insert(payload);
    setBusy(false);
    if (res.error) return toast.error(res.error.message);
    toast.success("Saved");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur">
      <div className="glass-strong max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-xl">{project ? "Edit" : "New"} project</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10"><X size={14} /></button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Title" value={f.title} onChange={(v) => setF({ ...f, title: v })} />
          <Input label="Category" value={f.category} onChange={(v) => setF({ ...f, category: v })} />
          <Input label="Client" value={f.client} onChange={(v) => setF({ ...f, client: v })} />
          <Input label="Duration" value={f.duration} onChange={(v) => setF({ ...f, duration: v })} />
          <div className="sm:col-span-2">
            <Input label="Software used (comma-separated)" value={f.software_used} onChange={(v) => setF({ ...f, software_used: v })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Description</label>
            <textarea rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-white/25" />
          </div>
          <FileUpload label="Cover image" url={f.cover_url} onFile={(file) => upload("cover_url", file)} onClear={() => setF({ ...f, cover_url: "" })} />
          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
            <FileUpload label="Before image (optional)" url={f.before_url} onFile={(file) => upload("before_url", file)} onClear={() => setF({ ...f, before_url: "" })} />
            <FileUpload label="After image (optional)" url={f.after_url} onFile={(file) => upload("after_url", file)} onClear={() => setF({ ...f, after_url: "" })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">Gallery images</label>
            <label className="glass flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 py-6 text-xs text-muted-foreground hover:text-foreground">
              <Upload size={14} /> Add gallery images
              <input type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files && uploadGallery(e.target.files)} />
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
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-xs">Cancel</button>
          <button onClick={save} disabled={busy} className="rounded-full bg-gradient-brand px-5 py-2 text-xs font-semibold text-brand-foreground disabled:opacity-60">
            {busy ? "Saving…" : "Save"}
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
