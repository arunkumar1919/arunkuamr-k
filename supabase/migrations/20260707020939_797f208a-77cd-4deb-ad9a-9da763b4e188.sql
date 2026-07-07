
-- Split public SELECT policies so anon does NOT need EXECUTE on has_role().
-- Anon: sees only published/approved rows. Authenticated: sees published + owner-of-all.

-- engineering_projects
DROP POLICY IF EXISTS "public read published engineering" ON public.engineering_projects;
CREATE POLICY "anon read published engineering" ON public.engineering_projects
  FOR SELECT TO anon USING (is_published);
CREATE POLICY "auth read engineering" ON public.engineering_projects
  FOR SELECT TO authenticated USING (is_published OR public.has_role(auth.uid(), 'owner'::public.app_role));

-- graphic_projects
DROP POLICY IF EXISTS "public read published graphic" ON public.graphic_projects;
CREATE POLICY "anon read published graphic" ON public.graphic_projects
  FOR SELECT TO anon USING (is_published);
CREATE POLICY "auth read graphic" ON public.graphic_projects
  FOR SELECT TO authenticated USING (is_published OR public.has_role(auth.uid(), 'owner'::public.app_role));

-- achievements
DROP POLICY IF EXISTS "Published achievements visible to all" ON public.achievements;
CREATE POLICY "anon read published achievements" ON public.achievements
  FOR SELECT TO anon USING (is_published);
CREATE POLICY "auth read achievements" ON public.achievements
  FOR SELECT TO authenticated USING (is_published OR public.has_role(auth.uid(), 'owner'::public.app_role));

-- education_items
DROP POLICY IF EXISTS "Published education visible to all" ON public.education_items;
CREATE POLICY "anon read published education" ON public.education_items
  FOR SELECT TO anon USING (is_published);
CREATE POLICY "auth read education" ON public.education_items
  FOR SELECT TO authenticated USING (is_published OR public.has_role(auth.uid(), 'owner'::public.app_role));

-- reviews
DROP POLICY IF EXISTS "public read approved reviews" ON public.reviews;
CREATE POLICY "anon read approved reviews" ON public.reviews
  FOR SELECT TO anon USING (is_approved);
CREATE POLICY "auth read reviews" ON public.reviews
  FOR SELECT TO authenticated USING (is_approved OR public.has_role(auth.uid(), 'owner'::public.app_role));

-- Owner-manage policies for achievements/education were TO public (which includes anon);
-- Anon has no session so has_role() returns false, but the policy still tries to EXECUTE
-- the function. Restrict to authenticated so anon never evaluates has_role().
DROP POLICY IF EXISTS "Owners manage achievements" ON public.achievements;
CREATE POLICY "Owners manage achievements" ON public.achievements
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'owner'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'owner'::public.app_role));

DROP POLICY IF EXISTS "Owners manage education" ON public.education_items;
CREATE POLICY "Owners manage education" ON public.education_items
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'owner'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'owner'::public.app_role));

-- Confirm EXECUTE grants (idempotent). has_role is only reachable by authenticated;
-- anon never evaluates it now that no anon-facing policy references it.
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
