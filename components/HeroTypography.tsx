"use client";

import { useEffect, useState } from "react";
import TextPressure from "@/components/TextPressure";

export default function HeroTypography() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const entranceTimer = window.setTimeout(() => setEntered(true), 700);
    return () => window.clearTimeout(entranceTimer);
  }, []);

  return (
    <div className="relative z-10 flex w-full items-center justify-center select-none cursor-default">
      <div
        className="hero-pressure-shell h-[52vh] max-h-[520px] w-[clamp(375px,68.75vw,950px)] max-w-full"
        style={{
          opacity: entered ? 0.8 : 0,
          transition: "opacity 850ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <TextPressure
          text="MEGHA"
          fontFamily="var(--font-roboto-flex)"
          fontUrl=""
          width
          weight
          italic={false}
          smoothing={0.5}
          intensity={1.2}
          idle="none"
          clickRipple={false}
          flex
          textColor="#f4f7fb"
          className="h-full items-center !leading-[0.78] font-display text-[#f4f7fb]"
          minFontSize={120}
        />
      </div>
    </div>
  );
}
