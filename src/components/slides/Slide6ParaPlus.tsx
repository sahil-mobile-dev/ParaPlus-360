import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const capabilities = [
  "ABHA-linked patient onboarding",
  "Health Records exchange (HIP + HIU)",
  "Consent Manager integration",
  "HPR & HFR sync",
];

export function Slide6ParaPlus({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-gradient-to-br from-[var(--surface)] to-white">
      <div className="pointer-events-none absolute -right-32 top-0 h-full w-[700px] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--coral)_35%,transparent),transparent_70%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-12 px-16">
        <div className="col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[var(--coral)]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--coral)]">
            06 · Introducing
          </div>
          <div className="font-display text-[112px] font-semibold leading-[0.9] tracking-tight text-[var(--ink)]">
            Para<span className="text-[var(--primary)]">Plus</span><span className="text-[var(--coral)]">360</span>
          </div>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-muted-foreground">
            A unified digital health integration bridge connecting existing hospital EMRs
            directly to India's national digital health infrastructure. By pre-integrating the complex ABDM APIs,
            registries, and consent protocols, we enable seamless compliance through a single integration.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3">
            {capabilities.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: step >= Math.floor(i / 2) ? 1 : 0.2, x: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <CheckCircle2 className="h-4 w-4 text-[var(--primary)]" /> {c}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 12 }}
            className="mt-10 flex items-center gap-6"
          >
            <button className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white shadow-elev">
              Explore implemented milestones →
            </button>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Milestones 1 to 4 fully integrated</div>
          </motion.div>
        </div>

        {/* Device mock */}
        <div className="col-span-6 flex items-center justify-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}
            className="relative w-full max-w-md animate-float"
          >
            <div className="rounded-[36px] border border-border bg-card p-3 shadow-elev">
              <div className="rounded-[28px] bg-gradient-to-br from-[var(--primary)] to-[var(--ink)] p-6 text-white">
                <div className="flex items-center justify-between text-xs opacity-80">
                  <span>ParaPlus 360</span><span>9:41</span>
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase tracking-widest opacity-60">Patient</div>
                  <div className="mt-1 font-display text-3xl font-semibold">Aditi R. Menon</div>
                  <div className="mt-1 text-xs opacity-70">ABHA · 91-1234-5678-9012</div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[{ k: "Visits", v: "24" }, { k: "Records", v: "58" }, { k: "Consents", v: "12" }].map((s) => (
                    <div key={s.k} className="rounded-xl bg-white/10 p-3">
                      <div className="text-xs opacity-70">{s.k}</div>
                      <div className="font-display text-2xl font-semibold">{s.v}</div>
                    </div>
                  ))}
                </div>
                <motion.div
                  initial={{ scaleX: 0 }} animate={{ scaleX: step >= 2 ? 1 : 0 }} transition={{ duration: 1, delay: 0.3 }}
                  style={{ transformOrigin: "left" }}
                  className="mt-6 h-1.5 rounded-full bg-[var(--mint)]"
                />
                <div className="mt-2 flex items-center justify-between text-xs opacity-70">
                  <span>Consent fetch → Apollo Chennai</span>
                  <span>2.1s</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 -top-6 rounded-full bg-[var(--coral)] px-4 py-2 text-xs font-bold text-white shadow-elev">
              ABDM READY
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
