
# Website Optimization

## Changes

### 1. Projects We Delivered Section
- Rename title from "Projects We Delivered" to "Clients & Projects"
- Replace subtitle "Real results from real clients" with centered text
- Center-align the header text (already centered, just confirming)

### 2. Footer Cleanup
- Remove the email button (mike@opsify.biz) entirely, keeping only LinkedIn
- Remove the `Mail` icon import

### 3. Padding Reduction
- Reduce section padding across all components (e.g., `py-24` to `py-16`) to make the page more concise
- Tighten spacing between section headers and content (`mb-16` to `mb-10`)

### 4. Font Standardization
- Audit heading sizes across sections and standardize to a consistent scale
- Ensure all section titles use the same `section-title` class
- Ensure all subtitles use the same `section-subtitle` class
- Normalize body text sizing to `text-base` or `text-sm` consistently

## Files to Edit
- `src/components/ProjectsDelivered.tsx` — title and subtitle update
- `src/components/Footer.tsx` — remove email button
- `src/components/Hero.tsx`, `Services.tsx`, `Results.tsx`, `Process.tsx`, `ServicesDetail.tsx`, `ExpertiseSlider.tsx`, `CTABlock.tsx`, `LeadGenForm.tsx`, `FAQ.tsx`, `ProjectsDelivered.tsx` — padding and font standardization pass
