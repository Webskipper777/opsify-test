import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlockRenderer from "@/components/BlockRenderer";
import { usePageContent } from "@/hooks/usePageContent";
import { Loader2 } from "lucide-react";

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
  const { data: page, isLoading } = usePageContent("/");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : page && page.blocks.length > 0 ? (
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
