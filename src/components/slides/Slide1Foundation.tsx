import { motion } from "framer-motion";
import { Sparkles, Quote, Milestone, ArrowRight } from "lucide-react";

const roadmapItems = [
  "What is ABDM?",
  "The Role of the NHA",
  "Understanding the Ecosystem",
  "Why APIs Matter",
  "Introducing ParaPlus 360",
  "ABDM Milestones & Live Demo",
];

export function Slide1Foundation({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden grad-hero text-white">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[var(--mint)]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-[var(--coral)]/25 blur-3xl" />

      {/* Grid lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="gridFoundation" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0 L0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridFoundation)" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-12 gap-10 px-16 w-full">
        {/* Left Column: Title, Subtitle, Quote, Takeaway */}
        <div className="col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur align-self-start"
          >
            <Milestone className="h-3.5 w-3.5 text-[var(--mint)]" /> The Foundation
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[52px] font-semibold leading-[1.15] tracking-tight"
          >
            Building on a<br />
            <span className="text-gradient">Strong Foundation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base font-semibold text-[var(--mint)] uppercase tracking-[0.1em]"
          >
            The Journey Behind ParaPlus 360 (ParaCare++)
          </motion.p>

          {/* Featured Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: step >= 0 ? 1 : 0, y: step >= 0 ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur shadow-elev"
          >
            <Quote className="absolute top-5 left-5 h-6 w-6 text-white/10 pointer-events-none" />
            <p className="relative z-10 text-[17px] leading-relaxed text-white/90 italic font-medium pl-6">
              "Every successful product begins with a strong foundation. Before demonstrating ParaPlus 360 (ParaCare++), let's first understand the foundation it's built upon—the Ayushman Bharat Digital Mission (ABDM)."
            </p>
          </motion.div>

          {/* Key Takeaway Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 15 }}
            transition={{ duration: 0.5 }}
            className="mt-8 rounded-xl border border-[var(--mint)]/20 bg-gradient-to-r from-[var(--mint)]/5 to-[var(--coral)]/5 p-4 backdrop-blur"
          >
            <div className="text-[11px] uppercase tracking-[0.25em] text-[var(--mint)] font-semibold">Key Takeaway</div>
            <p className="mt-1 text-[14px] leading-relaxed text-white/80 font-medium">
              "A strong foundation leads to a strong solution. Understanding ABDM is the first step toward understanding ParaPlus 360."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Interactive Presentation Roadmap */}
        <div className="col-span-5 flex flex-col justify-center pl-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/10 bg-black/30 p-6 backdrop-blur"
          >
            <h3 className="font-display text-lg font-semibold uppercase tracking-[0.15em] text-white/90 mb-5 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--gold)]" /> Briefing Roadmap
            </h3>

            <div className="relative space-y-4 pl-6">
              {/* Connecting Line */}
              <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-white/15" />
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: step >= 1 ? "100%" : 0 }}
                className="absolute left-[9px] top-2 w-0.5 bg-gradient-to-b from-[var(--mint)] to-[var(--coral)]"
                transition={{ duration: 0.8 }}
              />

              {roadmapItems.map((item, index) => {
                const isActive = step >= 1;
                return (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: isActive ? 1 : 0.3, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="relative flex items-center gap-4"
                  >
                    {/* Node Dot */}
                    <div className={`absolute -left-[23px] h-4 w-4 rounded-full border-2 ${isActive ? "border-[var(--mint)] bg-[var(--ink)]" : "border-white/30 bg-[var(--ink)]"} flex items-center justify-center`}>
                      {isActive && <div className="h-1.5 w-1.5 rounded-full bg-[var(--mint)]" />}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-white/40">0{index + 1}</span>
                      <span className={`text-[14px] font-semibold tracking-wide ${isActive ? "text-white" : "text-white/40"}`}>{item}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
