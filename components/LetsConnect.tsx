"use client";

interface ContactChannel {
  id: string;
  number: string;
  title: string;
  tag: string;
  handlePlaceholder: string;
  actionLabel: string;
  href?: string;
}

const CHANNELS: ContactChannel[] = [
  {
    id: "channel-mail",
    number: "01",
    title: "MAIL",
    tag: "DIRECT CORRESPONDENCE",
    handlePlaceholder: "[EMAIL ADDRESS PLACEHOLDER]",
    actionLabel: "DISPATCH DISCOVERY →",
  },
  {
    id: "channel-github",
    number: "02",
    title: "GITHUB",
    tag: "SOURCE REPOSITORIES",
    handlePlaceholder: "github.com/megha-10-04",
    actionLabel: "INSPECT CODE →",
    href: "https://github.com/megha-10-04",
  },
  {
    id: "channel-linkedin",
    number: "03",
    title: "LINKEDIN",
    tag: "PROFESSIONAL NETWORK",
    handlePlaceholder: "[LINKEDIN PROFILE PLACEHOLDER]",
    actionLabel: "CONNECT NETWORK →",
  },
  {
    id: "channel-contact",
    number: "04",
    title: "CONTACT",
    tag: "INQUIRIES & COLLABORATION",
    handlePlaceholder: "[ADDITIONAL CONTACT PLACEHOLDER]",
    actionLabel: "INITIATE TRANSMISSION →",
  },
];

export default function LetsConnect() {
  return (
    <section
      id="lets-connect"
      className="relative w-full bg-[#020306]/68 text-[#f2f4f8] py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden border-t border-white/5"
    >
      {/* Background Central Cosmic Axis Guide */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,16,36,0.3)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        {/* Section Header */}
        <div className="w-full flex flex-col mb-16 md:mb-20">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400/90 font-mono">07</span>
              <span className="text-white/20">/</span>
              <span>COMMUNICATION FREQUENCY</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span>ACTIVE LISTENER</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div>
              <h2
                style={{ fontWeight: 100 }}
                className="font-display uppercase text-[clamp(3rem,7vw,6.5rem)] leading-[0.88] tracking-[0.12em] sm:tracking-[0.16em] text-white/95"
              >
                Let&rsquo;s Connect.
              </h2>
              <p className="text-xs sm:text-sm text-white/50 font-light mt-4 tracking-wide max-w-xl leading-relaxed">
                Have an idea, a project, a question, or just want to say hello?
              </p>
            </div>

            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-white/40 uppercase font-light self-start sm:self-auto">
              Channels &bull; 04 Gateways
            </p>
          </div>
        </div>

        {/* Four Understated Interactive Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHANNELS.map((ch) => (
            <div
              key={ch.id}
              className="group relative rounded-xs border border-white/10 bg-[#050b18]/45 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-cyan-400/40 hover:bg-[#07132a]/75 hover:-translate-y-1 group-focus-within:border-cyan-400/60 group-focus-within:bg-[#07132a]/75 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              {/* Corner Crosshairs */}
              <span className="absolute top-2.5 left-2.5 font-mono text-[9px] text-white/20 group-hover:text-cyan-400/40 transition-colors">+</span>
              <span className="absolute top-2.5 right-2.5 font-mono text-[9px] text-white/20 group-hover:text-cyan-400/40 transition-colors">+</span>
              <span className="absolute bottom-2.5 left-2.5 font-mono text-[9px] text-white/20 group-hover:text-cyan-400/40 transition-colors">+</span>
              <span className="absolute bottom-2.5 right-2.5 font-mono text-[9px] text-white/20 group-hover:text-cyan-400/40 transition-colors">+</span>

              {/* Panel Top Meta */}
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-white/35 pb-3 border-b border-white/5 mb-6">
                <span className="text-cyan-400/80 font-medium">GATEWAY {ch.number}</span>
                <span className="text-white/25">CHANNEL</span>
              </div>

              {/* Panel Title & Handle Placeholder */}
              <div className="mb-8">
                <h3
                  style={{ fontWeight: 150 }}
                  className="font-display uppercase text-2xl sm:text-3xl tracking-[0.12em] text-white/90 group-hover:text-cyan-100 transition-colors mb-2"
                >
                  {ch.title}
                </h3>
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-cyan-400/70 block mb-4">
                  {ch.tag}
                </span>
                <p className="font-mono text-[10px] text-white/45 tracking-wide leading-relaxed bg-black/30 p-2.5 rounded-xs border border-white/5">
                  {ch.handlePlaceholder}
                </p>
              </div>

              {/* Action Affordance (Placeholder link) */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em]">
                {ch.href ? (
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/55 group-hover:text-cyan-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                  >
                    {ch.actionLabel}
                  </a>
                ) : (
                  <>
                    <span className="text-white/40">{ch.actionLabel}</span>
                    <span className="text-white/20 text-[8px]">[PENDING]</span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Global Channel Status Line */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-white/30">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
            <span>CONTACT DATA PLACEHOLDER &bull; VERIFIED DETAILS PENDING</span>
          </div>
          <div>LOCATION: [LOCATION PLACEHOLDER]</div>
        </div>
      </div>
    </section>
  );
}
