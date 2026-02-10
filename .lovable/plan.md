

# Remove Glow, Keep Float Animation

## Changes

Remove the glow/pulse shadow animations from both badges and keep only the vertical float (Y-axis oscillation) with 15px range.

## Technical Details

### `src/components/Hero.tsx`
- "Time Saved" badge: remove `animate-glow-pulse-accent`, keep `animate-float`
- "Revenue" badge: remove `animate-glow-pulse`, keep `animate-float-delayed`

### `src/index.css`
- Update `float` keyframe: `50% { transform: translateY(-15px); }` (was -10px)
- Remove `animate-glow-pulse`, `glow-pulse`, `animate-glow-pulse-accent`, `glow-pulse-accent` keyframes and classes

