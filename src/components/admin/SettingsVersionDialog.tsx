import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, RotateCcw } from "lucide-react";

interface SettingsVersion {
  id: string;
  settings_data: Record<string, string>;
  created_at: string;
  label: string | null;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRestore: (data: Record<string, string>) => void;
}

const SettingsVersionDialog = ({ open, onOpenChange, onRestore }: Props) => {
  const { data: versions, isLoading } = useQuery({
    queryKey: ["settings-versions"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("settings_versions" as any)
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return data as unknown as SettingsVersion[];
    },
    enabled: open,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[70vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>История настроек шрифтов</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : !versions?.length ? (
          <p className="text-sm text-muted-foreground py-4">Нет сохранённых версий. Версия создаётся при каждом сохранении настроек.</p>
        ) : (
          <div className="space-y-2">
            {versions.map((v) => (
              <div key={v.id} className="flex items-start justify-between rounded-md border p-3 gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    {new Date(v.created_at).toLocaleString("ru-RU")}
                  </p>
                  <p className="text-xs mt-1">
                    <span className="font-medium">{v.settings_data.font_family}</span>
                    {" · "}Title: {v.settings_data.font_size_title}
                    {" · "}Sub: {v.settings_data.font_size_subtitle}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                  onClick={() => {
                    onRestore(v.settings_data);
                    onOpenChange(false);
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1" /> Восстановить
                </Button>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SettingsVersionDialog;
