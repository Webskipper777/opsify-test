

## Plan: Separate Favicon and Logo Uploads in Header Editor

**File: `src/pages/admin/HeaderEditor.tsx`**

### Changes

1. **Split the single "Logo & Favicon" card into two separate upload sections** within the same card:
   - **Favicon** — `ImageUpload` bound to `settings.favicon_url`, updates only `favicon_url` in `site_settings`
   - **Logo** — `ImageUpload` bound to `settings.logo_url`, updates only `logo_url` in `site_settings`

2. **Split `logoMutation` into two mutations**:
   - `faviconMutation` — updates only `favicon_url`
   - `logoMutation` — updates only `logo_url` (no longer auto-sets favicon)

3. **UI layout**: Two side-by-side sections inside the card, each with a label ("Favicon", "Logo") and its own `ImageUpload`. Favicon on the left, logo on the right.

This lets you upload a favicon independently right now, without needing a logo.

