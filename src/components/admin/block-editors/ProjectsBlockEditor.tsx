import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";
import { BlockEditorProps } from "./types";
import ImageUpload from "@/components/admin/ImageUpload";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  metrics: string | Array<{ label?: string; value?: string }>;
  images: string | string[];
  stack: string;
  testimonial: string | { text?: string; photo?: string; initials?: string; name?: string; role?: string };
}

const ProjectsBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;
  const projects: Project[] = Array.isArray(d.projects) ? d.projects : [];
  const set = (key: string, value: any) => onChange({ ...d, [key]: value });
  const setProject = (i: number, key: string, value: any) => {
    const copy = [...projects];
    copy[i] = { ...copy[i], [key]: value };
    set("projects", copy);
  };

  const toMetricsText = (metrics: Project["metrics"]): string => {
    if (typeof metrics === "string") return metrics;
    if (Array.isArray(metrics)) return metrics.map((m) => [m?.label, m?.value].filter(Boolean).join(": ")).filter(Boolean).join(", ");
    return "";
  };

  const getTestimonial = (t: Project["testimonial"]): { text: string; photo: string; initials: string; name: string; role: string } => {
    if (typeof t === "string") return { text: t, photo: "", initials: "", name: "", role: "" };
    if (t && typeof t === "object") return { text: t.text ?? "", photo: t.photo ?? "", initials: t.initials ?? "", name: t.name ?? "", role: t.role ?? "" };
    return { text: "", photo: "", initials: "", name: "", role: "" };
  };
  const setTestimonialField = (i: number, field: string, value: string) => {
    const current = getTestimonial(projects[i].testimonial);
    setProject(i, "testimonial", { ...current, [field]: value });
  };

  // Parse images from either array or comma-separated string
  const getImages = (p: Project): string[] => {
    if (Array.isArray(p.images)) return p.images;
    if (typeof p.images === 'string' && p.images) return p.images.split(",").map(s => s.trim());
    return [];
  };
  const setImages = (i: number, imgs: string[]) => setProject(i, "images", imgs);

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label>Section Title</Label><Input value={d.title ?? ""} onChange={(e) => set("title", e.target.value)} /></div>
        <div><Label>Subtitle</Label><Input value={d.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></div>
      </div>
      <Label>Projects</Label>
      {projects.map((p, i) => (
        <div key={i} className="border rounded-md p-3 space-y-2">
          <div className="flex gap-2 items-end">
            <div className="flex-1"><Input placeholder="Title" value={p.title} onChange={(e) => setProject(i, "title", e.target.value)} /></div>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => set("projects", projects.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
          </div>
          <Input placeholder="Subtitle" value={p.subtitle} onChange={(e) => setProject(i, "subtitle", e.target.value)} />
          <Textarea placeholder="Description" value={p.description} onChange={(e) => setProject(i, "description", e.target.value)} rows={2} />
          <Input placeholder="Metrics (comma-separated)" value={toMetricsText(p.metrics)} onChange={(e) => setProject(i, "metrics", e.target.value)} />
          <Label className="text-xs">Images</Label>
          {getImages(p).map((img, j) => (
            <div key={j} className="flex items-start gap-1">
              <div className="flex-1">
                <ImageUpload
                  value={img}
                  onChange={(url) => {
                    const imgs = [...getImages(p)];
                    imgs[j] = url;
                    setImages(i, imgs);
                  }}
                />
              </div>
              <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 mt-0.5" onClick={() => { const imgs = [...getImages(p)]; imgs.splice(j, 1); setImages(i, imgs); }}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => setImages(i, [...getImages(p), ""])}><Plus className="h-4 w-4 mr-1" /> Add Image</Button>
          <Input placeholder="Stack (comma-separated)" value={p.stack} onChange={(e) => setProject(i, "stack", e.target.value)} />
          <Label className="text-xs font-semibold mt-2">Testimonial</Label>
          <Textarea placeholder="Quote text" value={getTestimonial(p.testimonial).text} onChange={(e) => setTestimonialField(i, "text", e.target.value)} rows={2} />
          <div className="grid gap-2 sm:grid-cols-2">
            <div><Label className="text-xs">Photo</Label><ImageUpload value={getTestimonial(p.testimonial).photo} onChange={(url) => setTestimonialField(i, "photo", url)} placeholder="Avatar photo URL…" /></div>
            <div className="space-y-2">
              <div><Label className="text-xs">Initials (fallback)</Label><Input placeholder="e.g. YL" value={getTestimonial(p.testimonial).initials} onChange={(e) => setTestimonialField(i, "initials", e.target.value)} /></div>
              <div><Label className="text-xs">Name</Label><Input placeholder="Full name" value={getTestimonial(p.testimonial).name} onChange={(e) => setTestimonialField(i, "name", e.target.value)} /></div>
              <div><Label className="text-xs">Role / Position</Label><Input placeholder="e.g. Founder" value={getTestimonial(p.testimonial).role} onChange={(e) => setTestimonialField(i, "role", e.target.value)} /></div>
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" onClick={() => set("projects", [...projects, { title: "", subtitle: "", description: "", metrics: "", images: "", stack: "", testimonial: "" }])}><Plus className="h-4 w-4 mr-1" /> Add Project</Button>
      <TypographyOverrideEditor typography={d.typography} onChange={(t) => set("typography", t)} />
    </div>
  );
};

export default ProjectsBlockEditor;
