import { motion } from "framer-motion";
import { User, Users, Building, Cpu, ShieldCheck, Layers } from "lucide-react";

type NodeId = "patient" | "hpr" | "hfr" | "consent" | "apps" | "gateway";

type NodeDef = {
  id: NodeId;
  label: string;
  x: number;
  y: number;
  color: string;
  icon: React.ComponentType<any>;
  desc: string;
};

const nodes: NodeDef[] = [
  { id: "patient", label: "Patient (ABHA)", x: 500, y: 90, color: "var(--mint)", icon: User, desc: "Unique digital health identity for citizens" },
  { id: "hpr", label: "Professionals (HPR)", x: 180, y: 260, color: "var(--coral)", icon: Users, desc: "Verified registry of doctors/nurses" },
  { id: "hfr", label: "Facilities (HFR)", x: 300, y: 470, color: "var(--gold)", icon: Building, desc: "Standardized registry of locations" },
  { id: "consent", label: "Consent Exchange", x: 700, y: 470, color: "var(--mint)", icon: ShieldCheck, desc: "Consent-based secure data sharing" },
  { id: "apps", label: "Integrated Apps", x: 820, y: 260, color: "var(--primary)", icon: Cpu, desc: "Software utilizing ABDM APIs" },
  { id: "gateway", label: "ABDM Gateway", x: 500, y: 290, color: "var(--ink)", icon: Layers, desc: "Central switchboard" },
];

const edges: [NodeId, NodeId][] = [
  ["patient", "gateway"],
  ["hpr", "gateway"],
  ["hfr", "gateway"],
  ["consent", "gateway"],
  ["apps", "gateway"],
];

function nodeById(id: NodeId) {
  return nodes.find((n) => n.id === id)!;
}

export function Slide4Ecosystem({ step }: { step: number }) {
  // Helper to determine if a node is highlighted/active in the current step
  const isNodeActive = (id: NodeId) => {
    if (step >= 3) return true; // Everything active on step 3
    if (id === "gateway") return true;
    if (id === "patient") return step >= 0;
    if (id === "hpr" || id === "hfr") return step >= 1;
    if (id === "consent" || id === "apps") return step >= 2;
    return false;
  };

  return (
    <div className="relative flex h-full w-full items-center overflow-hidden bg-[var(--surface)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklab,var(--mint)_15%,transparent),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-10 px-16">
        {/* Left Column: Overview, Key Message */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] align-self-start">
            05 · Ecosystem
          </div>
          <h2 className="font-display text-[48px] font-semibold leading-[1.05] text-[var(--ink)] tracking-tight">
            Understanding the<br />
            <span className="text-[var(--primary)]">ABDM Ecosystem</span>
          </h2>
          <p className="mt-2 text-sm font-semibold text-[var(--coral)] uppercase tracking-[0.05em] leading-normal">
            Connecting Every Stakeholder Through a Unified Digital Health Infrastructure
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
            ABDM establishes a common digital ecosystem. Instead of patients, doctors, hospitals, and applications operating independently, ABDM provides a standardized framework that connects them all securely.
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
              "ABDM creates a shared digital foundation where patients, healthcare professionals, healthcare facilities, and healthcare applications can collaborate securely through common standards and APIs."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Dynamic SVG Network Graph */}
        <div className="col-span-7 flex flex-col justify-center">
          <div className="relative aspect-[10/6] w-full rounded-3xl border border-border bg-card shadow-elev p-2">
            <svg viewBox="0 0 1000 560" className="h-full w-full">
              {/* Edges */}
              {edges.map(([a, b]) => {
                const na = nodeById(a);
                const nb = nodeById(b);
                const active = isNodeActive(a);
                return (
                  <motion.line
                    key={`${a}-${b}`}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke={active ? "var(--primary)" : "var(--border)"}
                    strokeWidth={active ? "2.5" : "1.5"}
                    strokeOpacity={active ? "0.8" : "0.25"}
                    strokeDasharray={active ? "6 8" : "4 6"}
                    animate={{ strokeDashoffset: active ? [0, -28] : 0 }}
                    transition={{ ease: "linear", duration: 1.5, repeat: Infinity }}
                    style={{ strokeDashoffset: 0 }}
                  />
                );
              })}

              {/* Gateway hub */}
              <circle cx={500} cy={290} r={65} fill="var(--ink)" />
              <circle cx={500} cy={290} r={65} fill="none" stroke="var(--mint)" strokeWidth="2.5" opacity="0.6" />
              <text x={500} y={285} textAnchor="middle" fill="white" fontSize="16" fontWeight="700">ABDM</text>
              <text x={500} y={305} textAnchor="middle" fill="var(--mint)" fontSize="11" letterSpacing="2.5">GATEWAY</text>

              {/* Stakeholder Nodes */}
              {nodes.filter((n) => n.id !== "gateway").map((n) => {
                const active = isNodeActive(n.id);
                const IconComponent = n.icon;
                return (
                  <g key={n.id} className="transition-opacity duration-300" style={{ opacity: active ? 1 : 0.2 }}>
                    {/* Ring Accent */}
                    <circle cx={n.x} cy={n.y} r={46} fill={n.color} opacity="0.1" />
                    <circle cx={n.x} cy={n.y} r={34} fill="white" stroke={n.color} strokeWidth={active ? "3" : "1.5"} className="shadow-sm" />
                    
                    {/* Embedded Icon */}
                    <foreignObject x={n.x - 16} y={n.y - 16} width="32" height="32">
                      <div className="flex h-full w-full items-center justify-center" style={{ color: n.color }}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                    </foreignObject>

                    {/* Text Label */}
                    <text x={n.x} y={n.y + 60} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
