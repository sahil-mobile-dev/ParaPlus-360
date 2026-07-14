import { motion } from "framer-motion";

export function GuidedCursor({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <motion.div
      className="pointer-events-none absolute z-40"
      initial={false}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 90, damping: 18, mass: 0.6 }}
    >
      <div className="relative">
        <div className="animate-pulse-ring relative h-3 w-3 rounded-full bg-[var(--coral)]" />
        <svg width="28" height="28" viewBox="0 0 24 24" className="absolute -left-1 -top-1 drop-shadow-lg">
          <path d="M4 2 L20 12 L12 13 L10 21 Z" fill="white" stroke="black" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        {label && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass absolute left-8 top-6 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-foreground shadow-elev"
          >
            {label}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
