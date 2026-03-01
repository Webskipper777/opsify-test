import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const CTABlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const benefits: string[] = d.benefits ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Heading</Label><Input value={d.heading ?? ""} onChange={(e) => set("heading", e.target.value)} /></div>
        <div><Label>Subtext</Label><Input value={d.subtext ?? ""} onChange={(e) => set("subtext", e.target.value)} /></div>
        <div><Label>Button Text</Label><Input value={d.button_text ?? ""} onChange={(e) => set("button_text", e.target.value)} /></div>
      </div>
      <Label>Benefits</Label>
      {benefits.map((b, i) => (
        <div key={i} className="flex gap-2">
          <Input value={b} onChange={(e) => { const copy = [...benefits]; copy[i] = e.target.value; set("benefits", copy); }} />
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("benefits", benefits.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("benefits", [...benefits, ""])}><Plus className="h-4 w-4 mr-1" /> Add Benefit</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default CTABlockEditor;
