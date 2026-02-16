import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExpertiseSlider from "@/components/ExpertiseSlider";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Process from "@/components/Process";
import ServicesDetail from "@/components/ServicesDetail";
import ProjectsDelivered from "@/components/ProjectsDelivered";
import Testimonials from "@/components/Testimonials";
import CTABlock from "@/components/CTABlock";
import LeadGenForm from "@/components/LeadGenForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ExpertiseSlider />
        <Results />
        <Services />
        <Process />
        <ServicesDetail />
        <ProjectsDelivered />
        <Testimonials />
        <CTABlock />
        <LeadGenForm />
        <FAQ />
        <CTABlock />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
