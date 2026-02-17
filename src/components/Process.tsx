import processDiscovery from "@/assets/process-discovery.jpg";
import processDesign from "@/assets/process-design.jpg";
import processImplementation from "@/assets/process-implementation.jpg";
import processTesting from "@/assets/process-testing.jpg";
import processGolive from "@/assets/process-golive.jpg";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      'A "mini business audit" call — a deep dive into your business, challenges, goals, teams, processes and toolset to identify areas for optimization.',
    image: processDiscovery,
    imageAlt: "Discovery call meeting",
  },
  {
    number: "02",
    title: "Design Session",
    description:
      "Your current process is visualized and the future system is designed together with you. Clear process gaps, defined scope, and success metrics.",
    image: processDesign,
    imageAlt: "Design planning session",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "The solution is built in stages, delivering working systems early and improving them with your feedback.",
    image: processImplementation,
    imageAlt: "Implementation coding",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Every automation is tested internally before it goes live to ensure reliability and accuracy.",
    image: processTesting,
    imageAlt: "Quality assurance testing",
  },
  {
    number: "05",
    title: "Go-Live & Support",
    description:
      "Your team gets onboarded with dedicated support available for fine-tunings after implementation is completed.",
    image: processGolive,
    imageAlt: "Go live launch",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-20 relative">
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="section-title mb-4">The Approach</h2>
          <p className="section-subtitle mx-auto">
            A proven methodology for predictable results
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-[1000px] mx-auto">
          {/* Vertical center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block"
            style={{
              background:
                "linear-gradient(180deg, hsl(var(--primary)), hsl(var(--accent)))",
              opacity: 0.3,
            }}
          />

          <div className="space-y-10 md:space-y-20">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0"
                  style={{ flexDirection: !isEven ? "row-reverse" : undefined }}
                >
                  {/* Step content */}
                  <div className="w-full md:w-[45%] relative p-6 md:p-7 rounded-2xl border border-white/5 bg-white/[0.03]">
                    <span className="absolute -top-3 left-6 bg-accent text-black font-bold text-xs px-3 py-1 rounded-full">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mt-1 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-[15px]">
                      {step.description}
                    </p>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full border-4 border-accent bg-background" />

                  {/* Step visual with image */}
                  <div className="hidden md:block md:w-[45%] md:h-48 rounded-2xl overflow-hidden border border-primary/20 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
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
