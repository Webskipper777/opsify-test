export interface Block {
  id: string;
  type: string;
  visible: boolean;
  sort_order: number;
  data: Record<string, any>;
}

export interface BlockEditorProps {
  block: Block;
  onChange: (data: Record<string, any>) => void;
}

export const BLOCK_TYPES = [
  { value: "hero", label: "Hero" },
  { value: "expertise", label: "Expertise" },
  { value: "results", label: "Results" },
  { value: "services", label: "Services" },
  { value: "process", label: "Process" },
  { value: "services_detail", label: "Services Detail" },
  { value: "projects", label: "Projects" },
  { value: "cta", label: "CTA" },
  { value: "lead_form", label: "Lead Form" },
  { value: "faq", label: "FAQ" },
  { value: "richtext", label: "Rich Text" },
] as const;
