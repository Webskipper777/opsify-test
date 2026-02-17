

# Drag-to-Scroll in Clients & Projects Carousel

## What Changes
Add mouse drag functionality to the carousel so users can click and drag left/right to manually scroll through project cards, accelerating the browsing experience.

## How It Works
- Click and hold on the carousel area to "grab" it
- Drag left or right to scroll through cards
- On release, the auto-scroll animation resumes from the new position
- The cursor changes to `grab` / `grabbing` to indicate interactivity

## Technical Detail

### File: `src/components/ProjectsDelivered.tsx`

Add drag state tracking using `useRef` for:
- `isDragging` - whether the user is currently dragging
- `startX` - the mouse X position when drag began
- `scrollStartPos` - the carousel position (`pos`) when drag began

Add mouse event handlers on the track container:
- `onMouseDown` - record start position, set dragging = true, pause animation
- `onMouseMove` - if dragging, calculate delta and update `pos` accordingly (with loop wrapping)
- `onMouseUp` / `onMouseLeave` - stop dragging, resume auto-scroll from current position

Update the existing `pos` variable to be stored in a `useRef` so it can be shared between the animation loop and drag handlers.

Add `cursor: grab` / `cursor: grabbing` styles, and `user-select: none` during drag to prevent text selection.

Prevent click events on links/buttons inside cards when a drag occurred (by tracking drag distance).

