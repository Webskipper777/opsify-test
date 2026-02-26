import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Globe, Inbox, Clock } from "lucide-react";
import { format } from "date-fns";

const Dashboard = () => {
  const { data: pages } = useQuery({
    queryKey: ["admin-pages-count"],
    queryFn: async () => {
      const { data } = await supabase.from("pages").select("id, is_published");
      return data ?? [];
    },
  });

  const { data: submissions } = useQuery({
    queryKey: ["admin-submissions"],
    queryFn: async () => {
      const { data } = await supabase
        .from("form_submissions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10);
      return data ?? [];
    },
  });

  const totalPages = pages?.length ?? 0;
  const publishedPages = pages?.filter((p) => p.is_published).length ?? 0;
  const totalSubmissions = submissions?.length ?? 0;

  const stats = [
    { label: "Total Pages", value: totalPages, icon: FileText },
    { label: "Published", value: publishedPages, icon: Globe },
    { label: "Submissions", value: totalSubmissions, icon: Inbox },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <s.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          {submissions && submissions.length > 0 ? (
            <div className="space-y-3">
              {submissions.map((sub: any) => (
                <div key={sub.id} className="flex items-start justify-between border-b border-border pb-3 last:border-0">
                  <div className="text-sm">
                    <p className="font-medium text-foreground">
                      {(sub.data as any)?.["First Name"] ?? ""} {(sub.data as any)?.["Last Name"] ?? ""}
                    </p>
                    <p className="text-muted-foreground">{(sub.data as any)?.["Email Address"] ?? ""}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {format(new Date(sub.created_at), "MMM d, HH:mm")}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No submissions yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
