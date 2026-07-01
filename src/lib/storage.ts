import { supabase } from "@/integrations/supabase/client";

const BUCKET = "projects";
// 5 years — signed URLs stored in DB fields.
const SIGNED_TTL = 60 * 60 * 24 * 365 * 5;

export async function uploadProjectFile(
  file: File,
  folder: string
): Promise<{ path: string; signedUrl: string }> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const key = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(key, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type,
  });
  if (error) throw error;
  const { data, error: sErr } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(key, SIGNED_TTL);
  if (sErr) throw sErr;
  return { path: key, signedUrl: data.signedUrl };
}

export async function deleteProjectFileByUrl(url: string | null | undefined) {
  if (!url) return;
  // Signed URL looks like /storage/v1/object/sign/projects/<path>?token=...
  const match = url.match(/\/object\/sign\/projects\/([^?]+)/);
  if (!match) return;
  const path = decodeURIComponent(match[1]);
  await supabase.storage.from(BUCKET).remove([path]);
}
