import { motion } from "framer-motion";
import { User, Layers, ShieldCheck, FileSpreadsheet, ChevronRight } from "lucide-react";

type MilestoneId = 1 | 2 | 3 | 4;

type MilestoneDef = {
  id: MilestoneId;
  label: string;
  focus: string;
  desc: string;
  icon: React.ComponentType<any>;
  details: string[];
};

const milestones: MilestoneDef[] = [
  {
    id: 1,
    label: "Milestone 1",
    focus: "ABHA Integration",
    desc: "Create and authenticate a patient's digital health identity.",
    icon: User,
    details: ["Patient Registration", "ABHA ID Creation", "Profile Management", "Authentication Protocols"],
  },
  {
    id: 2,
    label: "Milestone 2",
    focus: "Health Record Exchange",
    desc: "Enable discovery, linking, and secure sharing of health records (HIP/HIU).",
    icon: Layers,
    details: ["Record Discovery", "Care Context Linking", "Secure Data Transfer", "Milestone 2 Certification"],
  },
  {
    id: 3,
    label: "Milestone 3",
    focus: "Consent Management",
    desc: "Ensure health information is shared only with patient's explicit consent.",
    icon: ShieldCheck,
    details: ["Consent Request Init", "Consent Approval Logs", "Notifications", "Data Decryption"],
  },
  {
    id: 4,
    label: "Milestone 4",
    focus: "HPR & HFR Registry",
    desc: "Register and manage healthcare professionals and facilities inside national ledgers.",
    icon: FileSpreadsheet,
    details: ["HPR Profile Search", "HFR Facility Sync", "Document Uploads", "HPR-HFR Linking"],
  },
];

export function Slide7Journey({ step }: { step: number }) {
  const isMilestoneActive = (id: MilestoneId) => {
    if (step >= 3) return true;
    if (id === 1) return step >= 0;
    if (id === 2) return step >= 1;
    if (id === 3 || id === 4) return step >= 2;
    return false;
  };

  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,color-mix(in_oklab,var(--mint)_20%,transparent),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-10 px-16">
        {/* Left Column: Overview, Key Message */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] align-self-start">
            08 · The Implementation
          </div>
          <h2 className="font-display text-[48px] font-semibold leading-[1.05] text-[var(--ink)] tracking-tight">
            Our ABDM<br />
            <span className="text-[var(--primary)]">Integration Journey</span>
          </h2>
          <p className="mt-2 text-sm font-semibold text-[var(--coral)] uppercase tracking-[0.05em] leading-normal">
            Implementing India's Digital Healthcare Standards Through ParaPlus 360
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
            ParaPlus 360 aligns with the ABDM vision by integrating key services across all implementation milestones, creating a connected, secure, and interoperable experience.
          </p>

          {/* Key Message Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 15 }}
            transition={{ duration: 0.5 }}
            className="mt-6 rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary)]/[0.03] p-5 shadow-sm"
          >
            <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--primary)] font-bold">Key Message</div>
            <p className="mt-2 text-[13px] leading-relaxed text-foreground font-semibold italic">
              "Each ABDM milestone builds upon the previous one, creating a complete digital healthcare ecosystem. ParaPlus 360 integrates these milestones to deliver an end-to-end healthcare platform aligned with national digital health standards."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Milestones Grid & Flow */}
        <div className="col-span-7 flex flex-col justify-center space-y-5">
          <div className="grid grid-cols-2 gap-4">
            {milestones.map((m) => {
              const active = isMilestoneActive(m.id);
              const IconComponent = m.icon;
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-border bg-card p-4 shadow-sm flex flex-col transition-all duration-300"
                  style={{ opacity: active ? 1 : 0.2, transform: active ? "scale(1)" : "scale(0.97)" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] font-bold text-xs">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{m.label}</div>
                      <div className="font-semibold text-sm text-[var(--ink)]">{m.focus}</div>
                    </div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-muted-foreground flex-1 mb-2">{m.desc}</p>
                  <div className="flex flex-wrap gap-1">
                    {m.details.map((detail) => (
                      <span key={detail} className="text-[9px] font-semibold bg-secondary text-secondary-foreground px-2 py-0.5 rounded">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Implementation Flow (Step 2) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 2 ? 1 : 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-bold mb-2">Implementation Flow</h3>
            <div className="rounded-xl border border-border bg-card p-3 shadow-sm flex items-center justify-between text-center">
              {[
                "ABHA ID",
                "Discovery",
                "Consent Approval",
                "Data Exchange",
                "HPR/HFR Registry"
              ].map((flowNode, i) => (
                <div key={flowNode} className="flex items-center gap-2 flex-1 justify-center">
                  <div className="text-[10px] font-bold text-foreground px-2 py-1 rounded bg-[var(--primary)]/5 border border-[var(--primary)]/15 leading-tight">
                    {flowNode}
                  </div>
                  {i < 4 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/30 shrink-0" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
