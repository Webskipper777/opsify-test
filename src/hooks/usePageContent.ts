import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Block } from "@/components/admin/block-editors/types";

export const usePageContent = (slug: string) => {
  return useQuery({
    queryKey: ["page-content", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("pages")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const blocks = (data.live_content as unknown as Block[]) ?? [];
      return {
        ...data,
        blocks: blocks.filter(b => b.visible).sort((a, b) => a.sort_order - b.sort_order),
      };
    },
    staleTime: 2 * 60 * 1000,
  });
};
