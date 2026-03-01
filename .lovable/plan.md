

## Plan: Full testimonial management in Projects block editor

Currently the ProjectsBlockEditor shows testimonials as a single text field, but the actual data structure has `text`, `initials`, `name`, and `role`. We also need to support an optional photo.

### Changes in `src/components/admin/block-editors/ProjectsBlockEditor.tsx`

Replace the single "Testimonial" textarea (line 80) with a collapsible testimonial section containing:
- **Quote text** (Textarea)
- **Photo** (ImageUpload) — optional avatar/photo URL stored in `testimonial.photo`
- **Initials** (Input) — used as fallback when no photo
- **Name** (Input)
- **Role / Position** (Input)

### Changes in `src/components/ProjectsDelivered.tsx`

Update the `ProjectCard` testimonial section (lines 64-76) to:
- Show `testimonial.photo` as an `<img>` in the avatar circle if available
- Fall back to `testimonial.initials` text when no photo

### Data structure

Each project's `testimonial` will be:
```json
{
  "text": "Quote...",
  "photo": "https://...",  // optional, new field
  "initials": "YL",
  "name": "Yevhen L.",
  "role": "Founder"
}
```

No database changes needed — everything is stored in the existing JSONB `data` field of blocks.

