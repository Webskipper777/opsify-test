

# Replace Hero Visual Block with Analytics Dashboard Mockup

## What Changes

Replace the current workflow visualization (image with overlay cards) with a **dark analytics dashboard mockup** matching the screenshot. The dashboard shows:
- A dark rounded container styled like a browser/app window
- Inside: analytics-style content (charts header, bar chart area, metrics row, line chart area)
- Overlaid: "New Lead" and "CRM Enrich" workflow cards (kept as-is)
- Outside the frame: "Time Saved" (top-left) and "Revenue" (bottom-right) badges with 15px vertical float animation

## Visual Structure from Screenshot

```text
+-- Time Saved badge (floats outside, top-left) --+

+=============================================+
|  USERS: LAST 7 DAYS USING MEDIAN           |
|  +-- Load Time vs Bounce Rate --+--+--------+|
|  |  chart area with lines       |  | chart  ||
|  +------------------------------+--+--------+|
|                                              |
|  [===== New Lead ========= Processing... ==] |  <-- overlaid card
|                                              |
|     [ CRM Enrich .............. Pending ]    |  <-- overlaid card
|                                              |
|  PAGE VIEWS | SESSIONS                       |
|  0.7s  2.7M  40.6%  479K  17min             |
|  +-- line chart area with colored lines ---+ |
+=============================================+

              +-- Revenue badge (floats outside, bottom-right) --+
```

## Technical Details

### `src/components/Hero.tsx`
- Remove the `<img>` tag (unsplash stock photo)
- Replace the inner content of the card with a **styled dashboard mockup** built with divs:
  - Header row: "USERS: LAST 7 DAYS USING MEDIAN" text
  - Two-column chart area with placeholder bars/lines using colored divs
  - Metrics row: "Page Load 0.7s | Page Views 2.7Mpvs | Bounce Rate 40.6% | Sessions 479K | Session Length 17min"
  - Bottom chart area with colored line representations (purple, cyan, orange lines using border/gradients)
- Keep the "New Lead" and "CRM Enrich" overlaid cards exactly as they are
- Keep the "Time Saved" and "Revenue" floating badges with `animate-float` / `animate-float-delayed` at positions outside the frame
- The outer container gets a subtle purple border glow and rounded corners matching the screenshot

### Styling approach
- All dashboard content is decorative (no real data) -- built with simple divs, backgrounds, and text
- Color palette: dark purples (`#0d0a1a`, `#1a1035`), cyan (`#00d4ff`) for bar charts, purple/orange for line charts
- The container has a slight perspective tilt effect matching the screenshot's 3D feel (optional CSS transform)

