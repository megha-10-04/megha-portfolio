"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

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

  useEffect(() => {
    const canvas = canvasRef.current;
    const environment = environmentRef.current;
    if (!canvas || !environment) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionPreference.matches;
    let animationFrameId: number | null = null;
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

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !window.matchMedia("(pointer: fine)").matches) return;
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    let revealObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.setAttribute("data-cosmic-reveal", "visible");
            revealObserver?.unobserve(entry.target);
          });
        }, { rootMargin: "12% 0px" });
    }
    const observeSections = () => {
      document.querySelectorAll<HTMLElement>("main section:not(#hero):not([data-cosmic-reveal])")
        .forEach((section) => {
          section.setAttribute("data-cosmic-reveal", "pending");
          revealObserver?.observe(section);
          if (!revealObserver) section.setAttribute("data-cosmic-reveal", "visible");
        });
      document.documentElement.classList.add("cosmic-reveal-ready");
    };
    const pageObserver = new MutationObserver(observeSections);
    observeSections();
    pageObserver.observe(document.body, { childList: true, subtree: true });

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
    if (prefersReducedMotion) render(lastTime);
    else animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener("change", handleMotionChange);
      pageObserver.disconnect();
      revealObserver?.disconnect();
    };
  }, []);

  return (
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
  );
}
