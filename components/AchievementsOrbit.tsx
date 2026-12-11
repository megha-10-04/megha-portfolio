"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import CircularCarousel from "@/components/CircularCarousel";
import PixelCard from "@/components/PixelCard";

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
  const [modalItem, setModalItem] = useState<AchievementItem | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const total = ACHIEVEMENTS.length;

  const carouselItems = useMemo(() => ACHIEVEMENTS.map((achievement) => ({
    id: achievement.id,
    title: achievement.label,
    alt: achievement.label,
    subtitle: achievement.datePlaceholder,
    achievement,
  })), []);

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

  const handleCarouselItemClick = (item: (typeof carouselItems)[number], index: number) => {
    if (index !== activeIdx) {
      setActiveIdx(index);
      return;
    }
    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setModalItem(item.achievement);
  };

  return (
    <section
      id="achievements"
      className="relative w-full bg-[#020306]/68 text-[#f2f4f8] pt-20 md:pt-24 pb-20 md:pb-28 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden select-none border-t border-white/5"
    >
      {/* Deep cosmic atmosphere behind the floating gallery */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Deep Midnight Blue Nebula Cloud */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(14,24,46,0.5)_0%,rgba(5,10,20,0.25)_55%,transparent_80%)]" />

        {/* Soft blue nebula keeps the objects suspended without a visible floor */}
        <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(90vw,900px)] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.075)_0%,rgba(37,99,235,0.035)_52%,transparent_75%)] blur-2xl" />

        {/* Vertical subtle cosmic axis spine */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/[0.04] via-[#BAE6FD]/[0.09] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-col">
        {/* Section Header */}
        <div className="w-full flex flex-col mb-8 md:mb-10">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-[#BAE6FD]/90 font-mono">05</span>
              <span className="text-white/20">/</span>
              <span>ORBITAL RECOGNITION</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span className="text-[#BAE6FD]/70">CINEMATIC ORBITAL GALLERY</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#BAE6FD]/70 shadow-[0_0_8px_#BAE6FD]" />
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

        <div className="relative h-[812px] w-full sm:h-[952px] lg:h-[1036px]">
          <CircularCarousel
            items={carouselItems}
            renderItem={(item) => {
              const achievement = item.achievement;
              const years = achievement.datePlaceholder.match(/\d{4}(?:\s*[–-]\s*\d{4})?/g)?.join(" · ");
              return (
                <PixelCard
                  className="achievement-pixel-card"
                  style={{ width: "100%", height: "100%" }}
                  colors={["#BAE6FD", "#38BDF8", "#2563EB"]}
                  gap={16}
                  speed={16}
                  pixelSize={1.8}
                  origin="pointer"
                  spotlight={0.16}
                  glow={0.22}
                  glowColor="#0EA5E9"
                  opacity={0.62}
                  fade={0.22}
                  trigger="hover"
                  clickPulse={false}
                  intro={false}
                  noFocus
                  theme="dark"
                  radius={16}
                >
                  <article className="achievement-card-content flex h-full min-w-0 flex-col p-5 sm:p-7 lg:p-8" aria-label={`${achievement.label}, ${achievement.number}`}>
                    <div className="flex items-start justify-between gap-3 border-b border-sky-200/[0.12] pb-4">
                      <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-sky-100/70">
                        <span>{achievement.number}</span>
                        <span className="h-px w-7 bg-sky-300/35" />
                        {years && <span>{years}</span>}
                      </div>
                    </div>
                    <div className="my-4 min-h-0 flex-1 overflow-hidden" aria-hidden="true">
                      <CelestialVisual type={achievement.visualType} />
                    </div>
                    <div className="mt-auto">
                      <h3 className="font-display text-2xl font-normal uppercase leading-tight tracking-[0.1em] text-white/95 sm:text-3xl">{achievement.label}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">{achievement.summary}</p>
                      {achievement.tags.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Achievement tags">
                          {achievement.tags.map((tag) => <li key={tag} className="rounded border border-sky-100/[0.12] bg-slate-950/65 px-2.5 py-1.5 font-mono text-[9px] tracking-wide text-sky-100/65">{tag}</li>)}
                        </ul>
                      )}
                    </div>
                  </article>
                </PixelCard>
              );
            }}
            activeIndex={activeIdx}
            onChange={setActiveIdx}
            onItemClick={handleCarouselItemClick}
            preset="cylinder"
            intro="none"
            cardWidth={570}
            cardHeight={700}
            aspectRatio={0.814}
            gap={28}
            autoplay="off"
            draggable
            momentum={0.58}
            snap
            focusOnClick
            pauseOnHover
            parallax={0}
            pointerLift={14}
            stretch={0}
            depthFade={0.12}
            fadeColor="#020817"
            innerShade={0.12}
            cornerRadius={16}
            ariaLabel="Achievements carousel"
            className="achievement-carousel"
            style={{ height: "100%" }}
          />
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/45 sm:flex-row sm:text-[10px]">
          <div className="min-w-0 truncate" aria-live="polite">
            <span className="mr-3 text-sky-100/55">{String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            <span className="text-sky-100/85">{ACHIEVEMENTS[activeIdx]?.label}</span>
          </div>
          <span className="text-white/35">DRAG · SWIPE · ARROW KEYS</span>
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
            className="relative w-full max-w-2xl rounded-2xl border border-[#BAE6FD]/35 bg-[#0b101c]/95 p-6 sm:p-10 text-left shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(14,165,233,0.12)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Slot & Close */}
            <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-white/40 pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2 text-[#BAE6FD]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#BAE6FD]" />
                <span>SLOT {modalItem.number} / VERIFIED ACHIEVEMENT</span>
              </div>
              <button
                type="button"
                ref={modalCloseRef}
                onClick={() => setModalItem(null)}
                className="text-white/45 hover:text-white transition-colors cursor-pointer px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BAE6FD]"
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
                <span className="text-[#BAE6FD]/90">{modalItem.datePlaceholder}</span>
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
            <div className="mb-6 p-6 rounded-xl border border-dashed border-[#BAE6FD]/25 bg-black/40 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#BAE6FD]/80 mb-1">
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
                className="hover:text-[#BAE6FD] transition-colors cursor-pointer text-white/70"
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
      // Swirling cyan spiral galaxy vortex with particle arms matching card 01 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          {/* Ambient Warm Glow */}
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(37,99,235,0.08)_50%,transparent_75%)] blur-xl" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 animate-spin-very-slow overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="vortexCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="1" />
                <stop offset="25%" stopColor="#BAE6FD" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Luminous Core */}
            <circle cx="120" cy="120" r="16" fill="url(#vortexCoreGlow)" />
            {/* Swirling Arms */}
            <path
              d="M120 120 C135 105, 160 105, 172 125 C185 145, 170 175, 145 188 C115 200, 75 178, 65 148 C52 110, 85 68, 128 55 C178 42, 218 85, 218 135"
              stroke="#BAE6FD"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M120 120 C105 135, 80 135, 68 115 C55 95, 70 65, 95 52 C125 40, 165 62, 175 92 C188 130, 155 172, 112 185 C62 198, 22 155, 22 105"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M120 120 C130 112, 145 115, 152 128 C158 142, 148 160, 132 168 C112 178, 85 162, 78 142 C70 115, 92 85, 122 75"
              stroke="#BAE6FD"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
            {/* Particle Stars & Beads */}
            <circle cx="140" cy="100" r="1.8" fill="#fff" opacity="0.95" />
            <circle cx="158" cy="138" r="2" fill="#BAE6FD" opacity="0.9" />
            <circle cx="90" cy="150" r="1.6" fill="#fff" opacity="0.85" />
            <circle cx="75" cy="95" r="1.5" fill="#BAE6FD" opacity="0.8" />
            <circle cx="190" cy="145" r="1.4" fill="#fff" opacity="0.75" />
            <circle cx="160" cy="70" r="1.2" fill="#BAE6FD" opacity="0.7" />
          </svg>
        </div>
      );

    case "planet":
      // Celestial planet orb with tilted planetary rings matching card 02 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="planetBodyGrad" cx="38%" cy="32%" r="62%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.85" />
                <stop offset="30%" stopColor="#cfa45d" stopOpacity="0.6" />
                <stop offset="75%" stopColor="#151b28" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#080c14" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="ringLinearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.85" />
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
              stroke="#BAE6FD"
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
            <circle cx="182" cy="93" r="3" fill="#fff" filter="drop-shadow(0 0 5px #BAE6FD)" />
          </svg>
        </div>
      );

    case "sphere":
      // Orbital trajectory sphere with 4-point star beacon matching card 05 in reference
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="sphereCoreGrad" cx="42%" cy="38%" r="58%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.8" />
                <stop offset="40%" stopColor="#0EA5E9" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0b101c" stopOpacity="0.9" />
              </radialGradient>
            </defs>
            {/* Outer Boundary Ring */}
            <circle cx="120" cy="120" r="54" stroke="#BAE6FD" strokeWidth="1" strokeOpacity="0.3" />
            {/* Trajectory Ring 1 */}
            <ellipse cx="120" cy="120" rx="54" ry="21" transform="rotate(15 120 120)" stroke="#BAE6FD" strokeWidth="1.6" strokeOpacity="0.8" />
            {/* Trajectory Ring 2 */}
            <ellipse cx="120" cy="120" rx="54" ry="21" transform="rotate(-35 120 120)" stroke="#38BDF8" strokeWidth="1.3" strokeOpacity="0.65" />
            {/* Core Sphere */}
            <circle cx="120" cy="120" r="32" fill="url(#sphereCoreGrad)" stroke="#BAE6FD" strokeWidth="0.8" strokeOpacity="0.45" />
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
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <ellipse cx="120" cy="120" rx="78" ry="26" stroke="#BAE6FD" strokeWidth="2" strokeOpacity="0.85" />
            <ellipse cx="120" cy="120" rx="62" ry="19" stroke="#38BDF8" strokeWidth="1.4" strokeOpacity="0.6" strokeDasharray="5 3" />
            <ellipse cx="120" cy="120" rx="46" ry="13" stroke="#0EA5E9" strokeWidth="1.4" strokeOpacity="0.45" />
            <circle cx="120" cy="120" r="16" fill="#BAE6FD" fillOpacity="0.25" stroke="#BAE6FD" strokeWidth="1" />
            <circle cx="178" cy="112" r="2.5" fill="#fff" />
          </svg>
        </div>
      );

    case "pulsar":
      // Radiant Stellar Core with Gravitational Corona
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <defs>
              <radialGradient id="pulsarGlowGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.95" />
                <stop offset="30%" stopColor="#BAE6FD" stopOpacity="0.75" />
                <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#020306" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="120" cy="120" r="38" fill="url(#pulsarGlowGrad)" />
            <circle cx="120" cy="120" r="11" fill="#fff" />
            {/* Luminous Axis Beams */}
            <line x1="120" y1="30" x2="120" y2="210" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.65" strokeDasharray="4 3" />
            <line x1="30" y1="120" x2="210" y2="120" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="4 3" />
            {/* Diamond Corona */}
            <polygon points="120,68 138,120 120,172 102,120" stroke="#BAE6FD" strokeWidth="0.9" strokeOpacity="0.55" fill="none" />
          </svg>
        </div>
      );

    case "lattice":
      // Cosmic Constellation Lattice
      return (
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.1)_0%,transparent_70%)] blur-lg" />
          <svg className="w-52 h-52 sm:w-60 sm:h-60 overflow-visible" viewBox="0 0 240 240" fill="none">
            <line x1="72" y1="96" x2="120" y2="60" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="120" y1="60" x2="168" y2="102" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="168" y1="102" x2="150" y2="168" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="150" y1="168" x2="84" y2="162" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="84" y1="162" x2="72" y2="96" stroke="#BAE6FD" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="72" y1="96" x2="150" y2="168" stroke="#BAE6FD" strokeWidth="0.9" strokeOpacity="0.3" strokeDasharray="3 3" />
            <line x1="120" y1="60" x2="84" y2="162" stroke="#BAE6FD" strokeWidth="0.9" strokeOpacity="0.3" strokeDasharray="3 3" />

            {/* Glowing Nodes */}
            <circle cx="72" cy="96" r="3.2" fill="#fff" />
            <circle cx="120" cy="60" r="3.8" fill="#BAE6FD" />
            <circle cx="168" cy="102" r="3.2" fill="#fff" />
            <circle cx="150" cy="168" r="3.5" fill="#BAE6FD" />
            <circle cx="84" cy="162" r="3" fill="#fff" />
          </svg>
        </div>
      );
  }
}
