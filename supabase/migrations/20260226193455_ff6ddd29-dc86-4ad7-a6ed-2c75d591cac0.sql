
-- Create field_type enum
CREATE TYPE public.field_type AS ENUM ('text', 'email', 'phone', 'textarea', 'checkbox', 'multi_select', 'single_select');

-- site_settings table (single row)
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  favicon_url text,
  logo_url text,
  footer_logo_url text,
  footer_text text NOT NULL DEFAULT 'Simplifying your business operations through strategy and automation.',
  linkedin_url text NOT NULL DEFAULT 'https://www.linkedin.com/in/denys-fakhriian/',
  linkedin_visible boolean NOT NULL DEFAULT true,
  font_family text NOT NULL DEFAULT 'Inter',
  font_size_title text NOT NULL DEFAULT '2.25rem',
  font_size_subtitle text NOT NULL DEFAULT '1.125rem',
  font_size_normal text NOT NULL DEFAULT '1rem',
  font_size_small text NOT NULL DEFAULT '0.875rem',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- nav_items table
CREATE TABLE public.nav_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  anchor text NOT NULL,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  is_cta boolean NOT NULL DEFAULT false,
  cta_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.nav_items ENABLE ROW LEVEL SECURITY;

-- footer_nav_items table
CREATE TABLE public.footer_nav_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  anchor text NOT NULL,
  visible boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.footer_nav_items ENABLE ROW LEVEL SECURITY;

-- pages table
CREATE TABLE public.pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_name text NOT NULL,
  browser_title text NOT NULL,
  slug text NOT NULL UNIQUE,
  is_published boolean NOT NULL DEFAULT false,
  draft_content jsonb NOT NULL DEFAULT '[]'::jsonb,
  live_content jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;

-- form_fields table
CREATE TABLE public.form_fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  field_type public.field_type NOT NULL DEFAULT 'text',
  placeholder text,
  required boolean NOT NULL DEFAULT false,
  visible boolean NOT NULL DEFAULT true,
  options jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.form_fields ENABLE ROW LEVEL SECURITY;

-- form_submissions table
CREATE TABLE public.form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Storage bucket for site assets
INSERT INTO storage.buckets (id, name, public) VALUES ('site-assets', 'site-assets', true);

-- ============ RLS POLICIES ============

-- site_settings: public read, admin write
CREATE POLICY "Public can read site settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can update site settings" ON public.site_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert site settings" ON public.site_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- nav_items: public read, admin write
CREATE POLICY "Public can read nav items" ON public.nav_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can insert nav items" ON public.nav_items FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update nav items" ON public.nav_items FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete nav items" ON public.nav_items FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- footer_nav_items: public read, admin write
CREATE POLICY "Public can read footer nav items" ON public.footer_nav_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can insert footer nav items" ON public.footer_nav_items FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update footer nav items" ON public.footer_nav_items FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete footer nav items" ON public.footer_nav_items FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- pages: public read published, admin full access
CREATE POLICY "Public can read published pages" ON public.pages FOR SELECT TO anon, authenticated USING (is_published = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert pages" ON public.pages FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update pages" ON public.pages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete pages" ON public.pages FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- form_fields: public read, admin write
CREATE POLICY "Public can read form fields" ON public.form_fields FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can insert form fields" ON public.form_fields FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update form fields" ON public.form_fields FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete form fields" ON public.form_fields FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- form_submissions: public insert, admin read
CREATE POLICY "Public can submit forms" ON public.form_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can read submissions" ON public.form_submissions FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete submissions" ON public.form_submissions FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Storage policies for site-assets bucket
CREATE POLICY "Public can read site assets" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'site-assets');
CREATE POLICY "Admins can upload site assets" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'site-assets' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update site assets" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'site-assets' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete site assets" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'site-assets' AND public.has_role(auth.uid(), 'admin'));

-- ============ SEED DATA ============

-- Seed site_settings
INSERT INTO public.site_settings (footer_text, linkedin_url, linkedin_visible, font_family) VALUES (
  'Simplifying your business operations through strategy and automation.',
  'https://www.linkedin.com/in/denys-fakhriian/',
  true,
  'Inter'
);

