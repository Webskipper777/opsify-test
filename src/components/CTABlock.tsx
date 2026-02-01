import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import BookingDialog from "./BookingDialog";

const CTABlock = () => {
  const benefits = [
    "No commitment required",
    "30-min deep dive",
    "Actionable insights",
  ];

  return (
    <section className="py-24">
      <div className="section-container">
        <div className="cta-gradient py-20 px-8 md:px-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Stop letting inefficient processes eat your profits. Start with a clarity call.
          </p>
          
          <BookingDialog>
            <Button variant="hero" size="lg" className="mb-8">
              Book Your Free Audit
            </Button>
          </BookingDialog>

          <div className="flex flex-wrap justify-center gap-6 text-white/70 text-sm">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABlock;
