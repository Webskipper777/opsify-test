

## Phase 5: Form Management

Replace `FormsPlaceholder` with two sub-pages under `/admin/forms`: a **Field Editor** and a **Submissions Viewer**.

### 5A: Form Field Editor (`src/pages/admin/FormFieldEditor.tsx`)

Full CRUD for `form_fields` table:
- Table listing all fields (label, type, required, visible, sort_order)
- Add Field dialog: label, field_type (select from enum), placeholder, required toggle, visible toggle, options (JSONB textarea for multi_select/single_select)
- Inline edit each field (same fields as add)
- Delete field with confirmation
- Reorder via move up/down buttons
- Save updates individually per field (immediate save on change)

### 5B: Submissions Viewer (`src/pages/admin/FormSubmissions.tsx`)

- Table of all `form_submissions`, newest first
- Each row shows created_at + flattened data columns (dynamically from JSONB keys)
- Expandable row or detail dialog to see full submission data
- Delete submission button
- CSV export button: downloads all submissions as CSV

### 5C: Forms Layout (`src/pages/admin/FormsPage.tsx`)

- Tabs component with two tabs: "Fields" and "Submissions"
- Renders FormFieldEditor or FormSubmissions based on active tab

### Routing & File Changes

**New files:**
- `src/pages/admin/FormsPage.tsx` (tabs wrapper)
- `src/pages/admin/FormFieldEditor.tsx`
- `src/pages/admin/FormSubmissions.tsx`

**Modified files:**
- `src/App.tsx` — replace `FormsPlaceholder` import with `FormsPage`

**Deleted files:**
- `src/pages/admin/FormsPlaceholder.tsx`

### Technical Details
- No database migrations needed; `form_fields` and `form_submissions` tables already exist with correct RLS
- CSV export uses client-side Blob generation (no new dependencies)
- Field type enum values from DB: text, email, phone, textarea, checkbox, multi_select, single_select

