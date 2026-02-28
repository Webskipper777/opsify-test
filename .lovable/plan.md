

## Problem

On the homepage (`/`), there's no loading state. While CMS data loads:
1. `page` is `undefined` → `FallbackContent` renders (hardcoded components)
2. Data arrives → `BlockRenderer` renders (CMS components)

The user sees a flash of hardcoded content replaced by CMS content — "two versions."

The legal pages (Impressum, etc.) already have a `Loader2` spinner during loading. The homepage does not.

## Fix

**`src/pages/Index.tsx`** — Add `isLoading` from `usePageContent` and show a spinner while loading, preventing the fallback from flashing before CMS data arrives.

```tsx
const { data: page, isLoading } = usePageContent("/");

// In render:
{isLoading ? (
  <div className="flex justify-center py-24">
    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
  </div>
) : page && page.blocks.length > 0 ? (
  <BlockRenderer blocks={page.blocks} />
) : (
  <FallbackContent />
)}
```

One file changed: `src/pages/Index.tsx`

