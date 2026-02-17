import { useEffect, useRef } from "react";

const projects = [
  {
    title: "UGC Marketplace Startup",
    subtitle: "AI-Powered Content Platform",
    metrics: [
      { label: "Project Time", value: "2.5 weeks" },
      { label: "Result", value: "MVP Ready" },
    ],
    images: [
      "https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    ],
    description:
      "AI-powered UGC marketplace with built-in content generation tools. Streamlined the creator economy workflow significantly.",
    stack: "Lovable, n8n, Kit.ai (NanoBanana, Veo3)",
    testimonial: {
      text: '"Traditional development was too slow and expensive for me to get a MVP, but Opsify DGTL quickly transformed my concept into a market-ready app"',
      initials: "YL",
      name: "Yevhen L.",
      role: "Founder",
    },
  },
  {
    title: "Cross-System Integration",
    subtitle: "M&A Boutique",
    metrics: [
      { label: "Project Time", value: "2 weeks" },
      { label: "Time Saved", value: "34h/month" },
    ],
    images: [
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    ],
    description:
      "Automated business development workflows, eliminating manual data entry between disparate systems.",
    stack: "APIfy, Inven, SourceScrub, Google Apps Script, AgileCRM, Salesforce",
    testimonial: {
      text: '"By automating data transfers, the workflow saves our time and shifts our focus to converting high-value leads into opportunities"',
      initials: "OM",
      name: "Octavian M.",
      role: "VP of Business Development",
    },
  },
  {
    title: "Partnership CRM",
    subtitle: "Dutch Manufacturing Company",
    metrics: [
      { label: "Project Time", value: "4 weeks" },
      { label: "Leads Generated", value: "150+/week" },
    ],
    images: [
      "https://images.unsplash.com/photo-1555421689-d68471e189f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1569025690938-a00729c9e1f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543286386-713df548e9cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    ],
    description:
      "B2B lead generation and partner pre-qualification based on website analysis and Ideal Partner Profile matching.",
    stack: "Google Maps, APIfy, Claude, Google Sheets, HubSpot",
    testimonial: {
      text: '"Even after a decade globally, we underutilized our CRM automation. Opsify DGTL created a focused strategy to strengthen our CEE partnership program"',
      initials: "TF",
      name: "Tony F.",
      role: "Head of Partnerships",
    },
  },
  {
    title: "Investor Outreach Tool",
    subtitle: "Pre-Seed Startup",
    metrics: [
      { label: "Project Time", value: "3 weeks" },
      { label: "Investors Reached", value: "1,000+" },
    ],
    images: [
      "https://images.unsplash.com/photo-1579535984712-97885253248d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    ],
    description:
      "Automated investor discovery and personalized multi-step outreach based on historical investment data.",
    stack: "Crunchbase, APIfy, ChatGPT, Snov.io, HubSpot",
    testimonial: {
      text: '"The automated outreach system allowed us to connect with the right investors at the right time, significantly speeding up our fundraising process."',
      initials: "JS",
      name: "James S.",
      role: "Co-Founder",
    },
  },
];

const ProjectCard = ({ project }: { project: (typeof projects)[0] }) => (
  <div
    className="flex-shrink-0 flex flex-col rounded-3xl border border-white/10 p-6 md:p-10"
    style={{
      width: 320,
      backgroundColor: "hsl(262 60% 12%)",
    }}
  >
    {/* Header */}
    <div className="mb-7">
      <h3 className="text-2xl md:text-[32px] font-bold text-foreground leading-tight mb-1">
        {project.title}
      </h3>
      <p className="text-lg text-muted-foreground">{project.subtitle}</p>
    </div>

    {/* Metrics */}
    <div className="flex gap-6 mb-5 bg-white/[0.03] rounded-xl p-4">
      {project.metrics.map((m, i) => (
        <div key={i} className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {m.label}
          </span>
          <span className="text-base font-bold text-accent">{m.value}</span>
        </div>
      ))}
    </div>

    {/* Images */}
    <div className="flex gap-2 mb-5 h-[130px]">
      {project.images.map((src, i) => (
        <div
          key={i}
          className="flex-1 rounded-xl overflow-hidden"
          style={{ backgroundColor: "hsl(262 50% 18%)" }}
        >
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover opacity-80"
            loading="lazy"
          />
        </div>
      ))}
    </div>

    {/* Description */}
    <p className="text-sm leading-relaxed text-foreground/90 mb-4 min-h-[40px]">
      {project.description}
    </p>

    {/* Stack */}
    <div className="flex flex-wrap gap-2 items-baseline mb-5">
      <span className="text-xs text-muted-foreground font-bold">Stack:</span>
      <span className="text-[13px] text-foreground/80 leading-relaxed">
        {project.stack}
      </span>
    </div>

    {/* Testimonial */}
    <div className="mt-auto pt-6 border-t border-white/10">
      <i
        className="ri-double-quotes-l text-2xl text-accent mb-3 block"
      />
      <p className="italic text-sm leading-relaxed text-foreground mb-4 font-medium">
        {project.testimonial.text}
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-accent"
          style={{ backgroundColor: "hsl(262 40% 25%)" }}
        >
          {project.testimonial.initials}
        </div>
        <div>
          <h4 className="text-[15px] font-semibold text-foreground">
            {project.testimonial.name}
          </h4>
          <p className="text-[13px] text-muted-foreground">
            {project.testimonial.role}
          </p>
        </div>
      </div>
    </div>
  </div>
);

const ProjectsDelivered = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Calculate single set width for seamless loop
    const cards = track.children;
    const half = cards.length / 2;
    let singleSetWidth = 0;
    for (let i = 0; i < half; i++) {
      singleSetWidth += (cards[i] as HTMLElement).offsetWidth + 24; // gap
    }

    let pos = 0;
    let animId: number;
    const speed = 0.5; // px per frame

    const animate = () => {
      pos -= speed;
      if (Math.abs(pos) >= singleSetWidth) {
        pos += singleSetWidth;
      }
      track.style.transform = `translateX(${pos}px)`;
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    // Pause on hover
    const pause = () => cancelAnimationFrame(animId);
    const resume = () => {
      animId = requestAnimationFrame(animate);
    };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(animId);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  // Duplicate cards for seamless loop
  const allProjects = [...projects, ...projects];

  return (
    <section id="reviews" className="py-16 relative overflow-hidden">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="section-title mb-3">Clients & Projects</h2>
        <p className="section-subtitle mx-auto">Showcasing real impact across industries</p>
      </div>

      {/* Carousel */}
      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 pl-6"
          style={{ width: "max-content" }}
        >
          {allProjects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsDelivered;
