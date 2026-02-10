

# Hero Section: Animated Floating Badges

## What Changes

The hero section keeps its current layout and content but adds **CSS animations to the two floating badges** ("Time Saved" and "Revenue") indicated by red arrows in the reference screenshot. The badges will gently float and pulse to draw user attention.

## Animations

1. **Floating bounce** -- The "Time Saved" badge (top-left) and "Revenue" badge (bottom-right) will have a smooth up-and-down floating animation on different timing offsets so they move independently.

2. **Subtle glow pulse** -- Each badge gets a soft shadow pulse that brightens and dims, creating a "living" feel.

3. **Staggered entry** -- On page load, badges slide in with a slight delay after the main card appears, drawing the eye sequentially.

## Technical Details

### `src/components/Hero.tsx`
- Add `animate-float` class to the "Time Saved" badge (top-left, line 47)
- Add `animate-float` class with `animation-delay` to the "Revenue" badge (bottom-right, line 83)
- Add a subtle glowing box-shadow animation class to both badges

### `src/index.css`
- Modify the existing `animate-float` keyframes to be gentler (10-12px range instead of 20px)
- Add a second float variant with offset timing (`animate-float-delayed` with `animation-delay: 3s`)
- Add a `animate-glow-pulse` keyframe that pulses a purple/orange box-shadow on the badges

### `tailwind.config.ts`
- Register `float-delayed` and `glow-pulse` animations in the keyframes/animation config for Tailwind utility usage

## Animation Recommendations

For a B2B agency site, these attention-grabbing animations work best:

- **Floating badges** (implementing now) -- subtle vertical oscillation on key metric cards
- **Progress bar animation** on the "New Lead" processing bar -- the purple fill gradually animates from 0% to 50% on loop, simulating live processing
- **Counter animation** on the badge values ("+24 hrs/week", "+32% Growth") -- numbers count up on scroll into view
- **Entrance animations** -- the workflow cards slide in sequentially with staggered delays

This plan focuses on the floating badges and glow pulse. The progress bar and counter animations can be added as follow-ups.

