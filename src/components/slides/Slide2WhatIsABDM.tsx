import { motion } from "framer-motion";
import { ShieldCheck, Layers, Link, User, Users, Landmark, Cpu } from "lucide-react";

export function Slide2WhatIsABDM({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,color-mix(in_oklab,var(--mint)_25%,transparent),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-12 px-16">
        {/* Left Column: Title, Subtitle, Overview, Key Message */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] align-self-start">
            03 · The Mission
          </div>
          <h2 className="font-display text-[64px] font-semibold leading-[1.02] text-[var(--ink)]">
            What is <span className="text-[var(--primary)]">ABDM</span>?
          </h2>
          <p className="mt-1 text-lg font-medium text-[var(--coral)] uppercase tracking-[0.05em]">
            Ayushman Bharat Digital Mission
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            A flagship initiative of the <strong className="font-bold text-[var(--ink)]">Government of India</strong>, implemented by the <strong className="font-bold text-[var(--ink)]">National Health Authority (NHA)</strong>, to build a <strong className="font-bold text-[var(--ink)]">unified, secure, and interoperable digital healthcare ecosystem</strong> across the country.
          </p>

          {/* Key Message Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 15 }}
            transition={{ duration: 0.5 }}
            className="mt-6 rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/[0.03] p-5 shadow-sm"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)] font-bold">Key Message</div>
            <p className="mt-2 text-[14px] leading-relaxed text-foreground font-semibold italic">
              "ABDM is not a healthcare application—it is the national digital health infrastructure that enables secure, standardized, and interoperable healthcare services across India."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Core Qualities & Connected Ecosystem */}
        <div className="col-span-7 flex flex-col justify-center space-y-6">
          {/* Core Qualities (Unified, Secure, Interoperable) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 0 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-bold mb-3">Core Qualities</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Layers, label: "Unified", text: "Standardized framework connecting patients, professionals, facilities, and apps." },
                { icon: ShieldCheck, label: "Secure", text: "Health data is encrypted and shared only with the patient's explicit consent." },
                { icon: Link, label: "Interoperable", text: "Different hospitals and systems exchange records using common APIs." },
              ].map((q) => (
                <div key={q.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm flex flex-col">
                  <q.icon className="h-5 w-5 text-[var(--primary)] mb-2" />
                  <div className="font-semibold text-sm text-[var(--ink)]">{q.label}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{q.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Connected Participants */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-bold mb-3">Connected Participants</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: User, role: "Patients", desc: "Using Ayushman Bharat Health Account (ABHA ID)" },
                { icon: Users, role: "Healthcare Professionals", desc: "Registered via Healthcare Professionals Registry (HPR)" },
                { icon: Landmark, role: "Healthcare Facilities", desc: "Mapped in Health Facility Registry (HFR)" },
                { icon: Cpu, role: "Digital Health Apps", desc: "Interoperating via secure ABDM APIs (like ParaPlus 360)" },
              ].map((p, index) => (
                <div key={p.role} className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--mint)]/10 text-[var(--primary)]">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-[var(--ink)]">{p.role}</div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
