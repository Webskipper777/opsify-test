import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, Type } from "lucide-react";
import { useState } from "react";

const FONT_OPTIONS = [
  "__default__", "Inter", "Roboto", "Open Sans", "Lato", "Montserrat", "Poppins", "Raleway",
  "Nunito", "Source Sans Pro", "PT Sans", "Work Sans", "DM Sans",
  "Plus Jakarta Sans", "Outfit", "Space Grotesk", "Manrope", "Figtree", "Geist",
];

interface TypographyOverride {
  font_family?: string;
  font_size_title?: string;
  font_size_subtitle?: string;
  font_size_normal?: string;
}

interface Props {
  typography: TypographyOverride | undefined;
  onChange: (typography: TypographyOverride) => void;
  fields?: ("font_family" | "font_size_title" | "font_size_subtitle" | "font_size_normal")[];
}

const TypographyOverrideEditor = ({
  typography,
  onChange,
  fields = ["font_family", "font_size_title", "font_size_subtitle"],
}: Props) => {
  const [open, setOpen] = useState(false);
  const t = typography ?? {};
  const set = (key: string, value: string) => onChange({ ...t, [key]: value });

  const hasOverrides = Object.values(t).some(Boolean);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-between text-xs h-8">
          <span className="flex items-center gap-1.5">
            <Type className="h-3.5 w-3.5" />
            Typography Override
            {hasOverrides && <span className="text-primary">●</span>}
          </span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2 space-y-3">
        <p className="text-[11px] text-muted-foreground">Оставьте пустым для использования глобальных настроек.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.includes("font_family") && (
            <div className="space-y-1">
              <Label className="text-xs">Font Family</Label>
              <Select value={t.font_family || "__default__"} onValueChange={(v) => set("font_family", v === "__default__" ? "" : v)}>
                <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Global default" /></SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((f) => (
                    <SelectItem key={f} value={f}>{f === "__default__" ? "— Global default —" : f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {fields.includes("font_size_title") && (
            <div className="space-y-1">
              <Label className="text-xs">Title Size</Label>
              <Input className="h-8 text-xs" placeholder="e.g. 3rem" value={t.font_size_title ?? ""} onChange={(e) => set("font_size_title", e.target.value)} />
            </div>
          )}
          {fields.includes("font_size_subtitle") && (
            <div className="space-y-1">
              <Label className="text-xs">Subtitle Size</Label>
              <Input className="h-8 text-xs" placeholder="e.g. 1.25rem" value={t.font_size_subtitle ?? ""} onChange={(e) => set("font_size_subtitle", e.target.value)} />
            </div>
          )}
          {fields.includes("font_size_normal") && (
            <div className="space-y-1">
              <Label className="text-xs">Normal Size</Label>
              <Input className="h-8 text-xs" placeholder="e.g. 1rem" value={t.font_size_normal ?? ""} onChange={(e) => set("font_size_normal", e.target.value)} />
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default TypographyOverrideEditor;
