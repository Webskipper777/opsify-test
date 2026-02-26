

## Fix: Site blank due to options object/string mismatch

### Root Cause
The `form_fields` table stores `options` as `[{"id": "sales-operations", "label": "Sales Operations"}, ...]` but `LeadGenForm.tsx` and `BookingDialog.tsx` cast them as `string[]` and render `opt` directly in `<Label>{opt}</Label>`. React crashes because objects are not valid children.

### Changes

**`src/components/LeadGenForm.tsx`** (lines 92, 135-139, 149-151):
- Parse options as `{id: string, label: string}[]` or `string[]`
- Extract display label: `typeof opt === "object" ? opt.label : opt`
- Extract value for toggle/check: `typeof opt === "object" ? opt.id : opt`

**`src/components/BookingDialog.tsx`** (lines 86, 100, 102):
- Same fix: handle options as either `{id, label}` objects or plain strings

Both files need the same pattern:
```typescript
const options = (field.options && Array.isArray(field.options)) ? field.options : [];
const getOptValue = (opt: any) => typeof opt === "object" ? opt.id ?? opt.label : opt;
const getOptLabel = (opt: any) => typeof opt === "object" ? opt.label : opt;
```

Then use `getOptValue(opt)` for keys/checks and `getOptLabel(opt)` for display text.

### Files Modified
- `src/components/LeadGenForm.tsx`
- `src/components/BookingDialog.tsx`

