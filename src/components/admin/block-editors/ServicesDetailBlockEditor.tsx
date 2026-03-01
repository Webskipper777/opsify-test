import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

interface ServiceGroup {
  title: string;
  accent: string;
  items: string[];
}

const ServicesDetailBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const groups: ServiceGroup[] = d.groups ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });

  const setGroup = (i: number, key: string, value: any) => {
    const copy = [...groups];
    copy[i] = { ...copy[i], [key]: value };
    set("groups", copy);
  };

  const setGroupItem = (gi: number, ii: number, value: string) => {
    const copy = [...groups];
    const items = [...copy[gi].items];
    items[ii] = value;
    copy[gi] = { ...copy[gi], items };
    set("groups", copy);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
      </div>
      <Label>Service Groups</Label>
      {groups.map((group, gi) => (
        <div key={gi} className="border rounded-md p-3 space-y-2">
          <div className="flex gap-2 items-end">
            <div className="flex-1"><Input placeholder="Group Title" value={group.title} onChange={(e) => setGroup(gi, "title", e.target.value)} /></div>
            <div className="w-28"><Input placeholder="Accent color" value={group.accent} onChange={(e) => setGroup(gi, "accent", e.target.value)} /></div>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("groups", groups.filter((_, j) => j !== gi))}><Trash2 className="h-4 w-4" /></Button>
          </div>
          {group.items.map((item, ii) => (
            <div key={ii} className="flex gap-2">
              <Input value={item} onChange={(e) => setGroupItem(gi, ii, e.target.value)} placeholder="Service item" />
              <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setGroup(gi, "items", group.items.filter((_, j) => j !== ii))}><Trash2 className="h-3 w-3" /></Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => setGroup(gi, "items", [...group.items, ""])}><Plus className="h-3 w-3 mr-1" /> Item</Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("groups", [...groups, { title: "", accent: "", items: [""] }])}><Plus className="h-4 w-4 mr-1" /> Add Group</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default ServicesDetailBlockEditor;
