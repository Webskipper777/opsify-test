import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, RotateCcw } from "lucide-react";
import { Json } from "@/integrations/supabase/types";

interface Version {
  id: string;
  label: string | null;
  content: Json;
  published_at: string;
}

interface VersionHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pageId: string;
  onRestore: (content: Json) => void;
}

const VersionHistoryDialog = ({ open, onOpenChange, pageId, onRestore }: VersionHistoryDialogProps) => {
  const { data: versions, isLoading } = useQuery({
    queryKey: ["page-versions", pageId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("page_versions" as any)
        .select("*")
        .eq("page_id", pageId)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data as unknown as Version[];
    },
    enabled: open,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[70vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>История версий</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : !versions?.length ? (
          <p className="text-sm text-muted-foreground py-4">Нет сохранённых версий. Версия создаётся при каждой публикации.</p>
        ) : (
          <div className="space-y-2">
            {versions.map((v) => (
              <div key={v.id} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-sm font-medium">{v.label ?? "—"}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(v.published_at).toLocaleString("ru-RU")}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onRestore(v.content);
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

export default VersionHistoryDialog;
