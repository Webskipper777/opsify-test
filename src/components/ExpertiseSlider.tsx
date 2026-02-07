const logos = [
  { name: "n8n", icon: "⚡" },
  { name: "Asana", icon: "☑" },
  { name: "Claude", icon: "🤖" },
  { name: "Lovable", icon: "❤️" },
  { name: "Notion", icon: "📝" },
  { name: "Gemini", icon: "✦" },
  { name: "Make", icon: "⚙️" },
  { name: "HubSpot", icon: "🔶" },
  { name: "OpenAI", icon: "🧠" },
  { name: "Slack", icon: "💬" },
  { name: "Zapier", icon: "⚡" },
  { name: "Salesforce", icon: "☁️" },
];

const ExpertiseSlider = () => {
  // Double the logos for seamless infinite scroll
  const doubledLogos = [...logos, ...logos];

  return (
    <section className="py-16 relative overflow-hidden border-y border-border/30">
      <div className="section-container text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Expertise</h2>
        <p className="text-muted-foreground">The most common tools we work with, but not limited to</p>
      </div>

      {/* Sliding logos */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-scroll-logos gap-12 w-max">
          {doubledLogos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-primary/10 hover:scale-110 cursor-default group"
            >
              <span className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">{logo.icon}</span>
              <span className="text-muted-foreground font-medium whitespace-nowrap group-hover:text-primary transition-colors">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSlider;
