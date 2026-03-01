

## Plan: 3 Improvements

### 1. Submissions column order matches form field order

**Problem**: `FormSubmissions` collects column names from `Set` (random order). Need to use `form_fields` table order.

**Changes in `src/pages/admin/FormSubmissions.tsx`**:
- Fetch `form_fields` ordered by `sort_order` alongside submissions
- Use `form_fields` labels as ordered column keys instead of `allKeys` from `Set`
- Show ALL fields (not just first 4), with horizontal scroll
- For array values (like multi_select), join with `"; "`

### 2. Logo upload in Header editor + auto-favicon

**Changes in `src/pages/admin/HeaderEditor.tsx`**:
- Add a "Logo & Favicon" card above Navigation Items
- Use existing `ImageUpload` component to upload logo to `site_settings.logo_url`
- On logo save, also update `site_settings.favicon_url` with same URL (browser will use it)
- Update `index.html` dynamically: in `src/App.tsx` or `Index.tsx`, add a `useEffect` that sets `document.querySelector('link[rel="icon"]').href` from `site_settings.favicon_url`

### 3. Unpublished pages show 404

**Problem**: Routes like `/data-privacy`, `/datenschutz`, `/impressum` are hardcoded in `App.tsx` and always accessible.

**Approach**: Convert hardcoded routes to a single dynamic `DynamicPage` component that uses `usePageContent(slug)`. If `page` is `null` (unpublished or missing), redirect to 404.

**Changes**:
- Create `src/pages/DynamicPage.tsx` — generic page that reads slug from URL, calls `usePageContent`, shows 404 if not published
- In `App.tsx`, replace hardcoded `/impressum`, `/data-privacy`, `/datenschutz` routes with `<Route path="/:slug" element={<DynamicPage />} />` (before the `*` catch-all)
- Keep fallback content in `DynamicPage` for known slugs (impressum, data-privacy, datenschutz) when no CMS data exists but page IS published

### Technical details

```text
FormSubmissions changes:
- Add useQuery for form_fields (sort_order)
- orderedKeys = formFields.map(f => f.label)
- Replace allKeys usage with orderedKeys
- Array values → .join("; ")

HeaderEditor changes:
- Add Card with ImageUpload for logo_url
- On save: update site_settings.logo_url + favicon_url
- In App.tsx: useEffect to update <link rel="icon"> from settings

Routing changes:
App.tsx routes:
  / → Index
  /admin/* → admin routes
  /:slug → DynamicPage (checks is_published)
  * → NotFound
```

