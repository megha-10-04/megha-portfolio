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

export default function WhoIsMegha() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle stardust particle simulation matching Hero density and twinkle
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionPreference.matches;
    let animationFrameId: number | null = null;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight * 2;
    let pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    const resizeCanvas = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight * 2;
      pixelRatio = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    resizeCanvas();

    const particleCount = Math.min(75, Math.floor((width * height) / 28000));
    const particles: Particle[] = [];
    const colors = [
      "rgba(210, 240, 255, ", // icy cyan/white
      "rgba(180, 220, 255, ", // soft cosmic blue
      "rgba(255, 235, 210, ", // faint warm stardust
      "rgba(255, 255, 255, ", // pure white pinpoint
    ];

    for (let i = 0; i < particleCount; i++) {
      const isWarm = Math.random() < 0.2;
      const color = isWarm ? colors[2] : colors[Math.floor(Math.random() * colors.length)];
      const baseAlpha = 0.15 + Math.random() * 0.45;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.1,
        alpha: baseAlpha,
        baseAlpha,
        speedY: (Math.random() - 0.5) * 0.08,
        speedX: (Math.random() - 0.5) * 0.05,
        twinkleSpeed: 0.008 + Math.random() * 0.018,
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
          p.baseAlpha + Math.sin(p.twinklePhase) * (p.baseAlpha * 0.55);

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

  return (
    <section
      id="who-is-megha"
      className="relative w-full overflow-hidden bg-[#020306]/72 px-6 py-28 text-[#f2f4f8] sm:px-10 md:px-16 md:py-36 lg:px-24"
    >
      <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 opacity-40 mix-blend-screen">
          <Image
            src="/images/deep-space.png"
            alt=""
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#020306] via-transparent to-[#020306] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,32,64,0.25)_0%,transparent_70%)]" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col">
        <header className="mb-14 md:mb-20">
          <h2
            style={{ fontWeight: 100 }}
            className="font-display text-[clamp(4.2rem,10vw,8.5rem)] uppercase leading-[0.88] tracking-[0.18em] text-white/95 sm:tracking-[0.22em]"
          >
            Who Is Megha
          </h2>
        </header>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <figure className="mx-auto w-full max-w-md lg:mx-0">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/20">
              <Image
                src="/images/megha.jpg"
                alt="Megha"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-center font-sans text-sm tracking-[0.18em] text-white/55">
              MEGHA · BTECH CSE
            </figcaption>
          </figure>

          <div className="flex flex-col">
            <section aria-labelledby="megha-philosophy">
              <h3 id="megha-philosophy" className="font-sans text-xs uppercase tracking-[0.28em] text-cyan-300/80">
                PHILOSOPHY
              </h3>
              <blockquote className="mt-4 border-l border-cyan-300/50 pl-5 font-sans text-xl leading-[1.5] text-white/95 sm:text-2xl">
                "I build interactive things that feel alive, and I'm still exploring how far they can go."
              </blockquote>
            </section>

            <div className="mt-12 grid gap-9 font-sans text-[17px] leading-[1.7] text-white/75 sm:text-[18px]">
              <section aria-labelledby="megha-origin">
                <h3 id="megha-origin" className="mb-3 text-xs uppercase tracking-[0.28em] text-white/55">
                  ORIGIN
                </h3>
                <p>I'm Megha, a Computer Science student who likes building things people can actually use and interact with. I learn by making: starting with an idea, shipping a rough version, then refining it until it feels right.</p>
              </section>
              <section aria-labelledby="megha-craft">
                <h3 id="megha-craft" className="mb-3 text-xs uppercase tracking-[0.28em] text-white/55">
                  CRAFT
                </h3>
                <p>I work across code and design, mostly with React, Next.js and TypeScript, and I care about the details: motion, spacing and how something feels in the hand. My projects range from AI tools to automation, and I'm always looking for the next thing to explore.</p>
              </section>
            </div>

            <div className="mt-12 grid gap-4 border-y border-white/10 py-5 font-sans text-[15px] leading-[1.7] text-white/75 sm:grid-cols-3 sm:text-base">
              <p>BTech CSE</p>
              <p>Building: this portfolio</p>
              <p>
                GitHub: <a href="https://github.com/megha-10-04" target="_blank" rel="noreferrer" className="text-cyan-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">megha-10-04</a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8 md:mt-28">
          <div className="grid grid-cols-1 gap-8 font-sans sm:grid-cols-3 sm:gap-10">
            <section aria-labelledby="megha-languages">
              <h3 id="megha-languages" className="mb-3 text-xs uppercase tracking-[0.25em] text-white/55">Languages</h3>
              <p className="text-[17px] leading-[1.7] text-white/80 sm:text-[18px]">C++, Python, Java, TypeScript, JavaScript</p>
            </section>
            <section aria-labelledby="megha-frameworks">
              <h3 id="megha-frameworks" className="mb-3 text-xs uppercase tracking-[0.25em] text-white/55">Frameworks</h3>
              <p className="text-[17px] leading-[1.7] text-white/80 sm:text-[18px]">React, Next.js, React Native</p>
            </section>
            <section aria-labelledby="megha-tools">
              <h3 id="megha-tools" className="mb-3 text-xs uppercase tracking-[0.25em] text-white/55">Tools</h3>
              <p className="text-[17px] leading-[1.7] text-white/80 sm:text-[18px]">Git, GitHub, Firebase, VS Code</p>
            </section>
          </div>
        </div>

        <a
          href="#project-universe"
          className="mt-20 self-center font-sans text-xs uppercase tracking-[0.24em] text-white/45 transition-colors hover:text-cyan-200 md:mt-28"
        >
          ↓ PROJECTS
        </a>
      </div>
    </section>
  );
}
