import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const LeadFormBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
        <p className="text-xs text-muted-foreground col-span-full">Form fields are managed in the Forms section.</p>
      </div>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default LeadFormBlockEditor;
