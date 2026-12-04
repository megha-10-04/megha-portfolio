"use client";

import Link from "next/link";

interface ResumeSection {
  title: string;
  tag: string;
  description: string;
}

const RESUME_SECTIONS: ResumeSection[] = [
  {
    title: "PROFILE",
    tag: "SUMMARY & DIRECTION",
    description:
      "[CONTENT PLACEHOLDER: Professional profile statement, creative technologist direction, and verified engineering domains.]",
  },
  {
    title: "EDUCATION",
    tag: "ACADEMIC BACKGROUND",
    description:
      "[CONTENT PLACEHOLDER: Degree, institution, specialization, and verified coursework information.]",
  },
  {
    title: "EXPERIENCE",
    tag: "CHRONOLOGY & IMPACT",
    description:
      "[CONTENT PLACEHOLDER: Professional experience, engineering roles, responsibilities, and delivered systems.]",
  },
  {
    title: "PROJECTS",
    tag: "SHIPPED WORK",
    description: "Project case studies are available in the Project Universe.",
  },
  {
    title: "SKILLS",
    tag: "TECHNICAL CAPABILITIES",
    description:
      "[CONTENT PLACEHOLDER: Programming languages, frameworks, developer tools, and system methodologies.]",
  },
  {
    title: "ACHIEVEMENTS",
    tag: "HONORS & RECOGNITION",
    description:
      "[CONTENT PLACEHOLDER: Hackathons, academic distinctions, competitions, and verified milestones.]",
  },
];

export default function MissionLog() {
  return (
    <section
      id="mission-log"
      className="relative w-full bg-[#020306]/68 text-[#f2f4f8] py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden border-t border-white/5"
    >
      {/* Background Central Cosmic Axis Guide */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,16,36,0.25)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col">
        {/* Section Header */}
        <div className="w-full flex flex-col mb-16 md:mb-20">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400/90 font-mono">06</span>
              <span className="text-white/20">/</span>
              <span>CURRICULUM VITAE</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span>DOCUMENT ARCHIVE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              style={{ fontWeight: 100 }}
              className="font-display uppercase text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9] tracking-[0.14em] sm:tracking-[0.18em] text-white/95"
            >
              Mission Log
            </h2>
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-white/40 uppercase font-light">
              Structured Archive &bull; Document Overview
            </p>
          </div>
        </div>

        {/* Calm Floating Document Panel */}
        <div className="relative rounded-xs border border-white/12 bg-[#040814]/70 backdrop-blur-md p-8 sm:p-12 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          {/* Corner Crosshairs */}
          <span className="absolute top-3 left-3 font-mono text-[10px] text-white/25">+</span>
          <span className="absolute top-3 right-3 font-mono text-[10px] text-white/25">+</span>
          <span className="absolute bottom-3 left-3 font-mono text-[10px] text-white/25">+</span>
          <span className="absolute bottom-3 right-3 font-mono text-[10px] text-white/25">+</span>

          {/* Document Header Metadata */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-8 border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400 font-medium">DOC. ID: ML-2026</span>
              <span className="text-white/20">&bull;</span>
              <span>MEGHA &bull; RESUME ARCHIVE</span>
            </div>
            <div className="text-white/30 text-[9px]">
              STATUS: [VERIFIED CONTENT PENDING]
            </div>
          </div>

          {/* Document Content Sections */}
          <div className="divide-y divide-white/5 py-4">
            {RESUME_SECTIONS.map((sec, idx) => (
              <div
                key={sec.title}
                className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group hover:bg-white/[0.01] transition-colors"
              >
                {/* Section Index & Title */}
                <div className="md:col-span-4 flex flex-col">
                  <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-cyan-400/80 mb-1">
                    0{idx + 1} / {sec.tag}
                  </span>
                  <h3
                    style={{ fontWeight: 200 }}
                    className="font-display uppercase text-2xl tracking-[0.1em] text-white/90"
                  >
                    {sec.title}
                  </h3>
                </div>

                {/* Section Content Placeholder */}
                <div className="md:col-span-8">
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/60 font-light tracking-wide">
                    {sec.description}
                  </p>
                  {sec.title === "PROJECTS" && (
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em]">
                      {[
                        ["AI Student Coach", "ai-student-coach"],
                        ["Drishti", "drishti"],
                        ["AI Photobooth", "ai-photobooth"],
                        ["WhatsApp Automation", "whatsapp-automation"],
                      ].map(([title, slug]) => (
                        <li key={slug}>
                          <Link className="text-cyan-300/70 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300" href={`/project/${slug}`}>
                            {title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Document Actions Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 font-mono text-[10px] uppercase tracking-[0.25em]">
            <div className="flex items-center gap-6">
              {/* Inactive Button Placeholders (clearly marked until actual file supplied) */}
              <button
                type="button"
                disabled
                className="px-4 py-2 border border-white/15 text-white/40 cursor-not-allowed bg-white/[0.02]"
                title="Resume asset is pending upload"
              >
                VIEW RESUME [PENDING]
              </button>
              <button
                type="button"
                disabled
                className="px-4 py-2 border border-white/15 text-white/40 cursor-not-allowed bg-white/[0.02]"
                title="Resume asset is pending upload"
              >
                DOWNLOAD PDF [PENDING]
              </button>
            </div>

            <div className="text-white/30 text-[9px] tracking-[0.22em]">
              RESUME FILE ATTACHMENT PENDING
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