-- Seed nav_items
INSERT INTO public.nav_items (label, anchor, sort_order, is_cta, cta_url) VALUES
  ('Solutions', '#solutions', 0, false, null),
  ('Technologies', '#technologies', 1, false, null),
  ('Process', '#process', 2, false, null),
  ('Projects', '#reviews', 3, false, null),
  ('Book Free Audit', '#booking', 4, true, null);

-- Seed footer_nav_items
INSERT INTO public.footer_nav_items (label, anchor, sort_order) VALUES
  ('Home', '#', 0),
  ('Solutions', '#solutions', 1),
  ('Technologies', '#technologies', 2),
  ('Process', '#process', 3),
  ('Projects', '#reviews', 4);

-- Seed pages
INSERT INTO public.pages (admin_name, browser_title, slug, is_published, is_default, sort_order, draft_content, live_content) VALUES
  ('Home', 'Opsify DGTL — Operational Automation', '/', true, true, 0,
   '[{"type":"hero","id":"hero-1","visible":true,"sort_order":0,"data":{}},{"type":"expertise","id":"expertise-1","visible":true,"sort_order":1,"data":{}},{"type":"results","id":"results-1","visible":true,"sort_order":2,"data":{}},{"type":"services","id":"services-1","visible":true,"sort_order":3,"data":{}},{"type":"process","id":"process-1","visible":true,"sort_order":4,"data":{}},{"type":"services_detail","id":"services-detail-1","visible":true,"sort_order":5,"data":{}},{"type":"projects","id":"projects-1","visible":true,"sort_order":6,"data":{}},{"type":"cta","id":"cta-1","visible":true,"sort_order":7,"data":{}},{"type":"lead_form","id":"lead-form-1","visible":true,"sort_order":8,"data":{}},{"type":"faq","id":"faq-1","visible":true,"sort_order":9,"data":{}},{"type":"cta","id":"cta-2","visible":true,"sort_order":10,"data":{}}]'::jsonb,
   '[{"type":"hero","id":"hero-1","visible":true,"sort_order":0,"data":{}},{"type":"expertise","id":"expertise-1","visible":true,"sort_order":1,"data":{}},{"type":"results","id":"results-1","visible":true,"sort_order":2,"data":{}},{"type":"services","id":"services-1","visible":true,"sort_order":3,"data":{}},{"type":"process","id":"process-1","visible":true,"sort_order":4,"data":{}},{"type":"services_detail","id":"services-detail-1","visible":true,"sort_order":5,"data":{}},{"type":"projects","id":"projects-1","visible":true,"sort_order":6,"data":{}},{"type":"cta","id":"cta-1","visible":true,"sort_order":7,"data":{}},{"type":"lead_form","id":"lead-form-1","visible":true,"sort_order":8,"data":{}},{"type":"faq","id":"faq-1","visible":true,"sort_order":9,"data":{}},{"type":"cta","id":"cta-2","visible":true,"sort_order":10,"data":{}}]'::jsonb),
  ('Impressum', 'Impressum — Opsify DGTL', '/impressum', true, false, 1, '[]'::jsonb, '[]'::jsonb),
  ('Data Privacy', 'Data Privacy — Opsify DGTL', '/data-privacy', true, false, 2, '[]'::jsonb, '[]'::jsonb),
  ('Datenschutz', 'Datenschutz — Opsify DGTL', '/datenschutz', true, false, 3, '[]'::jsonb, '[]'::jsonb);

-- Seed form_fields
INSERT INTO public.form_fields (label, field_type, placeholder, required, visible, options, sort_order) VALUES
  ('First Name', 'text', 'John', true, true, null, 0),
  ('Last Name', 'text', 'Doe', true, true, null, 1),
  ('Email Address', 'email', 'john@company.com', true, true, null, 2),
  ('Phone Number', 'phone', 'Enter phone number', false, true, null, 3),
  ('Services Interested In', 'multi_select', null, false, true, '[{"id":"sales-operations","label":"Sales Operations"},{"id":"marketing-operations","label":"Marketing Operations"},{"id":"service-operations","label":"Service Operations"},{"id":"production-operations","label":"Production Operations"},{"id":"ai-implementation","label":"AI Implementation"},{"id":"integration","label":"Integration"},{"id":"other","label":"Other"}]'::jsonb, 4),
  ('Notes', 'textarea', 'Describe your current challenges...', false, true, null, 5);
