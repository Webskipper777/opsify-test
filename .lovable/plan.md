

# Touch Drag-to-Scroll for Clients & Projects Carousel

## What Changes
Add touch event handlers (`onTouchStart`, `onTouchMove`, `onTouchEnd`) to the carousel so the same drag-to-scroll behavior works on mobile devices.

## Technical Detail

### File: `src/components/ProjectsDelivered.tsx`

Reuse the existing drag logic by adding three touch handlers alongside the mouse handlers:

- `onTouchStart` -- same as `handleMouseDown` but reads `e.touches[0].clientX`
- `onTouchMove` -- same as `handleMouseMove` but reads `e.touches[0].clientX`
- `onTouchEnd` -- same as `handleMouseUp`

These will be added as props on the same track `div` that already has mouse handlers. No new state or refs needed -- the existing `isDragging`, `startX`, `scrollStartPos`, `dragDistance`, and `posRef` refs are fully reusable.

