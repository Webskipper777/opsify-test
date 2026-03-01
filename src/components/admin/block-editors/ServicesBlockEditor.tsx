import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const ServicesBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const cards: { icon: string; title: string; description: string }[] = d.items ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });
  const setCard = (i: number, key: string, value: string) => {
    const copy = [...cards];
    copy[i] = { ...copy[i], [key]: value };
    set("items", copy);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
      </div>
      <Label>Solution Cards</Label>
      {cards.map((card, i) => (
        <div key={i} className="flex gap-2 items-end flex-wrap">
          <div className="w-24"><Input placeholder="Icon" value={card.icon} onChange={(e) => setCard(i, "icon", e.target.value)} /></div>
          <div className="flex-1 min-w-[120px]"><Input placeholder="Title" value={card.title} onChange={(e) => setCard(i, "title", e.target.value)} /></div>
          <div className="flex-1 min-w-[120px]"><Input placeholder="Description" value={card.description} onChange={(e) => setCard(i, "description", e.target.value)} /></div>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("items", cards.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("items", [...cards, { icon: "", title: "", description: "" }])}><Plus className="h-4 w-4 mr-1" /> Add Card</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default ServicesBlockEditor;
