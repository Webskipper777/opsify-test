const valueProps = [
  {
    icon: "ri-lightbulb-flash-line",
    title: "Strategy",
    description:
      "Every project starts with deep understanding of why the bottleneck exists in your business — only then moving on to the design and implementation phases.",
    iconVariant: "purple" as const,
  },
  {
    icon: "ri-bar-chart-box-line",
    title: "Measurable Results",
    description:
      "Every system built is tracked against clear metrics — time saved, leads generated, revenue impact. Success is defined together with you.",
    iconVariant: "orange" as const,
  },
  {
    icon: "ri-group-line",
    title: "Tailored Onboarding",
    description:
      "Live and recorded training to support change management and drive workflow, process, and technology adoption across your team.",
    iconVariant: "purple" as const,
  },
];

const Results = () => {
  return (
    <section id="results" className="py-16 relative">
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">Why Clients Choose Opsify DGTL</h2>
          <p className="section-subtitle mx-auto">
            Three pillars present in every project delivered
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <div
              key={index}
              className="bg-card rounded-[20px] border border-white/5 p-6 md:p-10 transition-all duration-300 hover:border-primary hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(128,67,255,0.1)]"
            >
              <div
                className={`w-[60px] h-[60px] rounded-xl flex items-center justify-center mb-6 text-[28px] ${
                  prop.iconVariant === "orange"
                    ? "bg-accent/10 text-accent"
                    : "bg-primary/10 text-primary"
                }`}
              >
                <i className={prop.icon} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {prop.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
