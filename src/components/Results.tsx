import { Target, LineChart, Users } from "lucide-react";

const valueProps = [
  {
    icon: Target,
    title: "Strategy First",
    description: "We start with deep understanding why the bottleneck exists in your business and only then move on to the design and implementation phases.",
  },
  {
    icon: LineChart,
    title: "Measurable Results",
    description: "Every system we build is tracked against clear metrics — time saved, leads generated, revenue impact. We define success with you.",
  },
  {
    icon: Users,
    title: "Eliminating Micromanagement",
    description: "Freedom from micromanagement starts with empowered teams. We automate the chaos, then train your people to own the systems.",
  },
];

const Results = () => {
  return (
    <section id="results" className="py-24 relative bg-background/50">
      <div className="glow-purple top-0 right-0 opacity-30" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Business Performance, Not Just Technology</h2>
          <p className="section-subtitle mx-auto">
            We focus on the metrics that matter to your bottom line.
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <div key={index} className="card-glow p-8 group">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                <prop.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{prop.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
