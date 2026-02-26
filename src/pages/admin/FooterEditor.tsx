import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, GripVertical } from "lucide-react";

const FooterEditor = () => {
  const queryClient = useQueryClient();

  const { data: settings, isLoading: settingsLoading } = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").limit(1).single();
      if (error) throw error;
      return data;
    },
  });

  const { data: footerLinks, isLoading: linksLoading } = useQuery({
    queryKey: ["footer-nav-items"],
    queryFn: async () => {
      const { data, error } = await supabase.from("footer_nav_items").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const [footerText, setFooterText] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [linkedinVisible, setLinkedinVisible] = useState(true);

  useEffect(() => {
    if (settings) {
      setFooterText(settings.footer_text);
      setLinkedinUrl(settings.linkedin_url);
      setLinkedinVisible(settings.linkedin_visible);
    }
  }, [settings]);

  const saveSettings = useMutation({
    mutationFn: async () => {
      if (!settings) return;
      const { error } = await supabase.from("site_settings").update({
        footer_text: footerText,
        linkedin_url: linkedinUrl,
        linkedin_visible: linkedinVisible,
        updated_at: new Date().toISOString(),
      }).eq("id", settings.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      toast({ title: "Footer settings saved" });
    },
    onError: () => toast({ title: "Error saving", variant: "destructive" }),
  });

  const addLink = useMutation({
    mutationFn: async () => {
      const maxOrder = footerLinks ? Math.max(...footerLinks.map((i) => i.sort_order), -1) + 1 : 0;
      const { error } = await supabase.from("footer_nav_items").insert({ label: "New Link", anchor: "#", sort_order: maxOrder });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-nav-items"] });
      toast({ title: "Link added" });
    },
  });

  const updateLink = useMutation({
    mutationFn: async (item: any) => {
      const { error } = await supabase.from("footer_nav_items").update({
        label: item.label, anchor: item.anchor, visible: item.visible, sort_order: item.sort_order,
      }).eq("id", item.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-nav-items"] });
      toast({ title: "Link updated" });
    },
  });

  const deleteLink = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("footer_nav_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-nav-items"] });
      toast({ title: "Link deleted" });
    },
  });

  const isLoading = settingsLoading || linksLoading;
  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Footer Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Footer Text</Label>
            <Textarea value={footerText} onChange={(e) => setFooterText(e.target.value)} rows={2} />
          </div>
          <div className="space-y-2">
            <Label>LinkedIn URL</Label>
            <Input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <Label>Show LinkedIn</Label>
            <Switch checked={linkedinVisible} onCheckedChange={setLinkedinVisible} />
          </div>
          <Button onClick={() => saveSettings.mutate()} disabled={saveSettings.isPending}>
            {saveSettings.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : "Save Footer Settings"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Footer Links</CardTitle>
          <Button size="sm" variant="outline" onClick={() => addLink.mutate()}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {footerLinks?.map((item) => (
              <FooterLinkRow
                key={item.id}
                item={item}
                onSave={(updated) => updateLink.mutate(updated)}
                onDelete={() => deleteLink.mutate(item.id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const FooterLinkRow = ({ item, onSave, onDelete }: { item: any; onSave: (item: any) => void; onDelete: () => void }) => {
  const [local, setLocal] = useState(item);

  const handleBlur = () => {
    if (JSON.stringify(local) !== JSON.stringify(item)) onSave(local);
  };

  return (
    <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
      <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
      <Input value={local.label} onChange={(e) => setLocal((p: any) => ({ ...p, label: e.target.value }))} onBlur={handleBlur} className="max-w-[140px]" placeholder="Label" />
      <Input value={local.anchor} onChange={(e) => setLocal((p: any) => ({ ...p, anchor: e.target.value }))} onBlur={handleBlur} className="max-w-[160px]" placeholder="Anchor" />
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Visible</span>
        <Switch checked={local.visible} onCheckedChange={(v) => { const u = { ...local, visible: v }; setLocal(u); onSave(u); }} />
      </div>
      <Input value={String(local.sort_order)} onChange={(e) => setLocal((p: any) => ({ ...p, sort_order: Number(e.target.value) || 0 }))} onBlur={handleBlur} className="max-w-[60px]" type="number" />
      <Button variant="ghost" size="icon" className="shrink-0 text-destructive" onClick={onDelete}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default FooterEditor;
