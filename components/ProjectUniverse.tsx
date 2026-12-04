"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

interface Particle {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  speedY: number;
  speedX: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ProjectData {
  id: string;
  slug?: string;
  number: string;
  title: string;
  category: string;
  tag: string;
  description: string;
  side: "left" | "right";
  isPlaceholder?: boolean;
}

const PROJECTS: ProjectData[] = [
  {
    id: "proj-01",
    slug: "ai-student-coach",
    number: "01 / 06",
    title: "AI STUDENT COACH",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of AI Student Coach.]",
    side: "left",
  },
  {
    id: "proj-02",
    slug: "drishti",
    number: "02 / 06",
    title: "DRISHTI",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of Drishti.]",
    side: "right",
  },
  {
    id: "proj-03",
    slug: "ai-photobooth",
    number: "03 / 06",
    title: "AI PHOTOBOOTH",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of AI Photobooth.]",
    side: "left",
  },
  {
    id: "proj-04",
    slug: "whatsapp-automation",
    number: "04 / 06",
    title: "WHATSAPP AUTOMATION",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of WhatsApp Automation.]",
    side: "right",
  },
  {
    id: "proj-05",
    number: "05 / 06",
    title: "PORTAL PLACEHOLDER 05",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: Layout testing portal frame for visual progression evaluation.]",
    side: "left",
    isPlaceholder: true,
  },
  {
    id: "proj-06",
    number: "06 / 06",
    title: "PORTAL PLACEHOLDER 06",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: Layout testing portal frame for visual progression evaluation.]",
    side: "right",
    isPlaceholder: true,
  },
];

