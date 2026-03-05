import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, GripVertical } from "lucide-react";
import ImageUpload from "@/components/admin/ImageUpload";

type NavItem = {
  id: string;
  label: string;
  anchor: string;
  visible: boolean;
  sort_order: number;
  is_cta: boolean;
  cta_url: string | null;
};

const HeaderEditor = () => {
  const queryClient = useQueryClient();

  const { data: settings } = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const { data: items, isLoading } = useQuery({
    queryKey: ["nav-items"],
    queryFn: async () => {
      const { data, error } = await supabase.from("nav_items").select("*").order("sort_order");
      if (error) throw error;
      return data as NavItem[];
    },
  });

  const faviconMutation = useMutation({
    mutationFn: async (url: string) => {
      if (!settings?.id) return;
      const { error } = await supabase.from("site_settings").update({ favicon_url: url }).eq("id", settings.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      toast({ title: "Favicon updated" });
    },
    onError: () => toast({ title: "Error updating favicon", variant: "destructive" }),
  });

  const logoMutation = useMutation({
    mutationFn: async (url: string) => {
      if (!settings?.id) return;
      const { error } = await supabase.from("site_settings").update({ logo_url: url }).eq("id", settings.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      toast({ title: "Logo updated" });
    },
    onError: () => toast({ title: "Error updating logo", variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: async (item: NavItem) => {
      const { error } = await supabase.from("nav_items").update({
        label: item.label, anchor: item.anchor, visible: item.visible,
        sort_order: item.sort_order, is_cta: item.is_cta, cta_url: item.cta_url,
      }).eq("id", item.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nav-items"] });
      toast({ title: "Nav item updated" });
    },
    onError: () => toast({ title: "Error updating", variant: "destructive" }),
  });

  const addMutation = useMutation({
    mutationFn: async () => {
      const maxOrder = items ? Math.max(...items.map((i) => i.sort_order), -1) + 1 : 0;
      const { error } = await supabase.from("nav_items").insert({ label: "New Link", anchor: "#", sort_order: maxOrder });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nav-items"] });
      toast({ title: "Nav item added" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("nav_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nav-items"] });
      toast({ title: "Nav item deleted" });
    },
  });

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Favicon & Logo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-medium mb-2">Favicon</p>
              <ImageUpload
                value={settings?.favicon_url ?? ""}
                onChange={(url) => faviconMutation.mutate(url)}
                placeholder="Paste favicon URL or upload…"
              />
            </div>
            <div>
              <p className="text-xs font-medium mb-2">Logo</p>
              <ImageUpload
                value={settings?.logo_url ?? ""}
                onChange={(url) => logoMutation.mutate(url)}
                placeholder="Paste logo URL or upload…"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Navigation Items</CardTitle>
          <Button size="sm" variant="outline" onClick={() => addMutation.mutate()}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {items?.map((item) => (
              <NavItemRow key={item.id} item={item} onSave={(updated) => updateMutation.mutate(updated)} onDelete={() => deleteMutation.mutate(item.id)} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const NavItemRow = ({ item, onSave, onDelete }: { item: NavItem; onSave: (item: NavItem) => void; onDelete: () => void }) => {
  const [local, setLocal] = useState(item);
  const handleBlur = () => { if (JSON.stringify(local) !== JSON.stringify(item)) onSave(local); };

  return (
    <div className="flex items-center gap-3 p-3 border border-border rounded-lg">
      <GripVertical className="h-4 w-4 text-muted-foreground shrink-0 cursor-grab" />
      <Input value={local.label} onChange={(e) => setLocal((p) => ({ ...p, label: e.target.value }))} onBlur={handleBlur} className="max-w-[140px]" placeholder="Label" />
      <Input value={local.anchor} onChange={(e) => setLocal((p) => ({ ...p, anchor: e.target.value }))} onBlur={handleBlur} className="max-w-[160px]" placeholder="Anchor" />
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Visible</span>
        <Switch checked={local.visible} onCheckedChange={(v) => { const u = { ...local, visible: v }; setLocal(u); onSave(u); }} />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">CTA</span>
        <Switch checked={local.is_cta} onCheckedChange={(v) => { const u = { ...local, is_cta: v }; setLocal(u); onSave(u); }} />
      </div>
      <Input value={String(local.sort_order)} onChange={(e) => setLocal((p) => ({ ...p, sort_order: Number(e.target.value) || 0 }))} onBlur={handleBlur} className="max-w-[60px]" type="number" />
      <Button variant="ghost" size="icon" className="shrink-0 text-destructive" onClick={onDelete}><Trash2 className="h-4 w-4" /></Button>
    </div>
  );
};

export default HeaderEditor;
