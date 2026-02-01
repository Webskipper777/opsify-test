const testimonials = [
  {
    quote: "They completely transformed how we handle client onboarding. We saved 15 hours a week just on administrative tasks.",
    name: "James Dalton",
    role: "CEO, Creative Peak",
    initials: "JD",
  },
  {
    quote: "The Discovery Audit was an eye-opener. They pinpointed issues we didn't even know were costing us money. Highly recommended.",
    name: "Sarah Miller",
    role: "Founder, Miller Digital",
    initials: "SM",
  },
  {
    quote: "Finally, an agency that understands business logic, not just code. The AI integrations have given us a massive competitive edge.",
    name: "Robert Kim",
    role: "COO, NextGen Marketing",
    initials: "RK",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="section-title mb-4">What Our Clients Say</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-glow p-8 relative">
              {/* Quote marks */}
              <span className="quote-mark absolute top-6 left-6">"</span>
              <span className="quote-mark absolute bottom-6 right-6">"</span>
              
              <p className="text-foreground/90 leading-relaxed mb-8 relative z-10 pt-8">
                {testimonial.quote}
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
