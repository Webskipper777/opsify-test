import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import BookingDialog from "./BookingDialog";

const CTABlock = () => {
  const benefits = [
    "No commitment required",
    "60-min deep dive",
    "Actionable insights",
  ];

  return (
    <section className="py-16" style={{ background: "radial-gradient(circle at center, hsl(265 55% 16%) 0%, hsl(var(--background)) 100%)" }}>
      <div className="section-container">
        <div
          className="relative rounded-[30px] overflow-hidden border border-white/10 text-center"
          style={{
            background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(262 80% 42%) 100%)",
            padding: "80px",
          }}
        >
          {/* Orange glow accent top-right */}
          <div
            className="absolute top-0 right-0 w-[300px] h-[300px] pointer-events-none"
            style={{
              background: "radial-gradient(circle, hsl(var(--accent) / 0.3) 0%, transparent 70%)",
              transform: "translate(30%, -30%)",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Stop letting inefficient processes eat your profits. Start with a clarity call.
            </p>

            <BookingDialog>
              <Button
                className="rounded-full px-8 py-4 h-auto text-base font-semibold bg-white text-primary hover:bg-white/90 hover:-translate-y-0.5 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book Free Audit
              </Button>
            </BookingDialog>

            <div className="flex flex-wrap justify-center gap-8 mt-8 text-white/70 text-sm">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABlock;