export default function ProjectUniverse() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const axisNodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Smooth scroll progress
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  // Dynamic Canvas Stardust Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionPreference.matches;
    let animationFrameId: number | null = null;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    let pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    const resizeCanvas = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      pixelRatio = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resizeCanvas();

    const particleCount = Math.min(65, Math.floor((width * height) / 26000));
    const particles: Particle[] = [];

    const colors = [
      "rgba(210, 240, 255, ",
      "rgba(180, 220, 255, ",
      "rgba(255, 235, 210, ",
      "rgba(255, 255, 255, ",
    ];

    for (let i = 0; i < particleCount; i++) {
      const isWarm = Math.random() < 0.25;
      const color = isWarm ? colors[2] : colors[Math.floor(Math.random() * colors.length)];
      const baseAlpha = 0.12 + Math.random() * 0.45;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.1,
        alpha: baseAlpha,
        baseAlpha,
        speedY: (Math.random() - 0.5) * 0.08,
        speedX: (Math.random() - 0.5) * 0.05,
        twinkleSpeed: 0.007 + Math.random() * 0.015,
        twinklePhase: Math.random() * Math.PI * 2,
        color,
      });
    }

    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.twinklePhase += p.twinkleSpeed;
        const currentAlpha =
          p.baseAlpha + Math.sin(p.twinklePhase) * (p.baseAlpha * 0.5);

        p.x += p.speedX * dt * 60;
        p.y += p.speedY * dt * 60;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0.04, Math.min(0.9, currentAlpha))})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      resizeCanvas();
      if (prefersReducedMotion) render(performance.now());
    };
    const handleMotionChange = () => {
      prefersReducedMotion = motionPreference.matches;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
      lastTime = performance.now();
      if (prefersReducedMotion) render(lastTime);
      else animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    motionPreference.addEventListener("change", handleMotionChange);
    if (prefersReducedMotion) render(lastTime);
    else animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Programmatic scroll to specific portal
  const scrollToProject = useCallback((index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = container.clientHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetScroll = containerTop + (index / (PROJECTS.length - 1)) * totalScrollable;
    window.scrollTo({
      top: targetScroll,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  // Scroll and pointer physics share one eased frame loop, active only near this section.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number | null = null;
    let inView = false;
    let lastActiveIdx = -1;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionPreference.matches;

    const measureScroll = () => {
      const rect = container.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      targetProgressRef.current = progress;
    };

    const scheduleUpdate = () => {
      if (!inView) return;
      if (prefersReducedMotion) {
        updatePhysics();
      } else if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(updatePhysics);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || prefersReducedMotion) return;
      const rect = container.querySelector<HTMLElement>(".sticky")?.getBoundingClientRect()
        ?? container.getBoundingClientRect();
      pointerTargetRef.current = {
        x: Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2)),
        y: Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2)),
      };
      scheduleUpdate();
    };
    const handlePointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
      scheduleUpdate();
    };
    const handleScroll = () => {
      measureScroll();
      scheduleUpdate();
    };

    function updatePhysics() {
      animationFrameId = null;
      const progressDiff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current = prefersReducedMotion
        ? targetProgressRef.current
        : currentProgressRef.current + progressDiff * 0.12;
      const pointerDiffX = pointerTargetRef.current.x - pointerCurrentRef.current.x;
      const pointerDiffY = pointerTargetRef.current.y - pointerCurrentRef.current.y;
      pointerCurrentRef.current.x = prefersReducedMotion
        ? 0
        : pointerCurrentRef.current.x + pointerDiffX * 0.085;
      pointerCurrentRef.current.y = prefersReducedMotion
        ? 0
        : pointerCurrentRef.current.y + pointerDiffY * 0.085;

      const p = currentProgressRef.current;
      const s = p * (PROJECTS.length - 1);
      const currentActive = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(s)));

      if (currentActive !== lastActiveIdx) {
        lastActiveIdx = currentActive;
        setActiveProjectIndex(currentActive);
      }

      const viewportWidth = window.innerWidth;
      const isMobile = viewportWidth < 768;
      const radiusX = isMobile ? Math.min(88, viewportWidth * 0.22) : Math.min(380, viewportWidth * 0.28);
      const spacingY = isMobile ? 155 : 225;

      PROJECTS.forEach((proj, idx) => {
        const delta = idx - s;
        const absDelta = Math.abs(delta);
        const el = cardRefs.current[idx];
        const nodeEl = axisNodeRefs.current[idx];
        if (!el) return;

        const sideSign = proj.side === "left" ? -1 : 1;
        const spiralAngle = delta * 1.35 + sideSign * 0.45;
        const pointerDepth = Math.max(0.2, 1 - absDelta * 0.15);
        const x = Math.sin(spiralAngle) * radiusX + sideSign * (isMobile ? 14 : 36) + pointerCurrentRef.current.x * (isMobile ? 5 : 18) * pointerDepth;
        const y = delta * spacingY + pointerCurrentRef.current.y * (isMobile ? 3 : 10) * pointerDepth;
        const z = -absDelta * 110 - (delta > 0 ? delta * 80 : 0);
        const scale = Math.max(0.62, 1 / (1 + absDelta * 0.2));
        const opacity = Math.max(0, 1 - absDelta * 0.38);
        const rotY = Math.cos(spiralAngle) * sideSign * 8 - delta * 3 + pointerCurrentRef.current.x * 2.5;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = absDelta > 1.3 ? `blur(${Math.min(3, (absDelta - 1.3) * 1.8).toFixed(1)}px)` : "none";
        el.style.pointerEvents = absDelta < 0.65 ? "auto" : "none";
        el.style.zIndex = `${Math.round(50 - absDelta * 8)}`;

        if (nodeEl) {
          nodeEl.style.transform = `translate3d(-50%, calc(-50% + ${y.toFixed(1)}px), 0)`;
          nodeEl.style.opacity = Math.max(0.15, 1 - absDelta * 0.5).toFixed(3);
          nodeEl.style.zIndex = `${Math.round(51 - absDelta * 8)}`;
        }
      });

      const stillMoving = Math.abs(progressDiff) > 0.0005
        || Math.abs(pointerDiffX) > 0.001
        || Math.abs(pointerDiffY) > 0.001;
      if (!prefersReducedMotion && stillMoving && inView) {
        animationFrameId = requestAnimationFrame(updatePhysics);
      }
    }

    const handleMotionChange = () => {
      prefersReducedMotion = motionPreference.matches;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
      if (prefersReducedMotion) {
        currentProgressRef.current = targetProgressRef.current;
        pointerCurrentRef.current = { x: 0, y: 0 };
        pointerTargetRef.current = { x: 0, y: 0 };
        updatePhysics();
      } else {
        scheduleUpdate();
      }
    };

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView) {
            measureScroll();
            scheduleUpdate();
          } else if (animationFrameId !== null) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
          }
        }, { rootMargin: "20% 0px" })
      : null;
    observer?.observe(container);
    inView = !observer;
    measureScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    motionPreference.addEventListener("change", handleMotionChange);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      observer?.disconnect();
      motionPreference.removeEventListener("change", handleMotionChange);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="project-universe"
      ref={containerRef}
      className="relative w-full h-[220vh] bg-[#020306]/72 text-[#f2f4f8]"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-6 sm:py-8 px-6 sm:px-12 md:px-16 lg:px-24">
        {/* Galaxy Background & Fixed Vertical Cosmic Beam */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
          <div className="absolute inset-0 opacity-40 mix-blend-screen">
            <Image
              src="/images/cosmic-spiral.jpg"
              alt="Galaxy spiral streams around vertical axis"
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-[#020306] via-transparent to-[#020306] opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,10,24,0.35)_0%,#020306_80%)]" />

          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Stationary Central Vertical Cosmic Beam (Anchor Axis) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 pointer-events-none z-0">
            {/* Core Hairline Beam */}
            <div className="w-[1px] h-full bg-gradient-to-b from-cyan-300/60 via-cyan-200/40 to-cyan-300/60" />
            {/* Subtle Beam Halo */}
            <div className="absolute inset-0 -left-[1.5px] w-[4px] blur-[3px] bg-gradient-to-b from-cyan-400/40 via-cyan-300/20 to-cyan-400/35" />
            <div className="absolute inset-0 -left-[16px] w-[32px] blur-[18px] bg-gradient-to-b from-cyan-500/18 via-blue-500/08 to-cyan-500/15" />
          </div>
        </div>

        {/* Section Header */}
        <header className="relative z-30 w-full max-w-7xl mx-auto flex flex-col pointer-events-none pb-2 bg-gradient-to-b from-[#020306] via-[#020306]/85 to-transparent">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400/90 font-mono font-medium">03</span>
              <span className="text-white/20">/</span>
              <span>PROJECT UNIVERSE</span>
            </div>
            <div className="flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span>SPATIAL AXIS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70 animate-pulse" />
            </div>
          </div>

          <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              style={{ fontWeight: 100 }}
              className="font-display uppercase text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.9] tracking-[0.16em] sm:tracking-[0.2em] text-white/95"
            >
              Project Universe
            </h2>
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-white/40 uppercase font-light">
              06 PORTALS
            </p>
          </div>
        </header>

        {/* Spatial Stage: Six Portals Along Gentle Organic Curved Path */}
        <div
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 50%",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
          className="relative z-20 flex-1 w-full max-w-5xl mx-auto flex items-center justify-center pointer-events-none"
        >
          {/* Axis Orbital Node Dots on the Stationary Central Beam */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {PROJECTS.map((proj, idx) => (
              <div
                key={`axis-${proj.id}`}
                ref={(el) => {
                  axisNodeRefs.current[idx] = el;
                }}
                className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee] border border-cyan-400/80 pointer-events-none transition-opacity duration-300"
              />
            ))}
          </div>

          {/* Six Portal Frames */}
          {PROJECTS.map((proj, idx) => {
            const isFocused = activeProjectIndex === idx;

            return (
              <div
                key={proj.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                inert={!isFocused}
                style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
                className="absolute top-1/2 left-1/2 w-[88%] sm:w-[450px] md:w-[480px] lg:w-[500px] max-w-xl"
              >
                <div
                  className={`group relative rounded-xs border backdrop-blur-md p-6 sm:p-7 md:p-8 transition-all duration-400 overflow-hidden ${
                    isFocused
                      ? "border-cyan-400/50 bg-[#07132a]/85 shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
                      : "border-white/15 bg-[#050b18]/65 hover:border-cyan-400/35 hover:bg-[#07132a]/70"
                  }`}
                >
                  {/* Corner Crosshairs */}
                  <span className="absolute top-2.5 left-2.5 font-mono text-[9px] text-white/30">+</span>
                  <span className="absolute top-2.5 right-2.5 font-mono text-[9px] text-white/30">+</span>
                  <span className="absolute bottom-2.5 left-2.5 font-mono text-[9px] text-white/30">+</span>
                  <span className="absolute bottom-2.5 right-2.5 font-mono text-[9px] text-white/30">+</span>

                  {/* Header: Number & Category */}
                  <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-white/50 mb-3.5">
                    <span className="text-cyan-400 font-medium">{proj.number}</span>
                    <span className="text-white/40">{proj.category}</span>
                  </div>

                  {/* Project Title */}
                  <div className="mb-2.5">
                    <h3
                      style={{ fontWeight: 150 }}
                      className={`font-display uppercase text-2xl sm:text-3xl md:text-[2.6rem] leading-[0.94] tracking-[0.08em] transition-colors duration-400 ${
                        isFocused ? "text-cyan-100" : "text-white/85"
                      }`}
                    >
                      {proj.title}
                    </h3>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/65 font-normal tracking-wide mb-5 border-t border-white/10 pt-3">
                    {proj.description}
                  </p>

                  {/* Action Affordances */}
                  <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.24em] pt-3 border-t border-white/10">
                    {proj.isPlaceholder ? (
                      <span className="text-white/30 tracking-[0.2em]">
                        [TEST FRAME &bull; INACTIVE]
                      </span>
                    ) : (
                      <Link
                        href={`/project/${proj.slug}`}
                        className="text-cyan-300 hover:text-white transition-colors cursor-pointer"
                      >
                        ENTER PORTAL &rarr;
                      </Link>
                    )}

                    <div className="flex items-center gap-3">
                      <span className="text-white/30">[CONTENT PLACEHOLDER]</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Navigation Tracker */}
        <footer className="relative z-30 w-full max-w-7xl mx-auto flex items-center justify-between pt-3.5 pb-1 border-t border-white/10 font-mono text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-white/40 pointer-events-none bg-gradient-to-t from-[#020306] via-[#020306]/90 to-transparent">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span>
              WORLD 0{activeProjectIndex + 1} / 06 &bull;{" "}
              <span className="text-white/80">{PROJECTS[activeProjectIndex]?.title}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            {PROJECTS.map((p, idx) => (
              <button
                key={`dot-${p.id}`}
                type="button"
                onClick={() => scrollToProject(idx)}
                aria-label={`Scroll to ${p.title}`}
                className={`transition-all duration-300 cursor-pointer ${
                  activeProjectIndex === idx
                    ? "w-6 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                    : "w-1.5 h-1.5 rounded-full bg-white/25 hover:bg-white/50"
                }`}
                title={p.title}
              />
            ))}
          </div>

          <div className="hidden sm:block text-right text-white/35">
            06 PORTALS
          </div>
        </footer>
      </div>
    </section>
  );
}
