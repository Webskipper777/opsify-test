const tools = [
  {
    name: "ChatGPT",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 0 1 7.38 16.75l1.12 3.25-3.25-1.12A10 10 0 1 1 12 2z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="3" />
        <circle cx="6" cy="6" r="1.5" />
        <circle cx="18" cy="6" r="1.5" />
        <circle cx="12" cy="18" r="2" />
        <path d="M12 12v4M9.5 7.5 7.2 6.6M14.5 7.5l2.3-.9" />
      </svg>
    ),
  },
  {
    name: "n8n",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="9" width="5" height="6" rx="1" />
        <rect x="9.5" y="9" width="5" height="6" rx="1" />
        <rect x="17" y="9" width="5" height="6" rx="1" />
        <path d="M7 12h2.5M14.5 12H17" />
      </svg>
    ),
  },
  {
    name: "Asana",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="3.5" />
        <circle cx="6" cy="16" r="3.5" />
        <circle cx="18" cy="16" r="3.5" />
      </svg>
    ),
  },
  {
    name: "Claude",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-5 0-8 3.5-8 8s3 9 8 9 8-4 8-9-3-8-8-8z" />
        <path d="M9 10c1-2 3-3 5-2M10 14c1 1.5 3 2 5 1" />
      </svg>
    ),
  },
  {
    name: "Lovable",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H16l4 4v13.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    name: "Gemini",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8 7 8 17 12 22M12 2c4 5 4 15 0 20" />
        <path d="M2 12c5-4 15-4 20 0M2 12c5 4 15 4 20 0" />
      </svg>
    ),
  },
  {
    name: "Make",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
      </svg>
    ),
  },
  {
    name: "Cursor",
    svg: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3l14 9-6 2-3 6z" />
        <path d="M13 14l5 5" />
      </svg>
    ),
  },
];

const ExpertiseSlider = () => {
  const doubledTools = [...tools, ...tools];

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="section-container text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Expertise</h2>
        <p className="text-muted-foreground">The most common tools we work with, but not limited to</p>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-scroll-logos gap-12 w-max">
          {doubledTools.map((tool, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 opacity-40 text-muted-foreground hover:opacity-100 hover:text-white hover:scale-110 cursor-default"
            >
              <span className="shrink-0">{tool.svg}</span>
              <span className="font-medium whitespace-nowrap">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSlider;
