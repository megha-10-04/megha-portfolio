"use client";

import { useState } from "react";

interface SkillNode {
  id: string;
  name: string;
  category: "Languages" | "Frameworks" | "Tools";
  x: number; // percentage in category constellation space
  y: number;
  projects?: string[];
}

interface SkillCluster {
  category: "Languages" | "Frameworks" | "Tools";
  tag: string;
  index: string;
  skills: SkillNode[];
  edges: [number, number][]; // pairs of skill indices to connect
}

const CLUSTERS: SkillCluster[] = [
  {
    category: "Languages",
    tag: "CORE FOUNDATION",
    index: "01",
    skills: [
      { id: "cplusplus", name: "C++", category: "Languages", x: 20, y: 35 },
      { id: "python", name: "Python", category: "Languages", x: 48, y: 22 },
      { id: "java", name: "Java", category: "Languages", x: 80, y: 32 },
      { id: "typescript", name: "TypeScript", category: "Languages", x: 34, y: 72, projects: ["MEGHA portfolio"] },
      { id: "javascript", name: "JavaScript", category: "Languages", x: 68, y: 76 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
      [0, 3],
      [2, 4],
    ],
  },
  {
    category: "Frameworks",
    tag: "SYSTEM ARCHITECTURE",
    index: "02",
    skills: [
      { id: "react", name: "React", category: "Frameworks", x: 25, y: 40, projects: ["MEGHA portfolio"] },
      { id: "nextjs", name: "Next.js", category: "Frameworks", x: 50, y: 24, projects: ["MEGHA portfolio"] },
      { id: "reactnative", name: "React Native", category: "Frameworks", x: 75, y: 55 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [0, 2],
    ],
  },
  {
    category: "Tools",
    tag: "DEVELOPER WORKFLOW",
    index: "03",
    skills: [
      { id: "git", name: "Git", category: "Tools", x: 22, y: 36, projects: ["MEGHA portfolio"] },
      { id: "github", name: "GitHub", category: "Tools", x: 48, y: 26 },
      { id: "firebase", name: "Firebase", category: "Tools", x: 78, y: 45 },
      { id: "vscode", name: "VS Code", category: "Tools", x: 52, y: 74 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [0, 3],
      [2, 3],
    ],
  },
];

export default function SkillsConstellation() {
  const [activeSkill, setActiveSkill] = useState<SkillNode | null>(null);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#020306]/68 text-[#f2f4f8] py-28 md:py-36 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden border-t border-white/5"
    >
      {/* Background Central Cosmic Axis Guide */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,18,36,0.25)_0%,transparent_75%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        {/* Section Header */}
        <div className="w-full flex flex-col mb-16 md:mb-24">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/40 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400/90 font-mono">04</span>
              <span className="text-white/20">/</span>
              <span>TECHNICAL CONSTELLATION</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/30 tracking-[0.25em]">
              <span>VERIFIED CAPABILITIES</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2
              style={{ fontWeight: 100 }}
              className="font-display uppercase text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9] tracking-[0.14em] sm:tracking-[0.18em] text-white/95"
            >
              Skills
            </h2>
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-white/40 uppercase font-light">
              Connected Nodes &bull; Grouped by Domain
            </p>
          </div>
        </div>

        {/* Constellation Grid: Three Domain Clusters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {CLUSTERS.map((cluster) => (
            <div
              key={cluster.category}
              className="relative rounded-xs border border-white/10 bg-[#050b18]/40 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between group hover:border-cyan-400/30 transition-colors duration-500"
            >
              {/* Corner Crosshairs */}
              <span className="absolute top-2.5 left-2.5 font-mono text-[9px] text-white/20">+</span>
              <span className="absolute top-2.5 right-2.5 font-mono text-[9px] text-white/20">+</span>
              <span className="absolute bottom-2.5 left-2.5 font-mono text-[9px] text-white/20">+</span>
              <span className="absolute bottom-2.5 right-2.5 font-mono text-[9px] text-white/20">+</span>

              {/* Cluster Header */}
              <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-white/40 pb-3 border-b border-white/5 mb-6">
                <span className="text-cyan-400/80 font-medium">DOMAIN {cluster.index}</span>
                <span className="text-white/30">{cluster.tag}</span>
              </div>

              <h3
                style={{ fontWeight: 150 }}
                className="font-display uppercase text-2xl sm:text-3xl tracking-[0.12em] text-white/90 mb-4"
              >
                {cluster.category}
              </h3>

              {/* Interactive SVG Constellation Canvas */}
              <div className="relative w-full aspect-[4/3] rounded-xs border border-white/5 bg-black/25 overflow-hidden my-4">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Constellation Connecting Lines */}
                  {cluster.edges.map(([fromIdx, toIdx], edgeIdx) => {
                    const fromNode = cluster.skills[fromIdx];
                    const toNode = cluster.skills[toIdx];
                    if (!fromNode || !toNode) return null;

                    const isHighlighted =
                      activeSkill?.id === fromNode.id || activeSkill?.id === toNode.id;

                    return (
                      <line
                        key={`edge-${edgeIdx}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={isHighlighted ? "rgba(34, 211, 238, 0.7)" : "rgba(255, 255, 255, 0.12)"}
                        strokeWidth={isHighlighted ? "1" : "0.7"}
                        strokeDasharray={isHighlighted ? "none" : "2, 2"}
                        className="transition-colors duration-300"
                      />
                    );
                  })}
                </svg>

                {/* Constellation Star Nodes */}
                {cluster.skills.map((node) => {
                  const isActive = activeSkill?.id === node.id;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onMouseEnter={() => setActiveSkill(node)}
                      onMouseLeave={() => setActiveSkill(null)}
                      onFocus={() => setActiveSkill(node)}
                      onBlur={() => setActiveSkill(null)}
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      className="absolute group/node p-2 focus:outline-none cursor-pointer"
                      aria-label={`${node.name} (${node.category})`}
                    >
                      {/* Node Star Point */}
                      <div className="relative flex items-center justify-center">
                        <div
                          className={`rounded-full transition-all duration-300 ${
                            isActive
                              ? "w-3 h-3 bg-cyan-300 shadow-[0_0_12px_#22d3ee] border border-cyan-100"
                              : "w-2 h-2 bg-white/60 border border-white/30 group-hover/node:bg-cyan-300 group-hover/node:scale-125"
                          }`}
                        />
                        {/* Hover/Focus Label Pill */}
                        <span
                          className={`absolute bottom-full mb-1.5 whitespace-nowrap font-mono text-[9px] sm:text-[10px] tracking-[0.2em] px-2 py-0.5 rounded-xs transition-all duration-200 pointer-events-none ${
                            isActive
                              ? "opacity-100 translate-y-0 bg-[#07132a] text-cyan-200 border border-cyan-400/40 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                              : "opacity-75 translate-y-0.5 bg-black/60 text-white/70 border border-white/10"
                          }`}
                        >
                          {node.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Cluster Footer Description */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-white/35 uppercase tracking-[0.22em]">
                <span>{cluster.skills.length} NODES</span>
                <span>SELECT A NODE TO EXPLORE</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Focus Inspection Bar */}
        <div className="mt-8 p-4 rounded-xs border border-white/10 bg-white/[0.015] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span>
              ACTIVE NODE:{" "}
              <span className="text-cyan-300 font-medium">
                {activeSkill ? `${activeSkill.name} (${activeSkill.category})` : "HOVER OR FOCUS ANY NODE"}
              </span>
            </span>
          </div>
          <div className="text-white/30 text-[9px] tracking-[0.2em]">
            {activeSkill?.projects?.length
              ? `RELATED PROJECTS: ${activeSkill.projects.join(", ")}`
              : activeSkill
                ? "RELATED PROJECTS: VERIFIED LINKS PENDING"
                : "PROJECT RELATIONSHIPS APPEAR WHEN VERIFIED"}
          </div>
        </div>
      </div>
    </section>
  );
}
