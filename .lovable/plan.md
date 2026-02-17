

# Hide Images in "The Approach" Section on Mobile

## What Changes
Hide the process step images on mobile viewports while keeping them visible on desktop (md and above).

## Technical Detail
In `src/components/Process.tsx`, add `hidden md:block` to the image container div (line 99) so images are only rendered on screens >= 768px. This is a single-line class change.

### File: `src/components/Process.tsx`
- Line 99: Change `className="w-full md:w-[45%] h-44 md:h-48 ..."` to `className="hidden md:block md:w-[45%] md:h-48 ..."` on the image wrapper div
- This hides the entire image block on mobile, leaving only the text cards visible
- On desktop, the timeline layout with alternating text/image remains unchanged

