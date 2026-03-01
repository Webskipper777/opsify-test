import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BlockEditorProps } from "./types";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const HeroBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
        <div><Label>Primary CTA Text</Label><Input value={d.primary_cta ?? ""} onChange={(e) => set("primary_cta", e.target.value)} /></div>
        <div><Label>Secondary CTA Text</Label><Input value={d.secondary_cta ?? ""} onChange={(e) => set("secondary_cta", e.target.value)} /></div>
        <div><Label>Secondary CTA Anchor</Label><Input value={d.secondary_anchor ?? ""} onChange={(e) => set("secondary_anchor", e.target.value)} placeholder="#section" /></div>
      </div>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default HeroBlockEditor;
