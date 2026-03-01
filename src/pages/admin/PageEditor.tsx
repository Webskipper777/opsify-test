import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Loader2, ArrowLeft, Plus, ChevronUp, ChevronDown, Trash2, Save, Globe, Eye, EyeOff, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Block, BLOCK_TYPES } from "@/components/admin/block-editors/types";
import BlockEditor from "@/components/admin/BlockEditor";
import BlockPreview from "@/components/admin/BlockPreview";
import { Json } from "@/integrations/supabase/types";
import VersionHistoryDialog from "@/components/admin/VersionHistoryDialog";

const PageEditor = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [adminName, setAdminName] = useState("");
  const [browserTitle, setBrowserTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [dirty, setDirty] = useState(false);
  const [previewBlockId, setPreviewBlockId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const { data: page, isLoading } = useQuery({
    queryKey: ["admin-page", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("pages").select("*").eq("id", id!).single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (page) {
      setAdminName(page.admin_name);
      setBrowserTitle(page.browser_title);
      setSlug(page.slug);
      const content = Array.isArray(page.draft_content) ? page.draft_content : [];
      setBlocks(content as unknown as Block[]);
      setDirty(false);
    }
  }, [page]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("pages")
        .update({
          admin_name: adminName,
          browser_title: browserTitle,
          slug,
          draft_content: blocks as unknown as Json,
        })
        .eq("id", id!);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-page", id] });
      queryClient.invalidateQueries({ queryKey: ["admin-pages"] });
      setDirty(false);
      toast({ title: "Draft saved" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const publishMutation = useMutation({
    mutationFn: async () => {
      // Save version snapshot first (count existing to generate label)
      const { count } = await supabase
        .from("page_versions" as any)
        .select("*", { count: "exact", head: true })
        .eq("page_id", id!);
      const label = `v${(count ?? 0) + 1}`;
      await supabase.from("page_versions" as any).insert({
        page_id: id,
        content: blocks as unknown as Json,
        label,
      });

      const { error } = await supabase
        .from("pages")
        .update({
          admin_name: adminName,
          browser_title: browserTitle,
          slug,
          draft_content: blocks as unknown as Json,
          live_content: blocks as unknown as Json,
          is_published: true,
        })
        .eq("id", id!);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-page", id] });
      queryClient.invalidateQueries({ queryKey: ["admin-pages"] });
      queryClient.invalidateQueries({ queryKey: ["page-versions", id] });
      setDirty(false);
      toast({ title: "Published!" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const markDirty = () => setDirty(true);

  const addBlock = (type: string) => {
    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      visible: true,
      sort_order: blocks.length,
      data: {},
    };
    setBlocks((prev) => [...prev, newBlock]);
    markDirty();
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    copy.forEach((b, i) => (b.sort_order = i));
    setBlocks(copy);
    markDirty();
  };

  const deleteBlock = (index: number) => {
    setBlocks((prev) => prev.filter((_, i) => i !== index));
    markDirty();
  };

  const toggleBlockVisibility = (index: number) => {
    setBlocks((prev) => prev.map((b, i) => (i === index ? { ...b, visible: !b.visible } : b)));
    markDirty();
  };

  const updateBlockData = (index: number, data: Record<string, any>) => {
    setBlocks((prev) => prev.map((b, i) => (i === index ? { ...b, data } : b)));
    markDirty();
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Button variant="ghost" size="sm" onClick={() => navigate("/admin/pages")}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending || !dirty}>
            {saveMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-1" />}
            Save Draft
          </Button>
          <Button size="sm" onClick={() => publishMutation.mutate()} disabled={publishMutation.isPending}>
            {publishMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Globe className="h-4 w-4 mr-1" />}
            Publish
          </Button>
          <Button variant="outline" size="sm" onClick={() => setHistoryOpen(true)}>
            <Clock className="h-4 w-4 mr-1" /> History
          </Button>
        </div>
      </div>

      {/* Metadata */}
      <Card>
        <CardHeader className="py-3"><CardTitle className="text-sm">Page Settings</CardTitle></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          <div><Label>Admin Name</Label><Input value={adminName} onChange={(e) => { setAdminName(e.target.value); markDirty(); }} /></div>
          <div><Label>Browser Title</Label><Input value={browserTitle} onChange={(e) => { setBrowserTitle(e.target.value); markDirty(); }} /></div>
          <div><Label>Slug</Label><Input value={slug} onChange={(e) => { setSlug(e.target.value); markDirty(); }} /></div>
        </CardContent>
      </Card>

      {/* Blocks */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">Content Blocks</h3>
        {blocks.map((block, i) => {
          const label = BLOCK_TYPES.find((t) => t.value === block.type)?.label ?? block.type;
          return (
            <Card key={block.id} className={!block.visible ? "opacity-50" : ""}>
              <CardHeader className="py-2 px-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{label}</span>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setPreviewBlockId(previewBlockId === block.id ? null : block.id)}>
                      {previewBlockId === block.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Switch checked={block.visible} onCheckedChange={() => toggleBlockVisibility(i)} />
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => moveBlock(i, -1)} disabled={i === 0}><ChevronUp className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => moveBlock(i, 1)} disabled={i === blocks.length - 1}><ChevronDown className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => deleteBlock(i)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <BlockEditor block={block} onChange={(data) => updateBlockData(i, data)} />
                {previewBlockId === block.id && <BlockPreview block={block} />}
              </CardContent>
            </Card>
          );
        })}

        {/* Add Block */}
        <div className="flex items-center gap-2">
          <Select onValueChange={addBlock}>
            <SelectTrigger className="w-[200px]"><SelectValue placeholder="Add block…" /></SelectTrigger>
            <SelectContent>
              {BLOCK_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {id && (
        <VersionHistoryDialog
          open={historyOpen}
          onOpenChange={setHistoryOpen}
          pageId={id}
          onRestore={(content) => {
            setBlocks(content as unknown as Block[]);
            setDirty(true);
          }}
        />
      )}
    </div>
  );
};

export default PageEditor;
