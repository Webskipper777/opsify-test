

## Fix: Connect CMS to public site + pre-fill block data

### Problem
1. `Index.tsx` calls `usePageContent("home")` but the DB page has slug `/` — no match, site shows fallback
2. All blocks have empty `data: {}` — even if slug matched, admin editors show empty fields

### Plan

**1. Fix slug matching in `src/pages/Index.tsx`**
- Change `usePageContent("home")` → `usePageContent("/")`

**2. Pre-fill all blocks with default content via DB migration**
- Update the Home page's `draft_content` and `live_content` to include the actual default data for each block (hero titles, process steps, FAQ items, etc.) so admins see editable content immediately
- This is a one-time data migration using UPDATE on the pages table

**3. Files changed**
- `src/pages/Index.tsx` — one-line fix: slug `"home"` → `"/"`
- Database migration — UPDATE pages SET draft_content/live_content with pre-filled block data for the Home page

### How editing works after this fix
1. Go to `/admin/pages` → click Home page
2. Each block (Hero, Process, FAQ, etc.) will show its current content in editable fields
3. Edit any field → Save Draft → Publish
4. Public site at `/` immediately reflects changes

