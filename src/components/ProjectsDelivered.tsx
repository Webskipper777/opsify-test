import { useEffect, useRef, useState, useCallback } from "react";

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
  const posRef = useRef(0);
  const animIdRef = useRef<number>(0);
  const singleSetWidthRef = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStartPos = useRef(0);
  const dragDistance = useRef(0);
  const [dragging, setDragging] = useState(false);

  const wrapPos = useCallback((p: number) => {
    const w = singleSetWidthRef.current;
    if (w === 0) return p;
    while (p > 0) p -= w;
    while (Math.abs(p) >= w) p += w;
    return p;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.children;
    const half = cards.length / 2;
    let singleSetWidth = 0;
    for (let i = 0; i < half; i++) {
      singleSetWidth += (cards[i] as HTMLElement).offsetWidth + 24;
    }
    singleSetWidthRef.current = singleSetWidth;

    const speed = 0.5;

    const animate = () => {
      if (!isDragging.current) {
        posRef.current -= speed;
        posRef.current = wrapPos(posRef.current);
        track.style.transform = `translateX(${posRef.current}px)`;
      }
      animIdRef.current = requestAnimationFrame(animate);
    };

    animIdRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animIdRef.current);
    };
  }, [wrapPos]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    scrollStartPos.current = posRef.current;
    dragDistance.current = 0;
    setDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const delta = e.clientX - startX.current;
    dragDistance.current = Math.abs(delta);
    posRef.current = wrapPos(scrollStartPos.current + delta);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${posRef.current}px)`;
    }
  }, [wrapPos]);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
    setDragging(false);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    scrollStartPos.current = posRef.current;
    dragDistance.current = 0;
    setDragging(true);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const delta = e.touches[0].clientX - startX.current;
    dragDistance.current = Math.abs(delta);
    posRef.current = wrapPos(scrollStartPos.current + delta);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${posRef.current}px)`;
    }
  }, [wrapPos]);

  const handleClickCapture = useCallback((e: React.MouseEvent) => {
    if (dragDistance.current > 5) {
      e.preventDefault();
      e.stopPropagation();
    }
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
          style={{
            width: "max-content",
            cursor: dragging ? "grabbing" : "grab",
            userSelect: "none",
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClickCapture={handleClickCapture}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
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
