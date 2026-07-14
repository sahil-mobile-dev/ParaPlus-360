import { motion } from "framer-motion";
import { Hand, Sparkles } from "lucide-react";

export function Slide0Welcome({ step }: { step: number }) {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden grad-hero text-white">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[var(--mint)]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-[var(--coral)]/25 blur-3xl" />

      {/* Grid lines */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="gridWelcome" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0 L0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridWelcome)" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-12 gap-10 px-16 w-full">
        <div className="col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: step >= 0 ? 1 : 0, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur"
          >
            <Hand className="h-3.5 w-3.5 text-[var(--mint)] animate-bounce" /> Welcome & Greetings
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-display text-[84px] font-semibold leading-[0.95] tracking-tight"
          >
            Namaste,<br />
            we are <span className="text-gradient">Team Parakore</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/80"
          >
            Introducing <strong className="font-bold text-white">ParaPlus 360</strong>—a secure integration gateway designed to connect hospital systems
            directly to India's national digital health infrastructure. Today, we'll walk you through the architecture,
            milestones, and live capabilities of the platform.
          </motion.p>
        </div>

        {/* Visual representation */}
        <div className="col-span-5 flex items-center justify-center">
          <div className="relative h-[400px] w-[400px]">
            <svg viewBox="0 0 400 400" className="h-full w-full">
              <defs>
                <linearGradient id="gradientWelcome" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--mint)" />
                  <stop offset="50%" stopColor="var(--gold)" />
                  <stop offset="100%" stopColor="var(--coral)" />
                </linearGradient>
              </defs>
              {/* Outer ring */}
              <circle cx="200" cy="200" r="150" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
              <motion.circle
                cx="200" cy="200" r="150"
                fill="none" stroke="url(#gradientWelcome)" strokeWidth="4" strokeLinecap="round"
                strokeDasharray="942"
                initial={{ strokeDashoffset: 942 }}
                animate={{ strokeDashoffset: step >= 1 ? 400 : 942 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
              {/* Star shape center */}
              <motion.g
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: step >= 0 ? 1 : 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 80, delay: 0.2 }}
                style={{ transformOrigin: "200px 200px" }}
              >
                <path
                  d="M200 130 L220 180 L270 200 L220 220 L200 270 L180 220 L130 200 L180 180 Z"
                  fill="url(#gradientWelcome)"
                  opacity="0.85"
                />
              </motion.g>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: step >= 1 ? 1 : 0 }}
                className="mt-32 glass rounded-full px-4 py-2 flex items-center gap-1.5 text-xs font-semibold text-white/90"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" /> ABDM Milestone Integration Briefing
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
