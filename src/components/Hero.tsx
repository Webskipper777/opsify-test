import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import BookingDialog from "./BookingDialog";

const Hero = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="glow-purple -top-40 -right-40 opacity-50" />
      <div className="glow-purple -bottom-40 -left-40 opacity-30" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <p className="section-label mb-4">Business Automation Agency</p>
            <h1 className="section-title mb-6">
              Turn Operational{" "}
              <span className="text-accent">Chaos</span> into{" "}
              <span className="text-gradient">Predictable Growth</span>
            </h1>
            <p className="section-subtitle mb-10">
              We help agencies and businesses build automated workflows — with or without AI — 
              that empower teams and give owners clear visibility on processes and results.
            </p>
            <div className="flex flex-wrap gap-4">
              <BookingDialog>
                <Button size="lg">
                  Book Discovery Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </BookingDialog>
              <Button variant="outline" size="lg">
                See How It Works
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative animate-slide-in-right hidden lg:block">
            <div className="card-glow p-8 h-[400px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center">
                  <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <p className="text-2xl font-semibold text-foreground">Your Dashboard Preview</p>
                <p className="text-muted-foreground">Visualize your automated workflows</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
