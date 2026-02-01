import { Search, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery Audit",
    description: "We start with a mini business audit call — not a technical discovery. We understand your real pain points and goals.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Solution Design",
    description: "Based on our findings, we design workflows and automations that address your specific business needs.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Implementation",
    description: "We build, test, and deploy your automated systems, ensuring everything works perfectly before handoff.",
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Our Approach</p>
          <h2 className="section-title mb-4">How We Work</h2>
          <p className="section-subtitle mx-auto">
            Business-first methodology that ensures every solution delivers measurable impact.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2" />
              )}
              
              <div className="card-glow p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="text-5xl font-bold text-primary/20">{step.number}</span>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
