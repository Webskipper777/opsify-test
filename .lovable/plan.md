

## Full CMS-Powered Landing Site with Admin Panel

This is a large-scale project. I will break it into 6 implementation phases, each deliverable independently.

---

### Phase 1: Admin Authentication (foundation)

**Database changes:**
- Create the admin user via Supabase Auth signup with `mike@opsify.biz` / `0ps2026@` (the existing trigger auto-assigns admin role)

**New files:**
- `src/pages/AdminLogin.tsx` -- Login form with show/hide password toggle, "Forgot password" link, generic error message "Invalid login or password", redirect to `/admin/dashboard`
- `src/pages/ResetPassword.tsx` -- Detects `type=recovery` in URL hash, new password + confirm form, calls `updateUser()`
- `src/components/ProtectedRoute.tsx` -- Checks auth + admin role via `has_role()` RPC, redirects to `/admin/login`

**Modified files:**
- `src/App.tsx` -- Add routes: `/admin` redirects to `/admin/dashboard`, `/admin/login`, `/reset-password`, `/admin/dashboard` (protected)

---

### Phase 2: Database Schema for CMS Content

**New tables (via migrations):**

```text
site_settings
  id, favicon_url, logo_url, footer_logo_url, footer_text,
  linkedin_url, linkedin_visible, font_family,
  font_size_title, font_size_subtitle, font_size_normal, font_size_small,
  updated_at

nav_items
  id, label, anchor, visible, sort_order, is_cta, cta_url

footer_nav_items
  id, label, anchor, visible, sort_order

pages
  id, admin_name, browser_title, slug, is_published,
  draft_content (JSONB), live_content (JSONB),
  sort_order, is_default, created_at, updated_at

form_fields
  id, label, field_type (enum), placeholder, required, visible,
  options (JSONB for multi/single select), sort_order

form_submissions
  id, data (JSONB), created_at
```

All tables have RLS: admin-only for mutations, public SELECT on published content.

**Seed data:** Insert current hardcoded content (Hero, Expertise, Results, Services, Process, ServicesDetail, ProjectsDelivered, CTA, LeadGenForm, FAQ) as JSONB blocks into the `pages` table for the Home page. Insert Impressum, Data Privacy, Datenschutz as separate pages.

---

### Phase 3: Admin Dashboard & Layout

**New files:**
- `src/components/admin/AdminLayout.tsx` -- Sidebar layout using SidebarProvider with nav: Dashboard, Pages, Forms, Settings
- `src/pages/admin/Dashboard.tsx` -- Overview: recent submissions count, page count, quick links
- `src/pages/admin/Settings.tsx` -- General settings: favicon upload, typography picker (Google Fonts dropdown), font size controls
- `src/pages/admin/HeaderEditor.tsx` -- Logo upload, nav item management (add/edit/remove/reorder/toggle), CTA button config
- `src/pages/admin/FooterEditor.tsx` -- Footer logo upload, text editor, LinkedIn toggle + URL, footer nav links

**Storage:**
- Create `site-assets` bucket (public) for favicon, logos, and media uploads

---

### Phase 4: Page & Block Editor

**New files:**
- `src/pages/admin/PageList.tsx` -- List all pages (published first, unpublished last), add new page button, publish/unpublish actions
- `src/pages/admin/PageEditor.tsx` -- Edit page metadata (admin name, browser title, slug) + block editor
- `src/components/admin/BlockEditor.tsx` -- Renders list of blocks from JSONB, drag-and-drop reorder, per-block controls:
  - Rich text editing (bold, italic, headings, lists, links) using a lightweight editor
  - Image/video upload per block (stored in `site-assets` bucket)
  - Show/hide toggle per element
  - Block-specific controls:
    - **Expertise Slider**: add/edit/remove/reorder items
    - **Process/Approach**: editable steps, show/hide individual steps
    - **Projects**: card count selector, 1-3 photos per card
    - **FAQ**: add/edit/delete/reorder Q&A pairs, toggle visibility

**Publishing model:** Edits save to `draft_content` JSONB. "Publish" copies `draft_content` to `live_content`.

---

### Phase 5: Form Management & Submissions

**New files:**
- `src/pages/admin/FormEditor.tsx` -- Edit form heading/subtext, add/remove/reorder fields, field type picker (text, phone, email, multi-select, single-select, textarea, checkbox), options editor for select types
- `src/pages/admin/FormSubmissions.tsx` -- Table view of all submissions with data columns, export capability

**Modified files:**
- `src/components/LeadGenForm.tsx` -- Fetch form config from database, render fields dynamically, save submissions to `form_submissions` table
- `src/components/BookingDialog.tsx` -- Same dynamic form rendering

---

### Phase 6: Dynamic Public Site Rendering

**New files:**
- `src/hooks/useSiteSettings.ts` -- Fetch site_settings, nav_items, footer_nav_items
- `src/hooks/usePageContent.ts` -- Fetch `live_content` for a given page slug
- `src/components/DynamicBlockRenderer.tsx` -- Takes JSONB block array, renders the appropriate component for each block type

**Modified files:**
- `src/components/Navbar.tsx` -- Render from database (logo, nav items, CTA)
- `src/components/Footer.tsx` -- Render from database (logo, text, links, LinkedIn)
- `src/pages/Index.tsx` -- Fetch Home page `live_content`, render via DynamicBlockRenderer
- `src/pages/Impressum.tsx`, `DataPrivacy.tsx`, `Datenschutz.tsx` -- Render from database content
- `src/App.tsx` -- Dynamic route generation for CMS-managed pages
- `index.html` -- Dynamic favicon from site_settings

**Typography:** Apply global font from `site_settings.font_family` via Google Fonts dynamic import + CSS variable override.

---

### Technical Decisions

- **Rich text**: Use a lightweight contenteditable approach or integrate Tiptap (would need to add dependency)
- **Drag-and-drop**: Use `@dnd-kit/core` for block/field reordering (new dependency)
- **Image optimization**: Resize/compress client-side before upload using canvas API
- **JSONB block schema**: Each block has `{ type, id, visible, sort_order, data }` where `data` varies by block type

### Implementation Order

Phases 1-2 are foundational. Phase 3 builds the admin shell. Phases 4-5 add content management. Phase 6 connects everything to the public site.

I recommend implementing one phase at a time, testing each before moving on.

