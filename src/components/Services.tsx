import { Handshake, Megaphone, Clapperboard, HeadsetIcon, Brain, Plug } from "lucide-react";

const solutions = [
  {
    icon: Handshake,
    title: "Sales Workflows",
    description: "Set up lead generation and qualification, streamline your pipeline, automate follow-ups, and ensure no lead is ever left behind.",
  },
  {
    icon: Megaphone,
    title: "Marketing Automation",
    description: "Automate campaign launches, social posting, and performance tracking across multiple channels.",
  },
  {
    icon: HeadsetIcon,
    title: "Customer Success Ops",
    description: "Automate ticketing, client onboarding, and support workflows to deliver 5-star experiences at scale.",
  },
  {
    icon: Clapperboard,
    title: "Production Workflows",
    description: "Content production and distribution, project management. Keep teams focused on value creation.",
  },
  {
    icon: Brain,
    title: "AI Agents & Chatbots",
    description: "AI and intelligent automation workflows. Deploy smart assistants that work 24/7.",
  },
  {
    icon: Plug,
    title: "Integrations",
    description: "Cross-service and custom API. Unify your disconnected tools into a reliable single source of truth.",
  },
];

const Services = () => {
  return (
    <section id="solutions" className="py-24 relative">
      <div className="glow-purple top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">How We Transform Your Business</h2>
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
