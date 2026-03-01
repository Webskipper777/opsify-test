

## Plan: Webhook for form submissions to Telegram

Both Make.com and n8n work equally well for this — it's just a webhook URL that receives JSON. The simplest approach: add a `webhook_url` field to `site_settings`, and POST form data to it on every submission. This way you can use Make.com, n8n, or any other automation tool — just paste the webhook URL in admin settings.

### 1. Add `webhook_url` column to `site_settings`

Migration: `ALTER TABLE site_settings ADD COLUMN webhook_url text DEFAULT '';`

### 2. Add Webhook URL field to Settings page

In `src/pages/admin/SettingsPage.tsx`:
- Add `webhook_url` to form state
- Add a new Card "Integrations" with an Input for "Webhook URL (Make.com / n8n)" and a save button
- Save webhook_url to site_settings alongside other settings

### 3. POST form data to webhook on submission

In both `src/components/LeadGenForm.tsx` and `src/components/BookingDialog.tsx`:
- After successful `form_submissions` insert, fetch `site_settings.webhook_url`
- If webhook_url is set, POST form data as JSON to it (fire-and-forget, don't block the user)
- Catch errors silently (webhook failure shouldn't affect user experience)

### Technical details

```text
Webhook POST body:
{
  "submitted_at": "2026-03-01T...",
  "fields": { "First Name": "...", "Email": "...", ... }
}

LeadGenForm / BookingDialog change:
  after insert success → fetch webhook_url → POST if set

SettingsPage change:
  new "Integrations" card with webhook_url input
```

