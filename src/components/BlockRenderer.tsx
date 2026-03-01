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

const buildTypographyStyle = (typography?: Record<string, any>): React.CSSProperties => {
  if (!typography) return {};
  const style: React.CSSProperties = {};
  if (typography.font_family) style.fontFamily = `"${typography.font_family}", sans-serif`;
  return style;
};

const BlockRenderer = ({ blocks }: { blocks: Block[] }) => {
  return (
    <>
      {blocks.map((block) => {
        const Component = blockMap[block.type];
        if (!Component) return null;
        const typoStyle = buildTypographyStyle(block.data?.typography);
        const hasTypo = Object.keys(typoStyle).length > 0;
        return hasTypo ? (
          <div key={block.id} style={typoStyle}>
            <Component data={block.data} />
          </div>
        ) : (
          <Component key={block.id} data={block.data} />
        );
      })}
    </>
  );
};

export default BlockRenderer;
