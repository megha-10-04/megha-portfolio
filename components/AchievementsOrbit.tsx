"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface AchievementItem {
  id: string;
  number: string;
  label: string;
  summary: string;
  tags: string[];
  datePlaceholder: string;
  orgPlaceholder: string;
  rolePlaceholder: string;
  detailPlaceholder: string;
  visualType: "vortex" | "planet" | "rings" | "pulsar" | "sphere" | "lattice";
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-01",
    number: "01",
    label: "[ACHIEVEMENT 01]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2025 – 2026]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "vortex",
  },
  {
    id: "ach-02",
    number: "02",
    label: "[ACHIEVEMENT 02]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2025 – 2026]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "planet",
  },
  {
    id: "ach-03",
    number: "03",
    label: "[ACHIEVEMENT 03]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2024 – 2025]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "rings",
  },
  {
    id: "ach-04",
    number: "04",
    label: "[ACHIEVEMENT 04]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2024 – 2025]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "pulsar",
  },
  {
    id: "ach-05",
    number: "05",
    label: "[ACHIEVEMENT 05]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2023 – 2024]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "sphere",
  },
  {
    id: "ach-06",
    number: "06",
    label: "[ACHIEVEMENT 06]",
    summary: "[CONTENT PLACEHOLDER: Short description of milestone, competition, or recognized technical work.]",
    tags: ["[DOMAIN 01]", "[DOMAIN 02]", "[DOMAIN 03]"],
    datePlaceholder: "[DATE PLACEHOLDER: 2023 – 2024]",
    orgPlaceholder: "[ORGANISATION PLACEHOLDER: Issuing entity or competitive event]",
    rolePlaceholder: "[ROLE PLACEHOLDER: Lead Developer / Architect / Contributor]",
    detailPlaceholder: "[CONTENT PLACEHOLDER: Full detailed technical overview, evaluation criteria, and engineering significance of this achievement.]",
    visualType: "lattice",
  },
];

