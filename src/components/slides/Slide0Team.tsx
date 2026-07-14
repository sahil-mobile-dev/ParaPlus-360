import { motion } from "framer-motion";
import { Users, Cpu, ShieldAlert, CheckCircle } from "lucide-react";

export function Slide0Team({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,color-mix(in_oklab,var(--mint)_25%,transparent),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-12 px-16">
        <div className="col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            About Team Parakore
          </div>
          <h2 className="font-display text-[64px] font-semibold leading-[1.02] text-[var(--ink)]">
            Connecting India's <span className="text-[var(--primary)]">digital health framework</span>.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            <b>Team Parakore</b> is a dedicated collective of engineers and architects.
            We specialize in building secure, compliant, and production-ready digital bridge infrastructures.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: step >= 2 ? 1 : 0.15, y: step >= 2 ? 0 : 12 }}
            className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-elev"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[var(--mint)]/20 flex items-center justify-center text-[var(--primary)] shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold">Connect with us</div>
                <div className="text-xs text-muted-foreground">connect@parakore.in</div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="col-span-7 flex flex-col justify-center space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: step >= 0 ? 1 : 0.15, x: step >= 0 ? 0 : 24 }}
            className="flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-elev"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-2xl font-semibold">ParaPlus 360</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Our flagship integration suite designed to connect hospital EMRs/HIS
                directly to the ABDM Gateway. We handle registries (HFR/HPR), ABHA ID creation,
                and secure consent managers.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: step >= 1 ? 1 : 0.15, x: step >= 1 ? 0 : 24 }}
            className="flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-elev"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--coral)]/10 text-[var(--coral)]">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-2xl font-semibold">ABDM Interoperability</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Built to align with the NHA's official data schemas and consent-based
                frameworks. We simplify compliance and digital record sharing without
                disrupting daily hospital workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
