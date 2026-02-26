import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlockRenderer from "@/components/BlockRenderer";
import { usePageContent } from "@/hooks/usePageContent";

// Fallback imports for when no CMS data exists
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

const FallbackContent = () => (
  <>
    <Hero />
    <ExpertiseSlider />
    <Results />
    <Services />
    <Process />
    <ServicesDetail />
    <ProjectsDelivered />
    <CTABlock />
    <LeadGenForm />
    <FAQ />
    <CTABlock />
  </>
);

const Index = () => {
  const { data: page } = usePageContent("home");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {page && page.blocks.length > 0 ? (
          <BlockRenderer blocks={page.blocks} />
        ) : (
          <FallbackContent />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