export default function AchievementsOrbit() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [modalItem, setModalItem] = useState<AchievementItem | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardsPlaneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const startXRef = useRef(0);
  const currentDragRef = useRef(0);
  const hasMovedRef = useRef(false);

  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const tiltRafRef = useRef<number | null>(null);

  const total = ACHIEVEMENTS.length;

  const goToNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  const applyPlaneTransform = useCallback(() => {
    const plane = cardsPlaneRef.current;
    if (!plane) return;
    const { x, y } = currentTiltRef.current;
    const dragX = currentDragRef.current;
    plane.style.transform = `translate3d(${(x * 10 + dragX).toFixed(1)}px, ${(y * -5).toFixed(1)}px, 0) rotateX(${(y * -3).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  }, []);

  const animateTilt = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targetTiltRef.current = { x: 0, y: 0 };
      currentTiltRef.current = { x: 0, y: 0 };
      applyPlaneTransform();
      return;
    }
    if (tiltRafRef.current !== null) return;

    const step = () => {
      const ease = 0.085;
      const dx = targetTiltRef.current.x - currentTiltRef.current.x;
      const dy = targetTiltRef.current.y - currentTiltRef.current.y;
      currentTiltRef.current.x += dx * ease;
      currentTiltRef.current.y += dy * ease;
      applyPlaneTransform();

      if (Math.abs(dx) > 0.0007 || Math.abs(dy) > 0.0007) {
        tiltRafRef.current = requestAnimationFrame(step);
      } else {
        currentTiltRef.current = { ...targetTiltRef.current };
        applyPlaneTransform();
        tiltRafRef.current = null;
      }
    };

    tiltRafRef.current = requestAnimationFrame(step);
  }, [applyPlaneTransform]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateResponsiveState = () => setIsMobile(mobileQuery.matches);
    const updateMotionState = () => {
      setReduceMotion(motionQuery.matches);
      if (motionQuery.matches) {
        if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
        targetTiltRef.current = { x: 0, y: 0 };
        currentTiltRef.current = { x: 0, y: 0 };
        applyPlaneTransform();
      }
    };
    updateResponsiveState();
    updateMotionState();
    mobileQuery.addEventListener("change", updateResponsiveState);
    motionQuery.addEventListener("change", updateMotionState);
    return () => {
      mobileQuery.removeEventListener("change", updateResponsiveState);
      motionQuery.removeEventListener("change", updateMotionState);
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    };
  }, [applyPlaneTransform]);

  // Section cursor movement listener
  const handleSectionMouseMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isDragging || modalItem) return;
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normalizedY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltRef.current = {
      x: Math.max(-1, Math.min(1, normalizedX)),
      y: Math.max(-1, Math.min(1, normalizedY)),
    };
    animateTilt();
  };

  const handleSectionMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
    animateTilt();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalItem || !sectionRef.current?.contains(document.activeElement)) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalItem, goToNext, goToPrev]);

  useEffect(() => {
    if (!modalItem) return;
    const focusable = () => Array.from(
      document.querySelectorAll<HTMLElement>(
        "[role='dialog'] button:not([disabled]), [role='dialog'] a[href], [role='dialog'] [tabindex]:not([tabindex='-1'])",
      ),
    );
    modalCloseRef.current?.focus();
    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setModalItem(null);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    };
  }, [modalItem]);

  // Pointer drag handling
  const handlePointerDown = (e: React.PointerEvent) => {
    if (modalItem) return;
    setIsDragging(true);
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    currentDragRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasMovedRef.current = true;
    }
    currentDragRef.current = deltaX;
    applyPlaneTransform();
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const deltaX = currentDragRef.current;
    currentDragRef.current = 0;
    applyPlaneTransform();

    const threshold = 50;
    if (deltaX < -threshold) {
      goToNext();
    } else if (deltaX > threshold) {
      goToPrev();
    }
  };

  // Card click handler
  const handleCardClick = (idx: number) => {
    if (hasMovedRef.current) return;
    if (idx === activeIdx) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      setModalItem(ACHIEVEMENTS[idx]);
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <section
      id="achievements"
      ref={sectionRef}
      onPointerMove={handleSectionMouseMove}
      onPointerLeave={handleSectionMouseLeave}
      className="relative w-full bg-[#020306]/68 text-[#f2f4f8] pt-20 md:pt-24 pb-20 md:pb-28 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden select-none border-t border-white/5"
    >
      {/* Deep cosmic atmosphere behind the floating gallery */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Deep Midnight Blue Nebula Cloud */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(14,24,46,0.5)_0%,rgba(5,10,20,0.25)_55%,transparent_80%)]" />

        {/* Soft amber nebula keeps the objects suspended without a visible floor */}
        <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(90vw,900px)] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(235,190,120,0.09)_0%,rgba(80,92,124,0.035)_52%,transparent_75%)] blur-2xl" />

        {/* Vertical subtle cosmic axis spine */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/[0.04] via-[#f5d79e]/[0.09] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        {/* Section Header */}
        <div className="w-full flex flex-col mb-8 md:mb-10">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-[#f5d79e]/90 font-mono">05</span>
              <span className="text-white/20">/</span>
              <span>ORBITAL RECOGNITION</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span className="text-[#f5d79e]/70">CINEMATIC ORBITAL GALLERY</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5d79e]/70 shadow-[0_0_8px_#f5d79e]" />
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              style={{ fontWeight: 100 }}
              className="font-display uppercase text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[0.9] tracking-[0.14em] sm:tracking-[0.18em] text-white/95"
            >
              Achievements
            </h2>
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-white/40 uppercase font-light">
              Floating Collection &bull; Drag or Click to Inspect
            </p>
          </div>
        </div>

        {/* Floating gallery on one consistent horizontal plane */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full h-[540px] sm:h-[620px] lg:h-[680px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
          style={{ perspective: "1500px" }}
        >
          {/* Cards share one vertical plane; depth comes from scale and perspective only */}
          <div
            ref={cardsPlaneRef}
            className="relative w-full h-full flex items-center justify-center pointer-events-none will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {ACHIEVEMENTS.map((item, idx) => {
              const diff = idx - activeIdx;
              const absDiff = Math.abs(diff);
              const isCenter = diff === 0;
              const stepX = isMobile ? 210 : 330;
              const translateX = diff * stepX;
              const translateZ = -absDiff * (isMobile ? 85 : 115);
              const rotateY = diff === 0 ? 0 : diff < 0 ? 11 : -11;
              const scale = Math.max(0.7, 1 - absDiff * 0.13);
              const opacity = absDiff > 2.2 ? 0 : Math.max(0.38, 1 - absDiff * 0.26);
              const zIndex = Math.round(30 - absDiff * 10);

              return (
                <article
                  key={item.id}
                  style={{
                    transform: `translateX(${translateX.toFixed(1)}px) translateZ(${translateZ.toFixed(1)}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transition: isDragging || reduceMotion
                      ? "none"
                      : "transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 550ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="absolute w-[290px] sm:w-[360px] lg:w-[410px] h-[450px] sm:h-[530px] lg:h-[590px] pointer-events-auto select-none group will-change-transform"
                  aria-label={`${item.label} — Slot ${item.number}`}
                  inert={opacity === 0}
                >
                  {/* MAIN CARD GLASS CONTAINER */}
                  <div
                    className={`relative w-full h-full rounded-[22px] p-5 sm:p-7 flex flex-col justify-between overflow-hidden backdrop-blur-xl transition-all duration-500 ${
                      isCenter
                        ? "bg-[#0b101c]/80 border border-[#f5d79e]/45 shadow-[0_0_35px_rgba(235,190,120,0.22),inset_0_0_22px_rgba(245,215,160,0.14),0_30px_60px_rgba(0,0,0,0.85)]"
                        : "bg-[#070b14]/75 border border-[#f5d79e]/22 shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
                    }`}
                  >
                    {/* Warm Champagne Corner Glow Accents */}
                    <div className="absolute top-0 left-0 w-36 h-36 bg-[radial-gradient(circle_at_top_left,rgba(245,215,160,0.2)_0%,transparent_70%)] pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-36 h-36 bg-[radial-gradient(circle_at_bottom_right,rgba(235,190,120,0.14)_0%,transparent_70%)] pointer-events-none" />

                    {/* TOP BAR: Number, Dash, and Diagonal Arrow */}
                    <div className="relative z-10 flex items-center justify-between pb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#f5d79e] font-medium">
                          {item.number}
                        </span>
                        <span className="w-6 sm:w-8 h-[1px] bg-[#f5d79e]/45" />
                      </div>

                      {/* Diagonal Arrow Icon */}
                      <button
                        type="button"
                        onClick={() => handleCardClick(idx)}
                        className="text-[#f5d79e]/80 group-hover:text-[#f5d79e] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d79e]"
                        aria-label={`Inspect ${item.label}`}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </button>
                    </div>

                    {/* CENTER VISUAL AREA: Floating Seamless Celestial Artwork (No box borders, matching reference) */}
                    <div className="relative z-10 w-full flex-1 flex items-center justify-center overflow-hidden my-2">
                      <CelestialVisual type={item.visualType} />
                    </div>

                    {/* LOWER CONTENT BLOCK: Title, Description, and Tags */}
                    <div className="relative z-10 flex flex-col pt-1">
                      <h3 className="font-display uppercase text-lg sm:text-xl lg:text-2xl tracking-[0.16em] text-white/95 mb-1.5 font-normal">
                        {item.label}
                      </h3>

                      <p className="text-[11px] sm:text-xs leading-relaxed text-white/65 font-light line-clamp-2 mb-3">
                        {item.summary}
                      </p>

                      {/* Tags Row */}
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 sm:py-1 rounded-md border border-white/12 bg-white/[0.04] font-mono text-[9px] sm:text-[10px] text-white/60 tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </article>
              );
            })}
          </div>
        </div>

        {/* Orbit Gallery Controls & Indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-white/40">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f5d79e] shadow-[0_0_8px_#f5d79e]" />
            <span>
              FOCUS: <span className="text-[#f5d79e]/90 font-medium">{ACHIEVEMENTS[activeIdx]?.label}</span>
            </span>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={goToPrev}
              className="p-2 px-3.5 border border-white/15 hover:border-[#f5d79e]/50 hover:text-white transition-colors cursor-pointer rounded-xs"
              aria-label="Previous achievement"
            >
              &larr; PREV
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {ACHIEVEMENTS.map((a, i) => (
                <button
                  key={`dot-${a.id}`}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`transition-all duration-300 cursor-pointer ${
                    activeIdx === i
                      ? "w-4 h-1.5 rounded-full bg-[#f5d79e] shadow-[0_0_6px_#f5d79e]"
                      : "w-1.5 h-1.5 rounded-full bg-white/25 hover:bg-white/50"
                  }`}
                  aria-label={`Select slot ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              className="p-2 px-3.5 border border-white/15 hover:border-[#f5d79e]/50 hover:text-white transition-colors cursor-pointer rounded-xs"
              aria-label="Next achievement"
            >
              NEXT &rarr;
            </button>
          </div>

          <div className="text-white/35 text-[9px] tracking-[0.3em]">
            DRAG / SWIPE TO ROTATE
          </div>
        </div>
      </div>

      {/* RESTRAINED DETAIL MODAL VIEW (Section 6 Requirement) */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-dialog-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalItem(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#f5d79e]/35 bg-[#0b101c]/95 p-6 sm:p-10 text-left shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(235,190,120,0.15)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Slot & Close */}
            <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-white/40 pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2 text-[#f5d79e]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f5d79e]" />
                <span>SLOT {modalItem.number} / VERIFIED ACHIEVEMENT</span>
              </div>
              <button
                type="button"
                ref={modalCloseRef}
                onClick={() => setModalItem(null)}
                className="text-white/45 hover:text-white transition-colors cursor-pointer px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d79e]"
                aria-label="Close modal"
              >
                [CLOSE &times;]
              </button>
            </div>

            {/* Achievement Title */}
            <h3 id="achievement-dialog-title" className="font-display text-2xl sm:text-4xl uppercase tracking-[0.14em] text-white/95 mb-4">
              {modalItem.label}
            </h3>

            {/* Metadata Grid (Date, Organisation, Role) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-3.5 rounded-xl border border-white/10 bg-white/[0.02] font-mono text-[10px] tracking-wider">
              <div>
                <span className="text-white/35 block mb-1">DATE:</span>
                <span className="text-[#f5d79e]/90">{modalItem.datePlaceholder}</span>
              </div>
              <div>
                <span className="text-white/35 block mb-1">ORGANISATION:</span>
                <span className="text-white/75">{modalItem.orgPlaceholder}</span>
              </div>
              <div>
                <span className="text-white/35 block mb-1">ROLE:</span>
                <span className="text-white/75">{modalItem.rolePlaceholder}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/35 block mb-2">
                DESCRIPTION
              </span>
              <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                {modalItem.detailPlaceholder}
              </p>
            </div>

            {/* Certificate / Image Frame Placeholder */}
            <div className="mb-6 p-6 rounded-xl border border-dashed border-[#f5d79e]/25 bg-black/40 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f5d79e]/80 mb-1">
                [CERTIFICATE / ASSET PLACEHOLDER]
              </span>
              <span className="font-mono text-[9px] text-white/35">
                Official credential document or event photograph will be mounted here.
              </span>
            </div>

            {/* Footer with Related Link Placeholder & Return Button */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em]">
              <span className="text-white/35">
                LINK: [CONTENT PLACEHOLDER: CREDENTIAL URL PENDING]
              </span>

              <button
                type="button"
                onClick={() => setModalItem(null)}
                className="hover:text-[#f5d79e] transition-colors cursor-pointer text-white/70"
              >
                RETURN TO GALLERY &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// -----------------------------------------------------------------------------
// CELESTIAL VISUALS (Seamless Floating Artwork matching the Reference Image)
// -----------------------------------------------------------------------------
function CelestialVisual({ type }: { type: AchievementItem["visualType"] }) {
  switch (type) {
    case "vortex":
      // Swirling golden spiral galaxy vortex with particle arms matching card 01 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          {/* Ambient Warm Glow */}
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.22)_0%,rgba(212,175,55,0.08)_50%,transparent_75%)] blur-xl" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 animate-spin-very-slow overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="vortexCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fffdfa" stopOpacity="1" />
                <stop offset="25%" stopColor="#f5d79e" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#d4af37" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Luminous Core */}
            <circle cx="120" cy="120" r="16" fill="url(#vortexCoreGlow)" />
            {/* Swirling Arms */}
            <path
              d="M120 120 C135 105, 160 105, 172 125 C185 145, 170 175, 145 188 C115 200, 75 178, 65 148 C52 110, 85 68, 128 55 C178 42, 218 85, 218 135"
              stroke="#f5d79e"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M120 120 C105 135, 80 135, 68 115 C55 95, 70 65, 95 52 C125 40, 165 62, 175 92 C188 130, 155 172, 112 185 C62 198, 22 155, 22 105"
              stroke="#e8c88c"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M120 120 C130 112, 145 115, 152 128 C158 142, 148 160, 132 168 C112 178, 85 162, 78 142 C70 115, 92 85, 122 75"
              stroke="#fff6e5"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
            {/* Particle Stars & Beads */}
            <circle cx="140" cy="100" r="1.8" fill="#fff" opacity="0.95" />
            <circle cx="158" cy="138" r="2" fill="#f5d79e" opacity="0.9" />
            <circle cx="90" cy="150" r="1.6" fill="#fff" opacity="0.85" />
            <circle cx="75" cy="95" r="1.5" fill="#f5d79e" opacity="0.8" />
            <circle cx="190" cy="145" r="1.4" fill="#fff" opacity="0.75" />
            <circle cx="160" cy="70" r="1.2" fill="#f5d79e" opacity="0.7" />
          </svg>
        </div>
      );

    case "planet":
      // Celestial planet orb with tilted planetary rings matching card 02 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.18)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="planetBodyGrad" cx="38%" cy="32%" r="62%">
                <stop offset="0%" stopColor="#fff8ed" stopOpacity="0.85" />
                <stop offset="30%" stopColor="#cfa45d" stopOpacity="0.6" />
                <stop offset="75%" stopColor="#151b28" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#080c14" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="ringLinearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5d79e" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#d4af37" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#f5d79e" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {/* Rear Ring Section */}
            <ellipse
              cx="120"
              cy="120"
              rx="90"
              ry="28"
              transform="rotate(-24 120 120)"
              stroke="url(#ringLinearGrad)"
              strokeWidth="1.8"
              opacity="0.4"
              strokeDasharray="4 2"
            />
            {/* Planet Sphere */}
            <circle
              cx="120"
              cy="120"
              r="44"
              fill="url(#planetBodyGrad)"
              stroke="#f5d79e"
              strokeWidth="0.9"
              strokeOpacity="0.5"
            />
            {/* Front Ring Section */}
            <path
              d="M 38 154 A 90 28 -24 0 0 202 86"
              stroke="url(#ringLinearGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.95"
            />
            {/* Orbital Satellite Node */}
            <circle cx="182" cy="93" r="3" fill="#fff" filter="drop-shadow(0 0 5px #f5d79e)" />
          </svg>
        </div>
      );

    case "sphere":
      // Orbital trajectory sphere with 4-point star beacon matching card 05 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.18)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="sphereCoreGrad" cx="42%" cy="38%" r="58%">
                <stop offset="0%" stopColor="#fff8ed" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#d4af37" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0b101c" stopOpacity="0.9" />
              </radialGradient>
            </defs>
            {/* Outer Boundary Ring */}
            <circle cx="120" cy="120" r="54" stroke="#f5d79e" strokeWidth="1" strokeOpacity="0.3" />
            {/* Trajectory Ring 1 */}
            <ellipse cx="120" cy="120" rx="54" ry="21" transform="rotate(15 120 120)" stroke="#f5d79e" strokeWidth="1.6" strokeOpacity="0.8" />
            {/* Trajectory Ring 2 */}
            <ellipse cx="120" cy="120" rx="54" ry="21" transform="rotate(-35 120 120)" stroke="#e8c88c" strokeWidth="1.3" strokeOpacity="0.65" />
            {/* Core Sphere */}
            <circle cx="120" cy="120" r="32" fill="url(#sphereCoreGrad)" stroke="#f5d79e" strokeWidth="0.8" strokeOpacity="0.45" />
            {/* Radiant North-East Star Beacon */}
            <circle cx="158" cy="88" r="3.5" fill="#fff" />
            <line x1="158" y1="74" x2="158" y2="102" stroke="#fff" strokeWidth="1" opacity="0.85" />
            <line x1="144" y1="88" x2="172" y2="88" stroke="#fff" strokeWidth="1" opacity="0.85" />
          </svg>
        </div>
      );

    case "rings":
      // Multi-tier planetary rings
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.15)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <ellipse cx="120" cy="120" rx="78" ry="26" stroke="#f5d79e" strokeWidth="2" strokeOpacity="0.85" />
            <ellipse cx="120" cy="120" rx="62" ry="19" stroke="#e8c88c" strokeWidth="1.4" strokeOpacity="0.6" strokeDasharray="5 3" />
            <ellipse cx="120" cy="120" rx="46" ry="13" stroke="#d4af37" strokeWidth="1.4" strokeOpacity="0.45" />
            <circle cx="120" cy="120" r="16" fill="#fff8ed" fillOpacity="0.25" stroke="#f5d79e" strokeWidth="1" />
            <circle cx="178" cy="112" r="2.5" fill="#fff" />
          </svg>
        </div>
      );

    case "pulsar":
      // Radiant Stellar Core with Gravitational Corona
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.22)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="pulsarGlowGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff8ed" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#f5d79e" stopOpacity="0.75" />
                <stop offset="65%" stopColor="#d4af37" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#020306" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="120" cy="120" r="38" fill="url(#pulsarGlowGrad)" />
            <circle cx="120" cy="120" r="11" fill="#fff" />
            {/* Luminous Axis Beams */}
            <line x1="120" y1="30" x2="120" y2="210" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.65" strokeDasharray="4 3" />
            <line x1="30" y1="120" x2="210" y2="120" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="4 3" />
            {/* Diamond Corona */}
            <polygon points="120,68 138,120 120,172 102,120" stroke="#f5d79e" strokeWidth="0.9" strokeOpacity="0.55" fill="none" />
          </svg>
        </div>
      );

    case "lattice":
      // Cosmic Constellation Lattice
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(245,215,160,0.15)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <line x1="72" y1="96" x2="120" y2="60" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="120" y1="60" x2="168" y2="102" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="168" y1="102" x2="150" y2="168" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="150" y1="168" x2="84" y2="162" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="84" y1="162" x2="72" y2="96" stroke="#f5d79e" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="72" y1="96" x2="150" y2="168" stroke="#f5d79e" strokeWidth="0.9" strokeOpacity="0.3" strokeDasharray="3 3" />
            <line x1="120" y1="60" x2="84" y2="162" stroke="#f5d79e" strokeWidth="0.9" strokeOpacity="0.3" strokeDasharray="3 3" />

            {/* Glowing Nodes */}
            <circle cx="72" cy="96" r="3.2" fill="#fff" />
            <circle cx="120" cy="60" r="3.8" fill="#f5d79e" />
            <circle cx="168" cy="102" r="3.2" fill="#fff" />
            <circle cx="150" cy="168" r="3.5" fill="#f5d79e" />
            <circle cx="84" cy="162" r="3" fill="#fff" />
          </svg>
        </div>
      );
  }
}
