

## Plan: Resend submission via webhook from admin

Add a "Send to webhook" button for each submission row in the FormSubmissions table.

### Changes in `src/pages/admin/FormSubmissions.tsx`

- Import `sendWebhook` from `@/lib/sendWebhook`
- Add a new icon button (e.g. `Send` from lucide-react) next to the Eye and Trash buttons in each row
- On click, call `sendWebhook(d)` where `d` is the submission's data object, and show a toast "Sent to webhook"
- The button should be disabled if no webhook URL is configured (can check via a simple query or just fire-and-forget with a toast)

### Technical details

Single file change. The `sendWebhook` utility already fetches the webhook URL from `site_settings` and POSTs the data. We just need to wire it to a button in the actions column.

