
CREATE TABLE public.education_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  college text NOT NULL,
  degree text NOT NULL,
  duration text,
  description text,
  certificates text[] NOT NULL DEFAULT '{}',
  certificate_url text,
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.education_items TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.education_items TO authenticated;
GRANT ALL ON public.education_items TO service_role;
ALTER TABLE public.education_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published education visible to all"
  ON public.education_items FOR SELECT
  USING (is_published = true OR public.has_role(auth.uid(), 'owner'));

CREATE POLICY "Owners manage education"
  ON public.education_items FOR ALL
  USING (public.has_role(auth.uid(), 'owner'))
  WITH CHECK (public.has_role(auth.uid(), 'owner'));

CREATE TRIGGER education_items_updated_at
  BEFORE UPDATE ON public.education_items
  FOR EACH ROW EXECUTE FUNCTION public.tg_updated_at();

CREATE TABLE public.achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  event text,
  position text,
  description text,
  achieved_on date,
  thumbnail_url text,
  certificate_url text,
  gallery_urls text[] NOT NULL DEFAULT '{}',
  document_urls text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.achievements TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.achievements TO authenticated;
GRANT ALL ON public.achievements TO service_role;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published achievements visible to all"
  ON public.achievements FOR SELECT
  USING (is_published = true OR public.has_role(auth.uid(), 'owner'));

CREATE POLICY "Owners manage achievements"
  ON public.achievements FOR ALL
  USING (public.has_role(auth.uid(), 'owner'))
  WITH CHECK (public.has_role(auth.uid(), 'owner'));

CREATE TRIGGER achievements_updated_at
  BEFORE UPDATE ON public.achievements
  FOR EACH ROW EXECUTE FUNCTION public.tg_updated_at();

INSERT INTO public.education_items (college, degree, duration, certificates, sort_order)
VALUES ('Saveetha Engineering College', 'B.E Civil Engineering', 'Expected 2027', ARRAY['AutoCAD','Revit'], 0);

INSERT INTO public.achievements (title, event, position, sort_order)
VALUES ('Finalist', 'Indian Design Week Competition', 'Finalist', 0);
