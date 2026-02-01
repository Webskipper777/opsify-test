import { Clock, TrendingUp, Users, Target } from "lucide-react";

const results = [
  {
    icon: Clock,
    metric: "60%",
    label: "Time Saved",
    description: "Average time reduction on operational tasks",
  },
  {
    icon: TrendingUp,
    metric: "35%",
    label: "Revenue Increase",
    description: "Growth from streamlined client processes",
  },
  {
    icon: Users,
    metric: "2x",
    label: "Client Capacity",
    description: "Handle more clients with same team size",
  },
  {
    icon: Target,
    metric: "90%",
    label: "Focus Shift",
    description: "From operations to business strategy",
  },
];

const Results = () => {
  return (
    <section id="results" className="py-24 relative">
      <div className="glow-purple top-0 right-0 opacity-30" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Measurable Impact</p>
          <h2 className="section-title mb-4">Results That Matter</h2>
          <p className="section-subtitle mx-auto">
            Our clients see tangible improvements in efficiency, revenue, and strategic focus.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((result, index) => (
            <div key={index} className="card-glow p-8 text-center group">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/30 transition-colors">
                <result.icon className="w-7 h-7 text-accent" />
              </div>
              <p className="text-5xl font-bold text-foreground mb-2">{result.metric}</p>
              <p className="text-lg font-semibold text-primary mb-2">{result.label}</p>
              <p className="text-muted-foreground text-sm">{result.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
