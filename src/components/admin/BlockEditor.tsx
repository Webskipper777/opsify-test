import { BlockEditorProps } from "./block-editors/types";
import HeroBlockEditor from "./block-editors/HeroBlockEditor";
import ExpertiseBlockEditor from "./block-editors/ExpertiseBlockEditor";
import ResultsBlockEditor from "./block-editors/ResultsBlockEditor";
import ServicesBlockEditor from "./block-editors/ServicesBlockEditor";
import ProcessBlockEditor from "./block-editors/ProcessBlockEditor";
import ServicesDetailBlockEditor from "./block-editors/ServicesDetailBlockEditor";
import ProjectsBlockEditor from "./block-editors/ProjectsBlockEditor";
import CTABlockEditor from "./block-editors/CTABlockEditor";
import LeadFormBlockEditor from "./block-editors/LeadFormBlockEditor";
import FAQBlockEditor from "./block-editors/FAQBlockEditor";
import RichTextBlockEditor from "./block-editors/RichTextBlockEditor";

const editors: Record<string, React.FC<BlockEditorProps>> = {
  hero: HeroBlockEditor,
  expertise: ExpertiseBlockEditor,
  results: ResultsBlockEditor,
  services: ServicesBlockEditor,
  process: ProcessBlockEditor,
  services_detail: ServicesDetailBlockEditor,
  projects: ProjectsBlockEditor,
  cta: CTABlockEditor,
  lead_form: LeadFormBlockEditor,
  faq: FAQBlockEditor,
  richtext: RichTextBlockEditor,
};

const BlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const Editor = editors[block.type];
  if (!Editor) return <p className="text-xs text-muted-foreground">Unknown block type: {block.type}</p>;
  return <Editor block={block} onChange={onChange} />;
};

export default BlockEditor;
