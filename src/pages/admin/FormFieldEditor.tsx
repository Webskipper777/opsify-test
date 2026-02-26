import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, ArrowUp, ArrowDown, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

type FieldType = Database["public"]["Enums"]["field_type"];
type FormField = Database["public"]["Tables"]["form_fields"]["Row"];

const FIELD_TYPES: FieldType[] = ["text", "email", "phone", "textarea", "checkbox", "multi_select", "single_select"];

const emptyField = {
  label: "",
  field_type: "text" as FieldType,
  placeholder: "",
  required: false,
  visible: true,
  options: "",
};

const FormFieldEditor = () => {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyField);

  const { data: fields, isLoading } = useQuery({
    queryKey: ["admin-form-fields"],
    queryFn: async () => {
      const { data, error } = await supabase.from("form_fields").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (payload: { id?: string; label: string; field_type: FieldType; placeholder: string | null; required: boolean; visible: boolean; options: any; sort_order?: number }) => {
      const { id, ...rest } = payload;
      if (id) {
        const { error } = await supabase.from("form_fields").update(rest).eq("id", id);
        if (error) throw error;
      } else {
        const maxOrder = fields?.length ? Math.max(...fields.map(f => f.sort_order)) + 1 : 0;
        const { error } = await supabase.from("form_fields").insert({ ...rest, sort_order: maxOrder });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-form-fields"] });
      toast.success(editingId ? "Field updated" : "Field added");
      closeDialog();
    },
    onError: (e) => toast.error(e.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("form_fields").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-form-fields"] });
      toast.success("Field deleted");
    },
    onError: (e) => toast.error(e.message),
  });

  const reorderMutation = useMutation({
    mutationFn: async ({ id, newOrder, swapId, swapOrder }: { id: string; newOrder: number; swapId: string; swapOrder: number }) => {
      const { error: e1 } = await supabase.from("form_fields").update({ sort_order: newOrder }).eq("id", id);
      if (e1) throw e1;
      const { error: e2 } = await supabase.from("form_fields").update({ sort_order: swapOrder }).eq("id", swapId);
      if (e2) throw e2;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-form-fields"] }),
    onError: (e) => toast.error(e.message),
  });

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyField);
  };

  const openEdit = (f: FormField) => {
    setEditingId(f.id);
    setForm({
      label: f.label,
      field_type: f.field_type,
      placeholder: f.placeholder ?? "",
      required: f.required,
      visible: f.visible,
      options: f.options ? JSON.stringify(f.options, null, 2) : "",
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.label.trim()) { toast.error("Label is required"); return; }
    let parsedOptions = null;
    if (form.options.trim() && ["multi_select", "single_select"].includes(form.field_type)) {
      try { parsedOptions = JSON.parse(form.options); } catch { toast.error("Invalid JSON in options"); return; }
    }
    saveMutation.mutate({
      id: editingId ?? undefined,
      label: form.label,
      field_type: form.field_type,
      placeholder: form.placeholder || null,
      required: form.required,
      visible: form.visible,
      options: parsedOptions,
    });
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    if (!fields) return;
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= fields.length) return;
    reorderMutation.mutate({
      id: fields[index].id,
      newOrder: fields[swapIndex].sort_order,
      swapId: fields[swapIndex].id,
      swapOrder: fields[index].sort_order,
    });
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{fields?.length ?? 0} fields configured</p>
        <Dialog open={dialogOpen} onOpenChange={(v) => { if (!v) closeDialog(); else { setForm(emptyField); setEditingId(null); setDialogOpen(true); } }}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="h-4 w-4 mr-1" />Add Field</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editingId ? "Edit Field" : "Add Field"}</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Label</Label><Input value={form.label} onChange={e => setForm(p => ({ ...p, label: e.target.value }))} /></div>
              <div><Label>Type</Label>
                <Select value={form.field_type} onValueChange={v => setForm(p => ({ ...p, field_type: v as FieldType }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{FIELD_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Placeholder</Label><Input value={form.placeholder} onChange={e => setForm(p => ({ ...p, placeholder: e.target.value }))} /></div>
              {["multi_select", "single_select"].includes(form.field_type) && (
                <div><Label>Options (JSON array)</Label><Textarea value={form.options} onChange={e => setForm(p => ({ ...p, options: e.target.value }))} placeholder='["Option A","Option B"]' /></div>
              )}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2"><Switch checked={form.required} onCheckedChange={v => setForm(p => ({ ...p, required: v }))} /><Label>Required</Label></div>
                <div className="flex items-center gap-2"><Switch checked={form.visible} onCheckedChange={v => setForm(p => ({ ...p, visible: v }))} /><Label>Visible</Label></div>
              </div>
              <Button onClick={handleSave} disabled={saveMutation.isPending} className="w-full">
                {saveMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-1" />}{editingId ? "Update" : "Create"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Label</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Required</TableHead>
            <TableHead>Visible</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fields?.map((f, i) => (
            <TableRow key={f.id}>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleMove(i, -1)} disabled={i === 0}><ArrowUp className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleMove(i, 1)} disabled={i === (fields.length - 1)}><ArrowDown className="h-3 w-3" /></Button>
                </div>
              </TableCell>
              <TableCell className="font-medium">{f.label}</TableCell>
              <TableCell><Badge variant="outline">{f.field_type}</Badge></TableCell>
              <TableCell>{f.required ? "Yes" : "No"}</TableCell>
              <TableCell>{f.visible ? "Yes" : "No"}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(f)}><Pencil className="h-3 w-3" /></Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild><Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><Trash2 className="h-3 w-3" /></Button></AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader><AlertDialogTitle>Delete field "{f.label}"?</AlertDialogTitle><AlertDialogDescription>This cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                      <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => deleteMutation.mutate(f.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default FormFieldEditor;
