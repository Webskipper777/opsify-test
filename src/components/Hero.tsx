import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import BookingDialog from "./BookingDialog";

interface HeroProps {
  data?: Record<string, any>;
}

const Hero = ({ data }: HeroProps) => {
  const title = data?.title;
  const subtitle = data?.subtitle ?? "Simplifying your daily business operations with automations and AI — freeing you and your team from repetitive work and operational overload.";
  const ctaText = data?.cta_text ?? "Book Free Audit";
  const secondaryCtaText = data?.secondary_cta_text ?? "View Cases";
  const secondaryCtaAnchor = data?.secondary_cta_anchor ?? "#reviews";
  const typo = data?.typography ?? {};

  const titleStyle: React.CSSProperties = {};
  if (typo.font_size_title) titleStyle.fontSize = typo.font_size_title;
  const subtitleStyle: React.CSSProperties = {};
  if (typo.font_size_subtitle) subtitleStyle.fontSize = typo.font_size_subtitle;

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background glow */}
      <div className="glow-purple -top-40 -right-40 opacity-50" />
      <div className="glow-purple -bottom-40 -left-40 opacity-30" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <h1 className="section-title mb-6" style={titleStyle}>
              {title ? (
                <span dangerouslySetInnerHTML={{ __html: title }} />
              ) : (
                <>
                  Turn operational{" "}
                  <span className="text-accent">chaos</span> into{" "}
                  <span className="text-gradient">reliable workflow</span>
                </>
              )}
            </h1>
            <p className="section-subtitle mb-6 md:mb-10" style={subtitleStyle}>{subtitle}</p>
            <div className="flex flex-wrap gap-4">
              <BookingDialog>
                <Button size="lg">
                  {ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </BookingDialog>
              <Button variant="outline" size="lg" asChild>
                <a href={secondaryCtaAnchor}>{secondaryCtaText}</a>
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative animate-slide-in-right hidden lg:block">
            <div className="relative">
              {/* Time Saved badge */}
              <div className="absolute -top-5 -left-6 bg-[hsl(260,40%,12%)] px-5 py-3 rounded-2xl border border-border/40 flex items-center gap-3 animate-float shadow-lg z-20">
                <div className="w-9 h-9 bg-accent rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">Time Saved</p>
                  <p className="text-sm text-accent font-medium">+24 hrs/week</p>
                </div>
              </div>

              {/* Revenue badge */}
              <div className="absolute -bottom-5 -right-6 bg-[hsl(260,40%,12%)] px-5 py-3 rounded-2xl border border-border/40 flex items-center gap-3 animate-float-delayed shadow-lg z-20">
                <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center shrink-0 border border-primary/30">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">Revenue</p>
                  <p className="text-sm text-primary font-medium">+32% Growth</p>
                </div>
              </div>

              {/* Dashboard mockup */}
              <div className="rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_40px_rgba(139,92,246,0.15)] bg-[hsl(260,50%,5%)]">
                {/* Header */}
                <div className="px-5 pt-5 pb-3">
                  <p className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Users: Last 7 days using median</p>
                </div>

                {/* Top chart area - two columns */}
                <div className="px-5 grid grid-cols-[2fr_1fr] gap-3 mb-4">
                  {/* Left chart - Load Time vs Bounce Rate */}
                  <div className="bg-[hsl(260,30%,8%)] rounded-lg p-3">
                    <p className="text-[9px] text-muted-foreground mb-2">Load Time vs Bounce Rate</p>
                    <div className="flex items-end gap-1 h-16">
                      {[65, 45, 80, 55, 70, 40, 90, 60, 75, 50, 85, 45].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i % 2 === 0 ? 'hsl(190,100%,50%)' : 'hsl(260,80%,60%)' }} />
                      ))}
                    </div>
                  </div>
                  {/* Right mini chart */}
                  <div className="bg-[hsl(260,30%,8%)] rounded-lg p-3">
                    <p className="text-[9px] text-muted-foreground mb-2">Avg</p>
                    <div className="flex items-end gap-1 h-16">
                      {[40, 70, 55, 80, 60].map((h, i) => (
                        <div key={i} className="flex-1 bg-primary/60 rounded-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overlaid workflow cards */}
                <div className="px-5 flex flex-col gap-3 mb-4 relative z-10">
                  {/* New Lead */}
                  <div className="bg-[hsl(270,40%,18%)] px-5 py-3 rounded-xl border border-primary w-full flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                    <div className="flex gap-3 items-center">
                      <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      </div>
                      <span className="font-bold text-xs text-foreground">New Lead</span>
                    </div>
                    <div className="h-0.5 flex-grow bg-muted-foreground/30 mx-3 relative">
                      <div className="absolute h-full w-1/2 bg-primary left-0" />
                    </div>
                    <span className="text-primary text-[10px]">Processing...</span>
                  </div>
                  {/* CRM Enrich */}
                  <div className="bg-[hsl(270,40%,18%)] px-5 py-3 rounded-xl border border-border/30 w-full flex items-center justify-between opacity-70">
                    <div className="flex gap-3 items-center">
                      <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6" /></svg>
                      </div>
                      <span className="font-bold text-xs text-foreground">CRM Enrich</span>
                    </div>
                    <div className="h-0.5 flex-grow bg-muted-foreground/30 mx-3" />
                    <span className="text-muted-foreground text-[10px]">Pending</span>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="px-5 mb-3">
                  <div className="flex gap-1 text-[9px] text-muted-foreground mb-2 uppercase tracking-wider">
                    <span>Page Views</span>
                    <span className="mx-1">|</span>
                    <span>Sessions</span>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div><span className="text-foreground font-bold">0.7s</span><span className="text-muted-foreground ml-1 text-[9px]">load</span></div>
                    <div><span className="text-foreground font-bold">2.7M</span><span className="text-muted-foreground ml-1 text-[9px]">pvs</span></div>
                    <div><span className="text-foreground font-bold">40.6%</span><span className="text-muted-foreground ml-1 text-[9px]">bounce</span></div>
                    <div><span className="text-foreground font-bold">479K</span><span className="text-muted-foreground ml-1 text-[9px]">sess</span></div>
                    <div><span className="text-foreground font-bold">17min</span><span className="text-muted-foreground ml-1 text-[9px]">avg</span></div>
                  </div>
                </div>

                {/* Bottom line chart area */}
                <div className="px-5 pb-5">
                  <div className="bg-[hsl(260,30%,8%)] rounded-lg p-3 h-20 relative overflow-hidden">
                    {/* Decorative line curves */}
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 60">
                      <path d="M0,40 Q30,10 60,30 T120,20 T180,35 T240,15 T300,25" fill="none" stroke="hsl(260,80%,60%)" strokeWidth="2" opacity="0.8" />
                      <path d="M0,45 Q40,25 80,40 T160,30 T240,45 T300,35" fill="none" stroke="hsl(190,100%,50%)" strokeWidth="2" opacity="0.6" />
                      <path d="M0,30 Q50,45 100,35 T200,45 T300,40" fill="none" stroke="hsl(25,100%,55%)" strokeWidth="1.5" opacity="0.5" />
                    </svg>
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
