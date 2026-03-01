import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { History, Loader2 } from "lucide-react";
import SettingsVersionDialog from "@/components/admin/SettingsVersionDialog";

const FONT_OPTIONS = [
  "Inter", "Roboto", "Open Sans", "Lato", "Montserrat", "Poppins", "Raleway",
  "Nunito", "Source Sans Pro", "PT Sans", "Work Sans", "DM Sans",
  "Plus Jakarta Sans", "Outfit", "Space Grotesk", "Manrope", "Figtree", "Geist",
];

const SettingsPage = () => {
  const queryClient = useQueryClient();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [form, setForm] = useState({
    font_family: "Inter",
    font_size_title: "2.25rem",
    font_size_subtitle: "1.125rem",
    font_size_normal: "1rem",
    font_size_small: "0.875rem",
  });
  const [webhookUrl, setWebhookUrl] = useState("");

  const { data: settings, isLoading } = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").limit(1).single();
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (settings) {
      setForm({
        font_family: settings.font_family,
        font_size_title: settings.font_size_title,
        font_size_subtitle: settings.font_size_subtitle,
        font_size_normal: settings.font_size_normal,
        font_size_small: settings.font_size_small,
      });
      setWebhookUrl((settings as any).webhook_url ?? "");
    }
  }, [settings]);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!settings) return;
      // Save current settings as a version before updating
      await supabase.from("settings_versions" as any).insert({
        settings_data: {
          font_family: settings.font_family,
          font_size_title: settings.font_size_title,
          font_size_subtitle: settings.font_size_subtitle,
          font_size_normal: settings.font_size_normal,
          font_size_small: settings.font_size_small,
        },
      } as any);

      const { error } = await supabase
        .from("site_settings")
        .update({ ...form, updated_at: new Date().toISOString() })
        .eq("id", settings.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      queryClient.invalidateQueries({ queryKey: ["settings-versions"] });
      toast({ title: "Settings saved" });
    },
    onError: () => toast({ title: "Error saving settings", variant: "destructive" }),
  });

  const handleRestore = (data: Record<string, string>) => {
    setForm({
      font_family: data.font_family ?? "Inter",
      font_size_title: data.font_size_title ?? "2.25rem",
      font_size_subtitle: data.font_size_subtitle ?? "1.125rem",
      font_size_normal: data.font_size_normal ?? "1rem",
      font_size_small: data.font_size_small ?? "0.875rem",
    });
    toast({ title: "Настройки восстановлены. Нажмите Save для применения." });
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Typography</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setHistoryOpen(true)}>
              <History className="h-4 w-4 mr-1" /> History
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Font Family</Label>
            <Select value={form.font_family} onValueChange={(v) => setForm((p) => ({ ...p, font_family: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {FONT_OPTIONS.map((f) => (
                  <SelectItem key={f} value={f}>{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "font_size_title" as const, label: "Title Size" },
              { key: "font_size_subtitle" as const, label: "Subtitle Size" },
              { key: "font_size_normal" as const, label: "Normal Size" },
              { key: "font_size_small" as const, label: "Small Size" },
            ].map(({ key, label }) => (
              <div key={key} className="space-y-2">
                <Label>{label}</Label>
                <Input value={form[key]} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
          </div>

          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
            {mutation.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : "Save Settings"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Integrations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Webhook URL (Make.com / n8n)</Label>
            <Input
              placeholder="https://hook.eu2.make.com/... or https://your-n8n.com/webhook/..."
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Form submissions will be POSTed as JSON to this URL.</p>
          </div>
          <Button
            onClick={async () => {
              if (!settings) return;
              const { error } = await supabase
                .from("site_settings")
                .update({ webhook_url: webhookUrl, updated_at: new Date().toISOString() } as any)
                .eq("id", settings.id);
              if (error) toast({ title: "Error", variant: "destructive" });
              else toast({ title: "Webhook URL saved" });
            }}
          >
            Save Webhook
          </Button>
        </CardContent>
      </Card>

      <SettingsVersionDialog open={historyOpen} onOpenChange={setHistoryOpen} onRestore={handleRestore} />
    </div>
  );
};

export default SettingsPage;
