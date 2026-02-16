const tools = [
  { name: "HubSpot", icon: "ri-share-circle-line" },
  { name: "n8n", icon: "ri-flow-chart" },
  { name: "Asana", icon: "ri-task-line" },
  { name: "Claude", icon: "ri-robot-2-line" },
  { name: "Lovable", icon: "ri-heart-3-line" },
  { name: "Notion", icon: "ri-file-list-3-line" },
  { name: "Gemini", icon: "ri-google-fill" },
  { name: "Make", icon: "ri-magic-line" },
  { name: "Cursor", icon: "ri-code-s-slash-line" },
  { name: "ChatGPT", icon: "ri-openai-fill" },
];

const ExpertiseSlider = () => {
  const doubledTools = [...tools, ...tools];

  return (
    <section className="py-[60px] relative overflow-hidden bg-secondary border-y border-white/5">
      <div className="section-container text-center mb-10">
        <h2 className="text-2xl font-bold text-foreground mb-2">Expertise</h2>
        <p className="text-muted-foreground text-base">
          The most common tools we work with, but not limited to
        </p>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges matching bg-secondary */}
        <div className="absolute left-0 top-0 bottom-0 w-[200px] bg-gradient-to-r from-secondary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-[200px] bg-gradient-to-l from-secondary to-transparent z-10" />

        <div className="flex animate-scroll-logos gap-20 w-max">
          {doubledTools.map((tool, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-[#666] text-base font-bold whitespace-nowrap transition-all duration-300 hover:text-white hover:[filter:drop-shadow(0_0_8px_rgba(255,255,255,0.3))] cursor-default"
            >
              <i className={`${tool.icon} text-[32px]`} />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSlider;
