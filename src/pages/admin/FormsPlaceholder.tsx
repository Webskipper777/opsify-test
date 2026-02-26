import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

const FormsPlaceholder = () => {
  const { data: fields, isLoading } = useQuery({
    queryKey: ["admin-form-fields"],
    queryFn: async () => {
      const { data, error } = await supabase.from("form_fields").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm text-muted-foreground">Form field editor coming in Phase 4. Current fields:</p>
      {fields?.map((f) => (
        <Card key={f.id}>
          <CardHeader className="py-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">{f.label}</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline">{f.field_type}</Badge>
                {f.required && <Badge variant="destructive">Required</Badge>}
              </div>
            </div>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-xs text-muted-foreground">Placeholder: {f.placeholder ?? "—"}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FormsPlaceholder;
