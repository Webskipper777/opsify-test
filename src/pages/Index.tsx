import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import Services from "@/components/Services";
import Process from "@/components/Process";
import ServicesDetail from "@/components/ServicesDetail";
import Testimonials from "@/components/Testimonials";
import CTABlock from "@/components/CTABlock";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Results />
        <Services />
        <Process />
        <ServicesDetail />
        <Testimonials />
        <CTABlock />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
