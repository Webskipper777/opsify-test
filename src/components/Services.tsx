const solutions = [
  {
    icon: "ri-shake-hands-line",
    title: "Sales Automation",
    description: "Streamline your pipeline, automate follow-ups, and ensure no lead is ever left behind.",
  },
  {
    icon: "ri-megaphone-line",
    title: "Marketing Workflows",
    description: "Connect your campaigns to CRM, automate nurturing, and track ROI effortlessly.",
  },
  {
    icon: "ri-movie-line",
    title: "Production Operations",
    description: "Content production and distribution, project management. Keep your creative factory running smooth.",
  },
  {
    icon: "ri-customer-service-2-line",
    title: "Service Operations",
    description: "Automate ticketing, feedback loops, and client communication for 5-star service.",
  },
  {
    icon: "ri-brain-line",
    title: "AI & Automation",
    description: "AI agents, chatbots, intelligent automation. Leverage the power of LLMs in your daily ops.",
  },
  {
    icon: "ri-plug-line",
    title: "Integrations",
    description: "Cross-service, custom API, etc. Making your disparate tools talk to each other perfectly.",
  },
];

const Services = () => {
  return (
    <section id="solutions" className="py-16 relative bg-card">
      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="section-title mb-4">How Your Business Gets Transformed</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive automation solutions for every aspect of your agency.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group p-5 md:p-8 bg-background border border-white/10 rounded-xl relative overflow-hidden transition-all duration-300 hover:border-accent"
            >
              <i
                className={`${solution.icon} text-[32px] text-[#888] block mb-5 transition-colors duration-300 group-hover:text-accent`}
              />
              <h3 className="text-xl font-bold text-foreground mb-2.5 transition-colors duration-300 group-hover:text-accent">
                {solution.title}
              </h3>
              <p className="text-[15px] text-[#888] leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
