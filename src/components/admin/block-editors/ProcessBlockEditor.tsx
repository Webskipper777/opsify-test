import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import ImageUpload from "@/components/admin/ImageUpload";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const ProcessBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const steps: { number: string; title: string; description: string; image: string }[] = d.steps ?? [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });
  const setStep = (i: number, key: string, value: string) => {
    const copy = [...steps];
    copy[i] = { ...copy[i], [key]: value };
    set("steps", copy);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
      </div>
      <Label>Steps</Label>
      {steps.map((step, i) => (
        <div key={i} className="border rounded-md p-3 space-y-2">
          <div className="flex gap-2">
            <div className="w-16"><Input placeholder="#" value={step.number} onChange={(e) => setStep(i, "number", e.target.value)} /></div>
            <div className="flex-1"><Input placeholder="Title" value={step.title} onChange={(e) => setStep(i, "title", e.target.value)} /></div>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("steps", steps.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
          </div>
          <Textarea placeholder="Description" value={step.description} onChange={(e) => setStep(i, "description", e.target.value)} rows={2} />
          <ImageUpload value={step.image} onChange={(url) => setStep(i, "image", url)} placeholder="Image URL" />
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("steps", [...steps, { number: String(steps.length + 1), title: "", description: "", image: "" }])}><Plus className="h-4 w-4 mr-1" /> Add Step</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default ProcessBlockEditor;
