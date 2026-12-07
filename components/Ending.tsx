"use client";

export default function Ending() {
  return (
    <section
      id="ending"
      className="relative w-full min-h-[60vh] sm:min-h-[70vh] bg-[#020306]/72 text-[#f2f4f8] flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
      {/* Soft Cosmic Atmosphere Fading Into Pure Void */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 h-40 w-[1px] bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,18,36,0.3)_0%,#020306_75%)]" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
        {/* Large Architectural MEGHA */}
        <h2
          style={{ fontWeight: 100 }}
          className="font-display uppercase text-[clamp(4.5rem,15vw,12rem)] leading-[0.85] tracking-[0.24em] text-white/95"
        >
          MEGHA
        </h2>

        {/* Minimal Understated Line */}
        <p className="font-mono text-[10px] sm:text-[12px] uppercase tracking-[0.45em] text-white/40 mt-6 sm:mt-8 font-light">
          STILL EXPLORING.
        </p>
      </div>
    </section>
  );
}
