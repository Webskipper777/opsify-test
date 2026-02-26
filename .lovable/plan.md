

## Phase 4: Page List + Block Editor

This is a large phase. I'll split it into two sub-steps to keep each deliverable manageable.

### Step 4A: Page List & Page Editor Shell

**Replace** `src/pages/admin/PagesPlaceholder.tsx` with a full **PageList** component:
- Table of all pages (admin_name, slug, published status, actions)
- "Add Page" button — creates new page with empty `draft_content`
- Edit button → navigates to `/admin/pages/:id`
- Publish / Unpublish toggle (copies `draft_content` → `live_content` on publish)
- Delete page (with confirmation dialog, prevent deleting `is_default` pages)

**New file** `src/pages/admin/PageEditor.tsx`:
- Fetches page by ID, edits metadata (admin_name, browser_title, slug)
- Renders block list from `draft_content` JSONB
- Each block shows: type label, visibility toggle, move up/down buttons, delete button
- "Add Block" button with block type selector (hero, expertise, results, services, process, services_detail, projects, cta, lead_form, faq)
- "Save Draft" button — saves `draft_content` to database
- "Publish" button — copies `draft_content` to `live_content` and sets `is_published = true`
- Back button to page list

### Step 4B: Per-Block Editors

**New file** `src/components/admin/BlockEditor.tsx` — dispatcher that renders the correct editor based on `block.type`:

Each block editor is an inline form that edits the block's `data` object:

- **HeroBlockEditor** — title, subtitle, primary CTA text, secondary CTA text/anchor
- **ExpertiseBlockEditor** — section title/subtitle, items list (name + icon class), add/remove/reorder
- **ResultsBlockEditor** — section title/subtitle, value prop cards (icon, title, description), add/remove
- **ServicesBlockEditor** — section title/subtitle, solution cards (icon, title, description), add/remove
- **ProcessBlockEditor** — section title/subtitle, steps (number, title, description, image URL), add/remove/reorder
- **ServicesDetailBlockEditor** — section title/subtitle, service detail groups (title, accent, items list), add/remove
- **ProjectsBlockEditor** — section title/subtitle, project cards (title, subtitle, metrics, images, description, stack, testimonial), add/remove
- **CTABlockEditor** — heading, subtext, button text, benefits list
- **LeadFormBlockEditor** — section title/subtitle (form fields managed separately in Phase 5)
- **FAQBlockEditor** — section title/subtitle, Q&A pairs, add/remove/reorder, visibility toggle per item

All editors update the parent's state; saving happens at the page level (Save Draft button).

### Routing Change

**Modified** `src/App.tsx`:
- Add route `/admin/pages/:id` → `PageEditor`
- Replace `PagesPlaceholder` import with `PageList`

### Technical Details

- Block reordering uses simple move-up/move-down buttons (no drag-and-drop dependency needed — keeps it simple)
- Block schema: `{ type: string, id: string, visible: boolean, sort_order: number, data: Record<string, any> }`
- Image fields in blocks are text URL inputs for now (image upload can be added later)
- All JSONB mutations happen client-side; single `UPDATE pages SET draft_content = $1` on save
- No new database migrations needed — existing `pages` table with `draft_content`/`live_content` JSONB columns is sufficient

### New Files
- `src/pages/admin/PageList.tsx`
- `src/pages/admin/PageEditor.tsx`
- `src/components/admin/BlockEditor.tsx`
- `src/components/admin/block-editors/HeroBlockEditor.tsx`
- `src/components/admin/block-editors/ExpertiseBlockEditor.tsx`
- `src/components/admin/block-editors/ResultsBlockEditor.tsx`
- `src/components/admin/block-editors/ServicesBlockEditor.tsx`
- `src/components/admin/block-editors/ProcessBlockEditor.tsx`
- `src/components/admin/block-editors/ServicesDetailBlockEditor.tsx`
- `src/components/admin/block-editors/ProjectsBlockEditor.tsx`
- `src/components/admin/block-editors/CTABlockEditor.tsx`
- `src/components/admin/block-editors/LeadFormBlockEditor.tsx`
- `src/components/admin/block-editors/FAQBlockEditor.tsx`

### Modified Files
- `src/App.tsx` — add PageEditor route
- Delete `src/pages/admin/PagesPlaceholder.tsx` (replaced by PageList)

