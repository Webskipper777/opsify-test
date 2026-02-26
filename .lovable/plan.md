

## Phase 2 + 3: Database Schema & Admin Dashboard

This will create the CMS database tables and build the admin dashboard UI so you have a functional back-office instead of the placeholder.

### Phase 2: Database Migration

Create all CMS tables in a single migration:

1. **`site_settings`** — favicon_url, logo_url, footer_logo_url, footer_text, linkedin_url, linkedin_visible, font_family, font sizes (title/subtitle/normal/small), updated_at. Single row, seeded with current defaults.

2. **`nav_items`** — label, anchor, visible, sort_order, is_cta, cta_url. Seeded with: Solutions, Technologies, Process, Projects + CTA "Book Free Audit".

3. **`footer_nav_items`** — label, anchor, visible, sort_order. Seeded with current footer links.

4. **`pages`** — admin_name, browser_title, slug, is_published, draft_content (JSONB), live_content (JSONB), sort_order, is_default, created_at, updated_at. Seeded with Home (all current blocks as JSONB), Impressum, Data Privacy, Datenschutz.

5. **`form_fields`** — label, field_type (enum: text, email, phone, textarea, checkbox, multi_select, single_select), placeholder, required, visible, options (JSONB), sort_order. Seeded with current LeadGenForm fields.

6. **`form_submissions`** — data (JSONB), created_at.

7. **RLS policies** — admin-only INSERT/UPDATE/DELETE on all tables; public SELECT on site_settings, nav_items, footer_nav_items, published pages, form_fields. Admin-only SELECT on form_submissions.

8. **Storage bucket** — `site-assets` (public) for uploads.

### Phase 3: Admin Dashboard & Layout

**New files:**

- `src/components/admin/AdminLayout.tsx` — Sidebar with nav items: Dashboard, Pages, Forms, Header, Footer, Settings. Logout button. Uses existing SidebarProvider.

- `src/pages/admin/Dashboard.tsx` — Overview cards: total pages, published pages, total submissions, recent submissions list.

- `src/pages/admin/Settings.tsx` — Form to edit site_settings: favicon upload, Google Fonts dropdown (curated list of ~20 fonts), font size inputs for title/subtitle/normal/small.

- `src/pages/admin/HeaderEditor.tsx` — Logo upload, nav items table with inline editing (label, anchor, visible toggle, sort order), CTA button config.

- `src/pages/admin/FooterEditor.tsx` — Footer logo upload, footer text editor, LinkedIn toggle + URL, footer nav links management.

**Modified files:**

- `src/App.tsx` — Replace placeholder dashboard with real routes: `/admin/dashboard`, `/admin/settings`, `/admin/header`, `/admin/footer`, `/admin/pages`, `/admin/forms`. All wrapped in ProtectedRoute + AdminLayout.

### Technical Details

- JSONB block schema for Home page seed data:
  ```json
  [
    { "type": "hero", "id": "...", "visible": true, "sort_order": 0, "data": { "title": "...", "subtitle": "...", ... } },
    { "type": "expertise", "id": "...", "visible": true, "sort_order": 1, "data": { "items": [...] } },
    ...
  ]
  ```

- Each block type maps to current component props (Hero, ExpertiseSlider, Results, Services, Process, ServicesDetail, ProjectsDelivered, CTABlock, LeadGenForm, FAQ).

- Storage bucket created via migration using `insert into storage.buckets`.

- Font picker uses a curated list: Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Raleway, Nunito, Source Sans Pro, PT Sans, Work Sans, DM Sans, Plus Jakarta Sans, Outfit, Space Grotesk, Manrope, Figtree, Geist.

