
-- 1. Storage: remove public read of projects bucket. App uses signed URLs which bypass RLS.
DROP POLICY IF EXISTS "public read projects bucket" ON storage.objects;

-- Allow owner to read (needed to create signed URLs from dashboard)
CREATE POLICY "owner read projects" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'projects' AND public.has_role(auth.uid(), 'owner'));

-- 2. Lock down trigger helper — never needs to be called by API roles.
REVOKE EXECUTE ON FUNCTION public.tg_updated_at() FROM PUBLIC, anon, authenticated;

-- 3. Tighten has_role: only authenticated role needs it (RLS policies referencing it
-- from anon short-circuit on is_published/is_approved checks before reaching the call).
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

-- 4. Contact form: add basic email format validation on top of existing length checks.
DROP POLICY IF EXISTS "anyone can submit contact" ON public.contact_messages;
CREATE POLICY "anyone can submit contact" ON public.contact_messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(trim(name)) BETWEEN 1 AND 120
    AND length(trim(email)) BETWEEN 3 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND length(trim(message)) BETWEEN 1 AND 4000
    AND (phone IS NULL OR length(trim(phone)) <= 40)
    AND (subject IS NULL OR length(trim(subject)) <= 200)
  );
