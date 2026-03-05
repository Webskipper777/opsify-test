

## Plan: Fix metrics bar height for consistent image alignment

**File: `src/components/ProjectsDelivered.tsx`**, line 44.

The current `min-h-[72px]` is too small when a metric label like "PROJECT TIME" wraps to 2 lines. This pushes images down in some cards but not others.

**Change:** Increase `min-h-[72px]` to `min-h-[88px]` and add `items-end` so metric values always align at the bottom regardless of label line count. This ensures the images row starts at the same vertical position across all cards.

