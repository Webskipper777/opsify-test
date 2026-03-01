import { supabase } from "@/integrations/supabase/client";

export const sendWebhook = async (formData: Record<string, any>) => {
  try {
    const { data: settings } = await supabase
      .from("site_settings")
      .select("webhook_url")
      .limit(1)
      .single();

    const url = settings?.webhook_url;
    if (!url) return;

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        submitted_at: new Date().toISOString(),
        fields: formData,
      }),
    }).catch(() => {});
  } catch {
    // silent
  }
};
