

## Fix: Results and Services editors not showing existing cards

### Root Cause
Key name mismatch between editors and frontend components:
- `ResultsBlockEditor.tsx` and `ServicesBlockEditor.tsx` read from `d.cards`
- `Results.tsx` and `Services.tsx` read from `d.items`
- The database content was pre-filled using `items` key

### Fix
In both `ResultsBlockEditor.tsx` and `ServicesBlockEditor.tsx`, change `d.cards` → `d.items` everywhere:
- Read: `const cards = d.items ?? []`
- Write: `set("items", ...)` instead of `set("cards", ...)`

### Files Modified
- `src/components/admin/block-editors/ResultsBlockEditor.tsx`
- `src/components/admin/block-editors/ServicesBlockEditor.tsx`

