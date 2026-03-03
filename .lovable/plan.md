

## Plan: Cookie Consent Banner

Create a `CookieBanner` component that appears fixed at the bottom center of the screen. It persists until the user clicks "Accept All" or "Decline", storing the choice in `localStorage` so it doesn't reappear.

### New file: `src/components/CookieBanner.tsx`

- Fixed position at bottom center, card-style container with shadow
- **Header**: "Cookie Settings"
- **Text**: "We use cookies to provide you with the best possible experience on our website. Some cookies are required for the website to function, while others help us improve the website."
- **Link**: "Learn more" → links to `/data-privacy`
- **Buttons**: "Decline" (outline) and "Accept All" (primary)
- On click either button, save choice to `localStorage` (`cookie-consent: "accepted" | "declined"`) and hide banner
- Only show if no `cookie-consent` key exists in localStorage

### Changes in `src/App.tsx`

- Import and render `<CookieBanner />` inside the BrowserRouter, outside Routes, so it appears on every page

