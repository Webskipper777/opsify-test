const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      'A "mini business audit" call where we dive into your business, challenges, goals, teams, processes and toolset to identify areas for optimization.',
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Team meeting in office",
  },
  {
    number: "02",
    title: "Design Session",
    description:
      "We visualize your current process and design the future system together. Identified process gaps, clear scope and success metrics.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Design planning session",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "We build the solution in stages, delivering working systems early and improving them with your feedback.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Dashboard analytics",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Every automation is tested internally before it goes live to ensure stability and reliability.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Testing on laptop",
  },
  {
    number: "05",
    title: "Go-Live & Support",
    description:
      "We onboard your team, and stay available for fine-tunings and support after implementation completed.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    imageAlt: "Team collaboration",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="section-title mb-4">Our Approach</h2>
          <p className="section-subtitle mx-auto">
            A proven 5-step methodology to ensure success.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/30 -translate-x-1/2 hidden md:block" />

          <div className="space-y-20 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="relative">
                  {/* Number badge on center line */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border-2 border-accent bg-background items-center justify-center">
                    <span className="text-accent font-bold text-sm">{step.number}</span>
                  </div>

                  <div
                    className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                      isEven ? "" : "md:direction-rtl"
                    }`}
                  >
                    {/* Text side */}
                    <div
                      className={`space-y-4 ${
                        isEven
                          ? "md:text-right md:pr-16"
                          : "md:text-left md:pl-16 md:order-2"
                      }`}
                    >
                      {/* Mobile number badge */}
                      <div className="md:hidden w-10 h-10 rounded-full border-2 border-accent bg-background flex items-center justify-center mb-2">
                        <span className="text-accent font-bold text-sm">{step.number}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Image side */}
                    <div
                      className={`${
                        isEven ? "md:order-2 md:pl-16" : "md:pr-16 md:order-1"
                      }`}
                    >
                      <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg">
                        <img
                          src={step.image}
                          alt={step.imageAlt}
                          className="w-full h-56 md:h-64 object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
