

## Problem

There are 6 duplicate page records in the database for the 3 legal pages:
- `/impressum` (old, no content) and `impressum` (new, has rich text content)
- `/data-privacy` (old, no content) and `data-privacy` (new, has rich text content)
- `/datenschutz` (old, no content) and `datenschutz` (new, has rich text content)

The frontend queries slugs **without** leading slash, so the old `/`-prefixed records are dead entries.

## Fix

Delete the 3 old duplicate records from the `pages` table where slug starts with `/` (except the homepage `/` which is correct):

```sql
DELETE FROM pages WHERE slug IN ('/impressum', '/data-privacy', '/datenschutz');
```

No code changes needed — only a data cleanup in the database.

