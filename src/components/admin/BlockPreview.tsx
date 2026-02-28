import type { Block } from "@/components/admin/block-editors/types";
import Hero from "@/components/Hero";
import ExpertiseSlider from "@/components/ExpertiseSlider";
import Results from "@/components/Results";
import Services from "@/components/Services";
import Process from "@/components/Process";
import ServicesDetail from "@/components/ServicesDetail";
import ProjectsDelivered from "@/components/ProjectsDelivered";
import CTABlock from "@/components/CTABlock";
import LeadGenForm from "@/components/LeadGenForm";
import FAQ from "@/components/FAQ";
import RichTextBlock from "@/components/RichTextBlock";

const componentMap: Record<string, React.ComponentType<{ data?: Record<string, any> }>> = {
  hero: Hero,
  expertise: ExpertiseSlider,
  results: Results,
  services: Services,
  process: Process,
  services_detail: ServicesDetail,
  projects: ProjectsDelivered,
  cta: CTABlock,
  lead_form: LeadGenForm,
  faq: FAQ,
  richtext: RichTextBlock,
};

const BlockPreview = ({ block }: { block: Block }) => {
  const Component = componentMap[block.type];
  if (!Component) return null;

  return (
    <div className="border rounded-lg overflow-hidden bg-background mt-3">
      <div className="text-xs text-muted-foreground px-3 py-1 border-b bg-muted/30">Preview</div>
      <div className="relative overflow-hidden" style={{ height: 400 }}>
        <div
          style={{
            transform: "scale(0.4)",
            transformOrigin: "top left",
            width: "250%",
            pointerEvents: "none",
          }}
        >
          <Component data={block.data} />
        </div>
      </div>
    </div>
  );
};

export default BlockPreview;
