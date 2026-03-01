import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

interface FAQItem {
  question: string;
  answer: string;
  visible: boolean;
}

const FAQBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const items: FAQItem[] = d.items ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });
  const setItem = (i: number, key: string, value: any) => {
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
      <Label>Q&A Pairs</Label>
      {items.map((item, i) => (
        <div key={i} className="border rounded-md p-3 space-y-2">
          <div className="flex items-center justify-between">
            <Switch checked={item.visible !== false} onCheckedChange={(v) => setItem(i, "visible", v)} />
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => set("items", items.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
          </div>
          <Input placeholder="Question" value={item.question} onChange={(e) => setItem(i, "question", e.target.value)} />
          <Textarea placeholder="Answer" value={item.answer} onChange={(e) => setItem(i, "answer", e.target.value)} rows={2} />
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("items", [...items, { question: "", answer: "", visible: true }])}><Plus className="h-4 w-4 mr-1" /> Add Q&A</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default FAQBlockEditor;
