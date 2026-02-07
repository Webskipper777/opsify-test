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
              Turn operational{" "}
              <span className="text-accent">chaos</span> into{" "}
              <span className="text-gradient">predictable business growth</span>
            </h1>
            <p className="section-subtitle mb-10">
              We simplify daily operations with reliable automation — freeing your team from repetitive work and you from micromanagement.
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
            <div className="card-glow h-[400px] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
                alt="Workflow Dashboard"
                className="h-full w-full object-cover opacity-80 mix-blend-overlay"
              />
              <div className="absolute inset-0 flex flex-col gap-5 items-center justify-center px-6">
                {/* New Lead - Active */}
                <div className="bg-[#2D1B4E] px-6 py-4 rounded-xl border border-primary w-[80%] flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <span className="font-bold text-sm text-foreground">New Lead</span>
                  </div>
                  <div className="h-0.5 flex-grow bg-muted-foreground/30 mx-4 relative">
                    <div className="absolute h-full w-1/2 bg-primary left-0" />
                  </div>
                  <span className="text-primary text-xs">Processing...</span>
                </div>
                {/* CRM Enrich - Pending */}
                <div className="bg-[#2D1B4E] px-6 py-4 rounded-xl border border-border/30 w-[80%] flex items-center justify-between opacity-70">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6" /></svg>
                    </div>
                    <span className="font-bold text-sm text-foreground">CRM Enrich</span>
                  </div>
                  <div className="h-0.5 flex-grow bg-muted-foreground/30 mx-4" />
                  <span className="text-muted-foreground text-xs">Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
