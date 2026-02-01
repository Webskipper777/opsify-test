import { Zap, LineChart, Users, Settings } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Workflow Automation",
    description: "Streamline repetitive tasks and connect your tools to work seamlessly together.",
  },
  {
    icon: LineChart,
    title: "AI-Powered Insights",
    description: "Leverage AI to gain actionable insights from your data and make smarter decisions.",
  },
  {
    icon: Users,
    title: "Team Enablement",
    description: "Empower your team to focus on strategy while automation handles operations.",
  },
  {
    icon: Settings,
    title: "Process Optimization",
    description: "Identify bottlenecks and redesign processes for maximum efficiency and growth.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="glow-purple top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="section-title mb-4">Services Built for Growth</h2>
          <p className="section-subtitle mx-auto">
            We don't just build — we understand your real business needs and deliver impactful solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="card-glow p-8 group">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
