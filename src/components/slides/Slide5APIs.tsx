import { motion } from "framer-motion";
import { Plug, Layers, User, Users, Building, ShieldAlert, Cpu, Landmark, ChevronDown } from "lucide-react";

export function Slide5APIs({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--ink)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,color-mix(in_oklab,var(--primary)_30%,transparent)_100%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-10 px-16">
        {/* Left Column: Title, Subtitle, Overview, Key Message */}
        <div className="col-span-6 flex flex-col justify-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 align-self-start">
            06 · The Strategy
          </div>
          <h2 className="font-display text-[48px] font-semibold leading-[1.05] tracking-tight">
            Why APIs Instead of<br />
            <span className="text-gradient">a Single Application?</span>
          </h2>
          <p className="mt-2 text-sm font-semibold text-[var(--mint)] uppercase tracking-[0.05em]">
            Empowering Innovation Through a Common Digital Infrastructure
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-white/70">
            NHA's responsibility is to build the national digital healthcare infrastructure—not to build healthcare software for every organization.
          </p>

          {/* Diverse Workflows Grid (Step 1) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
            className="mt-5"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-bold mb-3">Diverse Healthcare Needs</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Users, label: "Doctors", desc: "Consultations & clinicals" },
                { icon: Building, label: "Hospitals", desc: "OPD, IPD & billing HIS" },
                { icon: Layers, label: "Labs", desc: "Sample tests & reports" },
                { icon: Plug, label: "Pharmacies", desc: "Inventory & dispensing" },
                { icon: ShieldAlert, label: "Insurers", desc: "Claims & policy systems" },
                { icon: User, label: "Patients", desc: "Secure records access" },
              ].map((w) => (
                <div key={w.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5 backdrop-blur flex flex-col justify-between">
                  <w.icon className="h-4 w-4 text-[var(--mint)] mb-1" />
                  <div>
                    <div className="font-bold text-xs text-white/95">{w.label}</div>
                    <div className="text-[10px] text-white/60 leading-tight mt-0.5">{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Key Message Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 15 }}
            transition={{ duration: 0.5 }}
            className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur shadow-elev"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--mint)] font-bold">Key Message</div>
            <p className="mt-2 text-[14px] leading-relaxed text-white/80 font-semibold italic">
              "ABDM provides the infrastructure. Healthcare organizations build the solutions. Together, they create a connected digital healthcare ecosystem."
            </p>
          </motion.div>
        </div>

        {/* Right Column: UPI vs ABDM Analogy Diagram */}
        <div className="col-span-6 flex flex-col justify-center pl-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 2 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-6"
          >
            {/* UPI Analogy Box */}
            <div className="rounded-3xl border border-white/10 bg-black/40 p-5 flex flex-col items-center">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold mb-4">The UPI Analogy (Payments)</div>
              
              {/* NPCI Hub */}
              <div className="w-full rounded-xl border border-white/10 bg-white/[0.02] p-2.5 flex flex-col items-center shadow-sm">
                <Landmark className="h-4 w-4 text-[var(--coral)] mb-1" />
                <span className="font-bold text-xs">NPCI</span>
                <span className="text-[9px] text-white/50">Steward</span>
              </div>
              <ChevronDown className="h-4 w-4 text-white/20 my-2" />

              {/* UPI Rails */}
              <div className="w-full rounded-xl border border-[var(--coral)]/30 bg-[var(--coral)]/[0.04] p-2.5 flex flex-col items-center shadow-sm">
                <Layers className="h-4 w-4 text-[var(--coral)] mb-1" />
                <span className="font-bold text-xs text-[var(--coral)]">UPI Rails</span>
                <span className="text-[9px] text-[var(--coral)]/80">Infrastructure</span>
              </div>
              <ChevronDown className="h-4 w-4 text-white/20 my-2" />

              {/* UPI Apps Grid */}
              <div className="w-full grid grid-cols-2 gap-2">
                {["Google Pay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                  <div key={app} className="rounded-lg border border-white/10 bg-white/[0.02] p-1.5 flex flex-col items-center shadow-sm">
                    <span className="text-[10px] font-semibold text-white/80">{app}</span>
                    <span className="text-[8px] text-white/40">Different App</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ABDM Ecosystem Box */}
            <div className="rounded-3xl border border-white/10 bg-black/40 p-5 flex flex-col items-center">
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold mb-4">The ABDM System (Health)</div>
              
              {/* NHA Hub */}
              <div className="w-full rounded-xl border border-white/10 bg-white/[0.02] p-2.5 flex flex-col items-center shadow-sm">
                <Landmark className="h-4 w-4 text-[var(--mint)] mb-1" />
                <span className="font-bold text-xs">NHA</span>
                <span className="text-[9px] text-white/50">Steward</span>
              </div>
              <ChevronDown className="h-4 w-4 text-white/20 my-2" />

              {/* ABDM Rails */}
              <div className="w-full rounded-xl border border-[var(--mint)]/30 bg-[var(--mint)]/[0.04] p-2.5 flex flex-col items-center shadow-sm">
                <Layers className="h-4 w-4 text-[var(--mint)] mb-1" />
                <span className="font-bold text-xs text-[var(--mint)]">ABDM Rails</span>
                <span className="text-[9px] text-[var(--mint)]/80">Infrastructure</span>
              </div>
              <ChevronDown className="h-4 w-4 text-white/20 my-2" />

              {/* ABDM Apps Grid */}
              <div className="w-full grid grid-cols-2 gap-2">
                {[
                  { name: "ParaPlus 360", highlight: true },
                  { name: "Hospital HIS" },
                  { name: "Clinic App" },
                  { name: "Lab Software" }
                ].map((app) => (
                  <div key={app.name} className={`rounded-lg border p-1.5 flex flex-col items-center shadow-sm ${app.highlight ? "border-[var(--mint)] bg-[var(--mint)]/10" : "border-white/10 bg-white/[0.02]"}`}>
                    <span className={`text-[10px] font-semibold ${app.highlight ? "text-[var(--mint)]" : "text-white/80"}`}>{app.name}</span>
                    <span className="text-[8px] text-white/40">Different App</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
