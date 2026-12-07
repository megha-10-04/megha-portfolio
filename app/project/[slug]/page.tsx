import Link from "next/link";
import { notFound } from "next/navigation";
import RouteTransition from "@/components/RouteTransition";

interface ProjectData {
  title: string;
  number: string;
  category: string;
  tag: string;
  description: string;
}

const PROJECTS: Record<string, ProjectData> = {
  "ai-student-coach": {
    number: "01 / 06",
    title: "AI STUDENT COACH",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of AI Student Coach.]",
  },
  drishti: {
    number: "02 / 06",
    title: "DRISHTI",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of Drishti.]",
  },
  "ai-photobooth": {
    number: "03 / 06",
    title: "AI PHOTOBOOTH",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of AI Photobooth.]",
  },
  "whatsapp-automation": {
    number: "04 / 06",
    title: "WHATSAPP AUTOMATION",
    category: "[CONTENT PLACEHOLDER]",
    tag: "[CONTENT PLACEHOLDER]",
    description:
      "[CONTENT PLACEHOLDER: One short factual description of WhatsApp Automation.]",
  },
};

export function generateStaticParams() {
  return [
    { slug: "ai-student-coach" },
    { slug: "drishti" },
    { slug: "ai-photobooth" },
    { slug: "whatsapp-automation" },
  ];
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS[slug];

  if (!project) {
    notFound();
  }

  const sections = [
    { title: "WHAT IT IS", content: "[CONTENT PLACEHOLDER: A verified overview of this project.]" },
    { title: "THE IDEA", content: "[CONTENT PLACEHOLDER: The origin and purpose of the project.]" },
    { title: "THE PROBLEM", content: "[CONTENT PLACEHOLDER: The problem this project addresses.]" },
    { title: "HOW IT WORKS", content: "[CONTENT PLACEHOLDER: Verified explanation of the implementation.]" },
    { title: "BUILT WITH", content: "[CONTENT PLACEHOLDER: Confirmed technologies and dependencies.]" },
    { title: "FEATURES", content: "[CONTENT PLACEHOLDER: Features confirmed in the project.]" },
    { title: "VISUALS", content: "[CONTENT PLACEHOLDER: Project screenshots or diagrams, when supplied.]" },
    { title: "WHAT I LEARNED", content: "[CONTENT PLACEHOLDER: Verified challenges and lessons.]" },
  ];

  return (
    <RouteTransition>
    <main className="relative z-10 min-h-screen w-full bg-transparent text-[#f2f4f8] px-6 sm:px-12 md:px-20 py-16 overflow-x-hidden">
      {/* Background Central Cosmic Spine */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px] bg-gradient-to-b from-cyan-400/40 via-cyan-400/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,16,36,0.28)_0%,rgba(2,3,6,0.72)_80%)]" />
      </div>

      {/* Header: Understated Return Link */}
      <header className="relative z-10 max-w-5xl mx-auto w-full flex items-center justify-between border-b border-white/10 pb-6 mb-16">
        <Link
          href="/#project-universe"
          className="group flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-white/50 hover:text-cyan-300 transition-colors"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1">&larr;</span>
          <span>RETURN TO PROJECT UNIVERSE</span>
        </Link>

        <div className="font-mono text-[10px] tracking-[0.25em] text-cyan-400/80 uppercase">
          {project.number}
        </div>
      </header>

      {/* Project Hero Header */}
      <article className="relative z-10 max-w-4xl mx-auto flex flex-col items-start mb-20">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
            {project.category}
          </span>
        </div>

        <h1
          style={{ fontWeight: 100 }}
          className="font-display uppercase text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.92] tracking-[0.1em] text-white/95 mb-6"
        >
          {project.title}
        </h1>

        <p className="text-sm sm:text-base text-white/55 font-light tracking-wide max-w-2xl leading-relaxed mb-8">
          {project.description}
        </p>

        {/* Understated Links */}
        <div className="flex items-center gap-6 pt-4 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.25em]">
          <span className="text-white/40 hover:text-cyan-300 transition-colors cursor-pointer">
            [LIVE SITE PLACEHOLDER] &rarr;
          </span>
          <span className="text-white/40 hover:text-cyan-300 transition-colors cursor-pointer">
            [GITHUB REPO PLACEHOLDER] &rarr;
          </span>
        </div>
      </article>

      {/* Structured Sections Required by Master Prompt */}
      <section aria-label="Project case study" className="relative z-10 max-w-4xl mx-auto mb-24 divide-y divide-white/10 border-y border-white/10">
        {sections.map((sec, idx) => (
          <article key={sec.title} className="py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8">
            <div className="sm:col-span-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-cyan-300/65">0{idx + 1}</span>
              <h2 className="font-display text-xl sm:text-2xl uppercase tracking-[0.12em] text-white/90">{sec.title}</h2>
            </div>
            <p className="sm:col-span-8 text-sm sm:text-base text-white/65 font-light leading-relaxed">
              {sec.content}
            </p>
          </article>
        ))}
      </section>

      <section aria-label="Project links" className="relative z-10 max-w-4xl mx-auto mb-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="border-t border-white/15 pt-4">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">GITHUB</h2>
          <p className="mt-2 text-sm text-white/55">[PROJECT REPOSITORY PLACEHOLDER]</p>
        </div>
        <div className="border-t border-white/15 pt-4">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">LIVE DEMO</h2>
          <p className="mt-2 text-sm text-white/55">[LIVE DEMO PLACEHOLDER]</p>
        </div>
      </section>

      {/* Bottom Understated Return Button */}
      <footer className="relative z-10 max-w-4xl mx-auto w-full pt-8 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-white/35 uppercase tracking-[0.25em]">
        <Link
          href="/#project-universe"
          className="hover:text-cyan-300 transition-colors"
        >
          &larr; RETURN TO PROJECT UNIVERSE
        </Link>
        <span>MEGHA &bull; 2026</span>
      </footer>
    </main>
    </RouteTransition>
  );
}
