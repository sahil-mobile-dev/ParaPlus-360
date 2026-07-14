import { motion } from "framer-motion";
import { Landmark, Cpu, ShieldCheck, FileSpreadsheet, Server, Award, ChevronRight } from "lucide-react";

export function Slide3NHA({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--ink)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklab,var(--primary)_35%,transparent),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,color-mix(in_oklab,var(--coral)_25%,transparent),transparent_55%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-12 px-16">
        {/* Left Column: Title, Subtitle, Overview, Key Message */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 align-self-start">
            04 · The Steward
          </div>
          <h2 className="font-display text-[52px] font-semibold leading-[1.05] tracking-tight">
            Who Powers the<br />
            <span className="text-[var(--mint)]">ABDM Ecosystem?</span>
          </h2>
          <p className="mt-2 text-base font-semibold text-[var(--coral)] uppercase tracking-[0.1em]">
            National Health Authority (NHA)
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-white/70">
            NHA is the apex government body implementing, governing, and evolving the digital health ecosystem. Rather than writing apps, NHA builds the core rails: standards, secure APIs, and governance protocols.
          </p>

          {/* Key Message Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 15 }}
            transition={{ duration: 0.5 }}
            className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur shadow-elev"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--mint)] font-bold">Key Message</div>
            <p className="mt-2 text-[14px] leading-relaxed text-white/80 font-semibold italic">
              "NHA does not build healthcare applications. It builds the digital infrastructure that empowers healthcare providers and technology partners to develop innovative, interoperable, and secure healthcare solutions."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Responsibilities Grid & Flowchart */}
        <div className="col-span-7 flex flex-col justify-center space-y-6">
          {/* Responsibilities Grid (Step 1) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 font-bold mb-3">Core Responsibilities</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Server, title: "National Infrastructure", body: "Develop and maintain core digital infrastructure powering ABDM." },
                { icon: Cpu, title: "Standards & APIs", body: "Publish open technical specifications and standardized APIs." },
                { icon: ShieldCheck, title: "Security & Privacy", body: "Enforce consent-first frameworks and security protocols." },
                { icon: FileSpreadsheet, title: "National Registries", body: "Manage the core registries (ABHA, HPR, and HFR)." },
              ].map((r) => (
                <div key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <r.icon className="h-5 w-5 text-[var(--mint)] shrink-0" />
                    <div className="font-semibold text-sm text-white/90">{r.title}</div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-white/60">{r.body}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Ecosystem Flowchart (Step 2) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 2 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 font-bold mb-3">How NHA Powers the Ecosystem</h3>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur flex items-center justify-between gap-2">
              {[
                { icon: Landmark, label: "Gov of India" },
                { icon: Award, label: "NHA Steward" },
                { icon: Server, label: "ABDM Rails" },
                { icon: Cpu, label: "Integrated Apps" },
              ].map((node, i) => (
                <div key={node.label} className="flex items-center gap-2 flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[var(--mint)] mb-1.5 shadow-sm">
                      <node.icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold text-white/80 text-center leading-tight">{node.label}</span>
                  </div>
                  {i < 3 && (
                    <ChevronRight className="h-4 w-4 text-white/30 shrink-0 self-center mt-[-12px]" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
