import { useCallback, useEffect, useRef, useState } from "react";

const tools = [
  { name: "HubSpot", icon: "ri-hubspot-line" },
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

  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const animIdRef = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStartPos = useRef(0);
  const dragDistance = useRef(0);
  const [dragging, setDragging] = useState(false);

  const wrapPos = useCallback((p: number) => {
    const w = singleSetWidthRef.current;
    if (w === 0) return p;
    while (p > 0) p -= w;
    while (p < -w) p += w;
    return p;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const children = track.children;
    const half = children.length / 2;
    let w = 0;
    for (let i = 0; i < half; i++) {
      w += (children[i] as HTMLElement).offsetWidth + 80; // gap-20 = 80px
    }
    singleSetWidthRef.current = w;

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

    return () => cancelAnimationFrame(animIdRef.current);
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

  return (
    <section className="py-12 relative overflow-hidden bg-secondary border-y border-white/5">
      <div className="section-container text-center mb-8">
        <h2 className="section-title mb-2">Expertise</h2>
        <p className="section-subtitle mx-auto">
          The most common tools in the stack, but not limited to
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[200px] bg-gradient-to-r from-secondary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-[200px] bg-gradient-to-l from-secondary to-transparent z-10" />

        <div
          ref={trackRef}
          className="flex gap-20 w-max"
          style={{
            cursor: dragging ? "grabbing" : "grab",
            userSelect: "none",
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {doubledTools.map((tool, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-muted-foreground/50 text-2xl font-bold whitespace-nowrap transition-all duration-300 hover:text-foreground hover:[filter:drop-shadow(0_0_8px_hsl(var(--foreground)/0.3))] cursor-default"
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
