

## Plan: Align Project Card Content to Consistent Heights

**File: `src/components/ProjectsDelivered.tsx`** — changes only to the `ProjectCard` component (lines 38–82).

### Changes

1. **Title block** (lines 40–43): Fix title to exactly 2 lines and subtitle to 1 line using `line-clamp`:
   - `h3`: add `line-clamp-2` + fixed `min-h-[4rem]` (2 lines × 2rem line-height)
   - `p` (subtitle): add `line-clamp-1`

2. **Metrics bar** (lines 44–51): Already consistent, but add a fixed `min-h` so it stays aligned even when label text wraps differently. Use `min-h-[72px]` to accommodate 2-line labels.

3. **Images row** (line 52): Already has `h-[130px]` — this is fine, images are aligned.

4. **Description** (line 59): Fix to exactly 2 lines with `line-clamp-2` and a consistent `min-h-[40px]` (already has `min-h-[40px]`, just add the clamp).

5. **Stack** (lines 60–63): Add `min-h-[44px]` + `line-clamp-2` on the stack text to keep it bounded.

The key idea: each section gets a fixed `min-h` + `line-clamp` so all cards align horizontally regardless of content length.

