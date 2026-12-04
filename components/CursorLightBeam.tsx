"use client";

import { useEffect, useRef, useState } from "react";

export default function CursorLightBeam() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const beamRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -1000, y: -1000 });
  const currentPos = useRef({ x: -1000, y: -1000 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const mountFrameId = requestAnimationFrame(() => setMounted(true));

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setVisible(false);
        return;
      }
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      setVisible(true);
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    // Smooth animation loop using lerp for cinematic float
    const animate = () => {
      const ease = 0.14;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      const { x, y } = currentPos.current;

      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(calc(${x.toFixed(2)}px - 50%), calc(${y.toFixed(2)}px - 50%), 0)`;
      }

      const dx = targetPos.current.x - x;
      const dy = targetPos.current.y - y;
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId.current = requestAnimationFrame(animate);
      } else {
        rafId.current = null;
      }
    };

    const scheduleAnimation = () => {
      if (rafId.current === null) rafId.current = requestAnimationFrame(animate);
    };
    window.addEventListener("pointermove", scheduleAnimation, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", scheduleAnimation);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      cancelAnimationFrame(mountFrameId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 450ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className="fixed inset-0 pointer-events-none z-[45] overflow-hidden select-none"
    >
      {/* VERTICAL COSMIC LIGHT BEAM (Follows Cursor X across full height) */}
      <div
        ref={beamRef}
        className="absolute top-0 bottom-0 left-0 -ml-[1px] w-[2px] will-change-transform"
      >
        {/* Core slender hairline light beam */}
        <div className="w-full h-full bg-gradient-to-b from-transparent via-cyan-300/30 to-transparent" />

        {/* Soft diffused ambient beam refraction aura */}
        <div className="absolute top-0 bottom-0 -left-12 w-24 bg-gradient-to-b from-transparent via-cyan-400/[0.045] to-transparent blur-md" />
        <div className="absolute top-0 bottom-0 -left-20 w-40 bg-gradient-to-b from-transparent via-amber-200/[0.025] to-transparent blur-xl" />
      </div>

      {/* CURSOR CELESTIAL LIGHT BLOOM (Follows Cursor X & Y) */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[280px] h-[280px] will-change-transform flex items-center justify-center"
      >
        {/* Soft radial starlight aura */}
        <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(255,248,235,0.14)_0%,rgba(56,189,248,0.08)_35%,rgba(34,211,238,0.02)_60%,transparent_75%)] blur-lg" />

        {/* Delicate horizontal starlight glint */}
        <div className="absolute w-28 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[0.5px]" />
      </div>
    </div>
  );
}
