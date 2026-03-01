

## Plan: Version History + Image Upload

### 1. Version History (Rollback)

**Database migration** — create `page_versions` table:

```sql
CREATE TABLE public.page_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  content jsonb NOT NULL DEFAULT '[]',
  label text,
  published_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.page_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage versions"
  ON public.page_versions FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
```

**`PageEditor.tsx` changes:**
- Import `Clock` icon and Dialog components
- Add `historyOpen` state
- In `publishMutation.mutationFn`, after successful publish, insert current blocks into `page_versions` with auto-label (`v1`, `v2`... based on count)
- Add "History" button next to Save/Publish
- Dialog lists versions (date + label), each with a "Restore" button that loads content into `blocks` state and marks dirty
- Admin reviews restored content and can save/publish as usual

---

### 3. Image Upload to Storage

**New component: `src/components/admin/ImageUpload.tsx`**
- Shows current image as thumbnail (if URL exists) or placeholder
- "Upload" button triggers `<input type="file" accept="image/*">`
- On file select: uploads to `site-assets` bucket at path `page-images/{uuid}.{ext}`
- Returns public URL via `supabase.storage.from('site-assets').getPublicUrl()`
- Calls `onUpload(publicUrl)` callback
- Also keeps a text input for pasting external URLs manually
- Shows upload progress/loading state

**Integration in block editors:**
- **`ProcessBlockEditor.tsx`** — replace `<Input placeholder="Image URL">` with `<ImageUpload>` for each step's image field
- **`ProjectsBlockEditor.tsx`** — replace `<Input placeholder="Image URLs">` with `<ImageUpload>` (supporting multiple images, comma-separated public URLs)

---

### Files summary

| Change | File |
|--------|------|
| DB migration | `page_versions` table + RLS |
| Version history UI | `src/pages/admin/PageEditor.tsx` |
| Image upload component | `src/components/admin/ImageUpload.tsx` (new) |
| Use ImageUpload | `src/components/admin/block-editors/ProcessBlockEditor.tsx` |
| Use ImageUpload | `src/components/admin/block-editors/ProjectsBlockEditor.tsx` |

