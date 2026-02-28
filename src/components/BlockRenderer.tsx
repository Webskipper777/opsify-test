import type { Block } from "@/components/admin/block-editors/types";
import Hero from "./Hero";
import ExpertiseSlider from "./ExpertiseSlider";
import Results from "./Results";
import Services from "./Services";
import Process from "./Process";
import ServicesDetail from "./ServicesDetail";
import ProjectsDelivered from "./ProjectsDelivered";
import CTABlock from "./CTABlock";
import LeadGenForm from "./LeadGenForm";
import FAQ from "./FAQ";
import RichTextBlock from "./RichTextBlock";

const blockMap: Record<string, React.ComponentType<{ data?: Record<string, any> }>> = {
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

const BlockRenderer = ({ blocks }: { blocks: Block[] }) => {
  return (
    <>
      {blocks.map((block) => {
        const Component = blockMap[block.type];
        if (!Component) return null;
        return <Component key={block.id} data={block.data} />;
      })}
    </>
  );
};

export default BlockRenderer;
