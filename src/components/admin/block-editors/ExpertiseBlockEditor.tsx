import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const ExpertiseBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const items: { name: string; icon: string }[] = d.items ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });
  const setItem = (i: number, key: string, value: string) => {
    const copy = [...items];
    copy[i] = { ...copy[i], [key]: value };
    set("items", copy);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
      </div>
      <Label>Items</Label>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-end">
          <div className="flex-1"><Input placeholder="Name" value={item.name} onChange={(e) => setItem(i, "name", e.target.value)} /></div>
          <div className="w-32"><Input placeholder="Icon class" value={item.icon} onChange={(e) => setItem(i, "icon", e.target.value)} /></div>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("items", items.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("items", [...items, { name: "", icon: "" }])}><Plus className="h-4 w-4 mr-1" /> Add Item</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default ExpertiseBlockEditor;
