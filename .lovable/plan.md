

## Problem

The `setImages` function (line 52) joins the images array into a comma-separated string. When "Add Image" appends an empty `""` entry, `getImages` immediately filters it out (`filter(Boolean)` on line 48), so the new empty `ImageUpload` slot never renders. Same issue when deleting — after splice, the re-render can't show an upload slot for a new image.

## Fix

**File: `src/components/admin/block-editors/ProjectsBlockEditor.tsx`**

Two changes:

1. **`setImages`** — store images as an array instead of joining to a comma-separated string:
   ```ts
   const setImages = (i: number, imgs: string[]) => setProject(i, "images", imgs);
   ```

2. **`getImages`** — stop filtering out empty strings so that empty slots render the `ImageUpload` component (allowing upload/paste):
   ```ts
   const getImages = (p: Project): string[] => {
     if (Array.isArray(p.images)) return p.images;
     if (typeof p.images === 'string' && p.images) return p.images.split(",").map(s => s.trim());
     return [];
   };
   ```

This ensures:
- "Add Image" creates a visible empty upload slot
- Deleting an image still allows uploading a replacement
- Data is stored as a proper JSON array in the database instead of a lossy comma-joined string

No other files need changes — `ProjectsDelivered.tsx` already handles both array and string formats.

