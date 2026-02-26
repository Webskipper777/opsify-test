import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

const PagesPlaceholder = () => {
  const { data: pages, isLoading } = useQuery({
    queryKey: ["admin-pages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("pages").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm text-muted-foreground">Page content editor coming in Phase 4. Current pages:</p>
      {pages?.map((page) => (
        <Card key={page.id}>
          <CardHeader className="py-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">{page.admin_name}</CardTitle>
              <Badge variant={page.is_published ? "default" : "secondary"}>
                {page.is_published ? "Published" : "Draft"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-xs text-muted-foreground">Slug: {page.slug} · Title: {page.browser_title}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PagesPlaceholder;
