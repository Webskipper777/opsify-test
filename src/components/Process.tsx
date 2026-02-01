import { Search, PenTool, Rocket, TestTube, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery Call",
    description: "A \"mini business audit\" call where we dive into your business, challenges, goals, teams, processes and toolset to identify areas for optimization.",
  },
  {
    icon: PenTool,
    number: "02",
    title: "Design Session",
    description: "We visualize your current process and design the future system together. Identified process gaps, clear scope and success metrics.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Implementation",
    description: "We build the solution in stages, delivering working systems early and improving them with your feedback.",
  },
  {
    icon: TestTube,
    number: "04",
    title: "Test",
    description: "Every automation is tested internally before it goes live to ensure stability and reliability.",
  },
  {
    icon: HeartHandshake,
    number: "05",
    title: "Go-Live & Support",
    description: "We onboard your team, and stay available for fine-tunings and support after implementation completed.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Our Approach</h2>
          <p className="section-subtitle mx-auto">
            A proven 5-step methodology to ensure success.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2" />
              )}
              
              <div className="card-glow p-6 text-center h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
