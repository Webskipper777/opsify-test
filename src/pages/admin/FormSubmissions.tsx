import { useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Loader2, Trash2, Download, Eye, Send } from "lucide-react";
import { toast } from "sonner";
import { sendWebhook } from "@/lib/sendWebhook";
import { format } from "date-fns";

const formatValue = (v: unknown): string => {
  if (v == null) return "—";
  if (Array.isArray(v)) return v.join("; ");
  if (typeof v === "string") return v || "—";
  return JSON.stringify(v);
};

const FormSubmissions = () => {
  const queryClient = useQueryClient();

  const { data: formFields } = useQuery({
    queryKey: ["form-fields-order"],
    queryFn: async () => {
      const { data, error } = await supabase.from("form_fields").select("label, sort_order").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const { data: submissions, isLoading } = useQuery({
    queryKey: ["admin-form-submissions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("form_submissions").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("form_submissions").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-form-submissions"] });
      toast.success("Submission deleted");
    },
    onError: (e) => toast.error(e.message),
  });

  const orderedKeys = useMemo(() => {
    if (formFields?.length) return formFields.map(f => f.label);
    // Fallback to Set-based if no form_fields
    if (!submissions?.length) return [];
    const keys = new Set<string>();
    submissions.forEach(s => {
      if (s.data && typeof s.data === "object" && !Array.isArray(s.data)) {
        Object.keys(s.data).forEach(k => keys.add(k));
      }
    });
    return Array.from(keys);
  }, [formFields, submissions]);

  const exportCSV = () => {
    if (!submissions?.length) return;
    const headers = ["created_at", ...orderedKeys];
    const rows = submissions.map(s => {
      const d = (s.data && typeof s.data === "object" && !Array.isArray(s.data)) ? s.data as Record<string, unknown> : {};
      return [format(new Date(s.created_at), "yyyy-MM-dd HH:mm"), ...orderedKeys.map(k => formatValue(d[k]))];
    });
    const csv = [headers.join(","), ...rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `submissions-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{submissions?.length ?? 0} submissions</p>
        <Button size="sm" variant="outline" onClick={exportCSV} disabled={!submissions?.length}>
          <Download className="h-4 w-4 mr-1" />Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="whitespace-nowrap">Date</TableHead>
              {orderedKeys.map(k => <TableHead key={k} className="whitespace-nowrap">{k}</TableHead>)}
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions?.map(s => {
              const d = (s.data && typeof s.data === "object" && !Array.isArray(s.data)) ? s.data as Record<string, unknown> : {};
              return (
                <TableRow key={s.id}>
                  <TableCell className="whitespace-nowrap text-sm">{format(new Date(s.created_at), "dd.MM.yyyy HH:mm")}</TableCell>
                  {orderedKeys.map(k => (
                    <TableCell key={k} className="text-sm max-w-[200px] truncate">{formatValue(d[k])}</TableCell>
                  ))}
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Dialog>
                        <DialogTrigger asChild><Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3 w-3" /></Button></DialogTrigger>
                        <DialogContent>
                          <DialogHeader><DialogTitle>Submission Details</DialogTitle></DialogHeader>
                          <div className="space-y-2 text-sm">
                            <p className="text-muted-foreground">{format(new Date(s.created_at), "dd.MM.yyyy HH:mm:ss")}</p>
                            {orderedKeys.map(k => (
                              <div key={k}><span className="font-medium">{k}:</span> {formatValue(d[k])}</div>
                            ))}
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="icon" className="h-7 w-7" title="Send to webhook" onClick={async () => { await sendWebhook(d); toast.success("Sent to webhook"); }}><Send className="h-3 w-3" /></Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><Trash2 className="h-3 w-3" /></Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Delete submission?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => deleteMutation.mutate(s.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {!submissions?.length && (
              <TableRow><TableCell colSpan={orderedKeys.length + 2} className="text-center text-muted-foreground py-8">No submissions yet</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FormSubmissions;
