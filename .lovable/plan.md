

# Replace Expertise Section with SVG Logo Slider

## What Changes

Replace the current emoji-based Expertise slider with a new one matching the screenshots: proper SVG logos with transparent backgrounds, smooth infinite scroll animation, and hover highlighting effect.

## Tools List (from screenshots)

ChatGPT, HubSpot, n8n, Asana, Claude, Lovable, Notion, Gemini, Make, Cursor

## Visual Design

- Dark purple background section (no border)
- "Expertise" heading (bold, white) + subtitle (muted)
- Horizontally scrolling row of icon+name pairs
- Default: dimmed/muted appearance (low opacity)
- Hover: item becomes bright white with slight scale-up (as shown in screenshot 3 with "Make" highlighted)
- Left/right fade edges preserved
- Animation pauses on hover over the slider area

## Technical Details

### `src/components/ExpertiseSlider.tsx` (full rewrite)
- Replace all emoji icons with inline SVGs using simplified brand-recognizable paths
- Each SVG: `fill="none"` on root, paths use `currentColor` or `stroke="currentColor"` for transparent backgrounds
- Tools array: ChatGPT, HubSpot, n8n, Asana, Claude, Lovable, Notion, Gemini, Make, Cursor
- Double the array for seamless infinite loop
- Default item style: `opacity-40 text-muted-foreground`
- Hover style: `opacity-100 text-white scale-110` -- matching screenshot 3
- Remove `border-y` from section
- Keep existing `animate-scroll-logos` CSS animation (no CSS changes needed)

### No changes to `src/index.css`
- Existing `scroll-logos` keyframes and hover-pause behavior already work correctly

