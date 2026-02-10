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
            <h1 className="section-title mb-6">
              Turn operational{" "}
              <span className="text-accent">chaos</span> into{" "}
              <span className="text-gradient">reliable workflow</span>
            </h1>
            <p className="section-subtitle mb-10">
              We are simplifying your daily business operations with automations and AI — freeing you and your team from repetitive work and operational overload.
            </p>
            <div className="flex flex-wrap gap-4">
              <BookingDialog>
                <Button size="lg">
                  Book Free Audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </BookingDialog>
              <Button variant="outline" size="lg" asChild>
                <a href="#solutions">View Cases</a>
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
                {/* Time Saved badge */}
                <div className="absolute -top-5 -left-6 bg-[#1a1035] px-5 py-3 rounded-2xl border border-border/40 flex items-center gap-3 animate-float shadow-lg z-10">
                  <div className="w-9 h-9 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground leading-tight">Time Saved</p>
                    <p className="text-sm text-accent font-medium">+24 hrs/week</p>
                  </div>
                </div>

                {/* New Lead - Active */}
                <div className="bg-[#2D1B4E] px-6 py-4 rounded-xl border border-primary w-[80%] flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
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

                {/* Revenue badge */}
                <div className="absolute -bottom-5 -right-6 bg-[#1a1035] px-5 py-3 rounded-2xl border border-border/40 flex items-center gap-3 animate-float-delayed shadow-lg z-10">
                  <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center shrink-0 border border-primary/30">
                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground leading-tight">Revenue</p>
                    <p className="text-sm text-primary font-medium">+32% Growth</p>
                  </div>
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
