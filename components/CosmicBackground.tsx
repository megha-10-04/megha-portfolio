"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { EmberCursor } from "@/lib/ember-cursor";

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

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const environmentRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const environment = environmentRef.current;
    if (!canvas || !environment) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerPreference = window.matchMedia("(any-pointer: fine)");
    let prefersReducedMotion = motionPreference.matches;
    let hasFinePointer = finePointerPreference.matches;
    let animationFrameId: number | null = null;
    const emberCursor = new EmberCursor();
    let mousePosition: { x: number; y: number } | null = null;
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resizeCanvas();

    // Generate faint stardust particles
    const particleCount = Math.min(65, Math.floor((width * height) / 25000));
    const particles: Particle[] = [];

    const colors = [
      "rgba(210, 240, 255, ", // icy cyan/white
      "rgba(180, 220, 255, ", // soft cosmic blue
      "rgba(255, 235, 210, ", // faint warm stardust
      "rgba(255, 255, 255, ", // pure white pinpoint
    ];

    for (let i = 0; i < particleCount; i++) {
      const isWarm = Math.random() < 0.25;
      const color = isWarm ? colors[2] : colors[Math.floor(Math.random() * colors.length)];
      const baseAlpha = 0.15 + Math.random() * 0.45;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.2,
        alpha: baseAlpha,
        baseAlpha,
        speedY: (Math.random() - 0.5) * 0.12,
        speedX: (Math.random() - 0.5) * 0.08,
        twinkleSpeed: 0.008 + Math.random() * 0.02,
        twinklePhase: Math.random() * Math.PI * 2,
        color,
      });
    }

    let lastTime = performance.now();

    const positionCursorRing = (x: number, y: number, visible: boolean) => {
      const ring = cursorRingRef.current;
      if (!ring) return;
      ring.style.transform = `translate3d(${(x - 10).toFixed(1)}px, ${(y - 10).toFixed(1)}px, 0)`;
      ring.style.opacity = visible ? "1" : "0";
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !hasFinePointer) {
        emberCursor.reset();
        mousePosition = null;
        positionCursorRing(0, 0, false);
        return;
      }

      mousePosition = { x: event.clientX, y: event.clientY };
      if (prefersReducedMotion) {
        emberCursor.reset();
        positionCursorRing(event.clientX, event.clientY, true);
        return;
      }

      emberCursor.setPointer(event.clientX, event.clientY);
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
      emberCursor.leave();
      mousePosition = null;
      positionCursorRing(0, 0, false);
    };

    let revealObserver: IntersectionObserver | null = null;
    let revealCheckFrame: number | null = null;
    const revealSection = (section: Element) => {
      section.setAttribute("data-cosmic-reveal", "visible");
      revealObserver?.unobserve(section);
    };
    const checkVisibleSections = () => {
      revealCheckFrame = null;
      const margin = window.innerHeight * 0.12;
      document.querySelectorAll<HTMLElement>('main section[data-cosmic-reveal="pending"]')
        .forEach((section) => {
          const bounds = section.getBoundingClientRect();
          if (bounds.top <= window.innerHeight + margin && bounds.bottom >= -margin) {
            revealSection(section);
          }
        });
    };
    const scheduleVisibleSectionCheck = () => {
      if (revealCheckFrame !== null) return;
      revealCheckFrame = requestAnimationFrame(checkVisibleSections);
    };
    try {
      if (typeof window.IntersectionObserver === "function") {
        revealObserver = new window.IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) revealSection(entry.target);
          });
        }, { rootMargin: "12% 0px" });
      }
    } catch {
      // The viewport check below remains available if observer setup fails.
      revealObserver = null;
    }
    const observeSections = () => {
      document.querySelectorAll<HTMLElement>("main section:not(#hero):not([data-cosmic-reveal])")
        .forEach((section) => {
          section.setAttribute("data-cosmic-reveal", "pending");
          try {
            revealObserver?.observe(section);
          } catch {
            revealObserver = null;
          }
        });
      document.documentElement.classList.add("cosmic-reveal-ready");
      scheduleVisibleSectionCheck();
    };
    const pageObserver = new MutationObserver(observeSections);
    observeSections();
    pageObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", scheduleVisibleSectionCheck, { passive: true });
    window.addEventListener("resize", scheduleVisibleSectionCheck, { passive: true });

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      if (!prefersReducedMotion) {
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;
        const pageRange = Math.max(1, document.documentElement.scrollHeight - height);
        const scrollProgress = Math.max(0, Math.min(1, window.scrollY / pageRange));
        environment.style.setProperty("--cosmic-back-x", `${(-pointerCurrent.x * 12).toFixed(2)}px`);
        environment.style.setProperty("--cosmic-back-y", `${(-pointerCurrent.y * 8 - scrollProgress * 15).toFixed(2)}px`);
        environment.style.setProperty("--cosmic-front-x", `${(pointerCurrent.x * 6).toFixed(2)}px`);
        environment.style.setProperty("--cosmic-front-y", `${(pointerCurrent.y * 4 - scrollProgress * 8).toFixed(2)}px`);
      }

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
        ctx.fillStyle = `${p.color}${Math.max(0.05, Math.min(1, currentAlpha))})`;
        ctx.fill();
      }

      if (hasFinePointer && !prefersReducedMotion) {
        emberCursor.draw(ctx, time, dt);
        const cursor = emberCursor.getCursorPosition();
        positionCursorRing(cursor.x, cursor.y, cursor.visible);
      } else if (prefersReducedMotion && hasFinePointer && mousePosition) {
        positionCursorRing(mousePosition.x, mousePosition.y, true);
      } else {
        positionCursorRing(0, 0, false);
      }

      if (!prefersReducedMotion) animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      resizeCanvas();
      if (prefersReducedMotion) render(performance.now());
    };
    const handleMotionChange = () => {
      prefersReducedMotion = motionPreference.matches;
      hasFinePointer = finePointerPreference.matches;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
      lastTime = performance.now();
      if (prefersReducedMotion) emberCursor.reset();
      if (!hasFinePointer) {
        emberCursor.reset();
        mousePosition = null;
        positionCursorRing(0, 0, false);
      } else if (prefersReducedMotion && mousePosition) {
        positionCursorRing(mousePosition.x, mousePosition.y, true);
      }
      if (prefersReducedMotion) {
        pointerCurrent.x = 0;
        pointerCurrent.y = 0;
        pointerTarget.x = 0;
        pointerTarget.y = 0;
        environment.style.setProperty("--cosmic-back-x", "0px");
        environment.style.setProperty("--cosmic-back-y", "0px");
        environment.style.setProperty("--cosmic-front-x", "0px");
        environment.style.setProperty("--cosmic-front-y", "0px");
      }
      if (prefersReducedMotion) render(lastTime);
      else animationFrameId = requestAnimationFrame(render);
    };
    const handlePointerCapabilityChange = () => {
      hasFinePointer = finePointerPreference.matches;
      if (!hasFinePointer) {
        emberCursor.reset();
        mousePosition = null;
        positionCursorRing(0, 0, false);
      }
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!prefersReducedMotion && animationFrameId === null) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
      } else if (prefersReducedMotion) {
        render(performance.now());
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionChange);
    finePointerPreference.addEventListener("change", handlePointerCapabilityChange);
    if (prefersReducedMotion) render(lastTime);
    else animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener("change", handleMotionChange);
      finePointerPreference.removeEventListener("change", handlePointerCapabilityChange);
      window.removeEventListener("scroll", scheduleVisibleSectionCheck);
      window.removeEventListener("resize", scheduleVisibleSectionCheck);
      if (revealCheckFrame !== null) cancelAnimationFrame(revealCheckFrame);
      pageObserver.disconnect();
      revealObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={environmentRef} className="cosmic-environment fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020306]" aria-hidden="true">
      {/* Cinematic Cosmic Image */}
      <div className="cosmic-environment-back absolute inset-0 select-none">
        <Image
          src="/images/cosmic-bg.jpg"
          alt="Cosmic Environment"
          fill
          priority
          quality={95}
          className="object-cover object-center scale-105 transition-transform duration-1000 opacity-80 mix-blend-screen"
          sizes="100vw"
        />
      </div>

      <div className="cosmic-environment-front absolute inset-0" />

      {/* Atmospheric Vertical Energy Axis Line */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px] cosmic-beam pointer-events-none">
        <div className="w-full h-full bg-gradient-to-b from-transparent via-cyan-300/35 to-transparent" />
        <div className="absolute inset-0 blur-[2px] bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent" />
      </div>

      {/* Horizontal Subtle Atmospheric Horizon Glow */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[1px] pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-amber-400/20 to-transparent blur-[1px]" />
      </div>

      {/* Vignette & Contrast Control Overlay so Typography remains the primary subject */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(2,3,6,0.75)_85%)]" />

      {/* Micro-particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen pointer-events-none"
      />
      </div>
      <div className="fixed inset-0 z-[45] pointer-events-none select-none" aria-hidden="true">
        <div
          ref={cursorRingRef}
          className="absolute left-0 top-0 h-5 w-5 rounded-full border border-[#0EA5E9]/70 bg-[#0EA5E9]/[0.025] shadow-[0_0_5px_rgba(14,165,233,0.28),0_0_18px_rgba(37,99,235,0.11),inset_0_0_5px_rgba(56,189,248,0.08)] opacity-0 transition-opacity duration-150"
        >
          <span className="absolute left-[35%] top-[75%] h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_6px_2px_rgba(56,189,248,0.72),0_0_14px_5px_rgba(14,165,233,0.3)]" />
        </div>
      </div>
    </>
  );
}
