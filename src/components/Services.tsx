import { Handshake, Megaphone, Clapperboard, HeadsetIcon, Brain, Plug } from "lucide-react";

const solutions = [
  {
    icon: Handshake,
    title: "Sales Automation",
    description: "Streamline lead nurturing and closing processes.",
  },
  {
    icon: Megaphone,
    title: "Marketing Workflows",
    description: "Automate campaigns and tracking seamlessly.",
  },
  {
    icon: Clapperboard,
    title: "Production Operations",
    description: "Content production, distribution, and project management.",
  },
  {
    icon: HeadsetIcon,
    title: "Service Operations",
    description: "Enhance support efficiency and client satisfaction.",
  },
  {
    icon: Brain,
    title: "AI & Automation",
    description: "AI agents, chatbots, and intelligent automation.",
  },
  {
    icon: Plug,
    title: "Integrations",
    description: "Cross-service connections and custom API development.",
  },
];

const Services = () => {
  return (
    <section id="solutions" className="py-24 relative">
      <div className="glow-purple top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">How We Transform Your Operations</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive automation solutions for every aspect of your agency.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <div key={index} className="card-glow p-8 group">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                <solution.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{solution.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
