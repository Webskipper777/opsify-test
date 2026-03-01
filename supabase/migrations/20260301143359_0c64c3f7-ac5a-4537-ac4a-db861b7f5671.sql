
CREATE TABLE public.settings_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  settings_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  label text
);

ALTER TABLE public.settings_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage settings versions"
ON public.settings_versions
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));
