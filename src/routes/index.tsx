import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GuidedCursor } from "@/components/GuidedCursor";
import { Slide0Welcome } from "@/components/slides/Slide0Welcome";
import { Slide0Team } from "@/components/slides/Slide0Team";
import { Slide1Foundation } from "@/components/slides/Slide1Foundation";
import { Slide2WhatIsABDM } from "@/components/slides/Slide2WhatIsABDM";
import { Slide3NHA } from "@/components/slides/Slide3NHA";
import { Slide4Ecosystem } from "@/components/slides/Slide4Ecosystem";
import { Slide5APIs } from "@/components/slides/Slide5APIs";
import { Slide6ParaPlus } from "@/components/slides/Slide6ParaPlus";
import { Slide7Journey } from "@/components/slides/Slide7Journey";

export const Route = createFileRoute("/")({
  component: Presentation,
});

type SlideDef = {
  id: string;
  title: string;
  render: (step: number) => React.ReactNode;
  /** Cursor hotspots in % of viewport, per step */
  cursor: { x: number; y: number; label?: string }[];
};

const SLIDES: SlideDef[] = [
  {
    id: "welcome",
    title: "Welcome",
    render: (s) => <Slide0Welcome step={s} />,
    cursor: [
      { x: 22, y: 22, label: "Welcome" },
      { x: 30, y: 55, label: "Namaste" },
    ],
  },
  {
    id: "team",
    title: "Team Parakore",
    render: (s) => <Slide0Team step={s} />,
    cursor: [
      { x: 22, y: 25, label: "Team Parakore" },
      { x: 70, y: 35, label: "ParaPlus 360" },
      { x: 70, y: 65, label: "Compliance first" },
    ],
  },
  {
    id: "foundation",
    title: "Foundation",
    render: (s) => <Slide1Foundation step={s} />,
    cursor: [
      { x: 25, y: 35, label: "Foundation Quote" },
      { x: 75, y: 45, label: "Presentation Roadmap" },
      { x: 25, y: 75, label: "Key Takeaway" },
    ],
  },
  {
    id: "what",
    title: "What is ABDM",
    render: (s) => <Slide2WhatIsABDM step={s} />,
    cursor: [
      { x: 25, y: 35, label: "ABDM Overview" },
      { x: 75, y: 40, label: "Core Principles & Stakeholders" },
      { x: 25, y: 75, label: "Key Message" },
    ],
  },
  {
    id: "nha",
    title: "The NHA",
    render: (s) => <Slide3NHA step={s} />,
    cursor: [
      { x: 25, y: 30, label: "NHA Overview" },
      { x: 75, y: 35, label: "Core Responsibilities" },
      { x: 75, y: 72, label: "Ecosystem Flowchart" },
      { x: 25, y: 75, label: "Key Message" },
    ],
  },
  {
    id: "ecosystem",
    title: "Ecosystem",
    render: (s) => <Slide4Ecosystem step={s} />,
    cursor: [
      { x: 75, y: 20, label: "ABHA / Patient ID" },
      { x: 60, y: 35, label: "Provider Registries" },
      { x: 75, y: 40, label: "Consent & Application Rails" },
      { x: 25, y: 75, label: "Key Message" },
    ],
  },
  {
    id: "apis",
    title: "Why APIs",
    render: (s) => <Slide5APIs step={s} />,
    cursor: [
      { x: 25, y: 30, label: "Overview & Question" },
      { x: 25, y: 60, label: "Diverse Workflows" },
      { x: 75, y: 45, label: "UPI & ABDM Analogy" },
      { x: 25, y: 75, label: "Key Message" },
    ],
  },
  {
    id: "paraplus",
    title: "ParaPlus 360",
    render: (s) => <Slide6ParaPlus step={s} />,
    cursor: [
      { x: 18, y: 30, label: "The product" },
      { x: 22, y: 58, label: "Capabilities" },
      { x: 78, y: 55, label: "Consent live" },
      { x: 22, y: 80, label: "Ready to demo" },
    ],
  },
  {
    id: "journey",
    title: "Integration Journey",
    render: (s) => <Slide7Journey step={s} />,
    cursor: [
      { x: 62, y: 25, label: "Milestone 1: ABHA" },
      { x: 85, y: 25, label: "Milestone 2: records exchange" },
      { x: 75, y: 55, label: "Milestones 3, 4 & Flow" },
      { x: 25, y: 75, label: "Key Message" },
    ],
  },
];

function Presentation() {
  const [slide, setSlide] = useState(0);
  const [step, setStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1440, h: 900 });

  const current = SLIDES[slide];
  const totalSteps = current.cursor.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const next = useCallback(() => {
    if (step < totalSteps - 1) setStep((s) => s + 1);
    else if (slide < SLIDES.length - 1) { setSlide((s) => s + 1); setStep(0); }
  }, [step, totalSteps, slide]);

  const prev = useCallback(() => {
    if (step > 0) setStep((s) => s - 1);
    else if (slide > 0) {
      const prevSlide = slide - 1;
      setSlide(prevSlide);
      setStep(SLIDES[prevSlide].cursor.length - 1);
    }
  }, [step, slide]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (/^[1-7]$/.test(e.key)) { setSlide(Number(e.key) - 1); setStep(0); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const cursor = current.cursor[Math.min(step, totalSteps - 1)];
  const cx = useMemo(() => (cursor.x / 100) * 1440, [cursor.x]);
  const cy = useMemo(() => (cursor.y / 100) * 900, [cursor.y]);

  return (
    <div className="fixed inset-0 flex flex-col bg-[var(--ink)] text-foreground">
      {/* Stage */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden flex items-center justify-center bg-[var(--ink)] p-4 md:p-6 lg:p-8">
        {/* Floating Side Navigation Buttons */}
        <button
          onClick={prev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-35 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 p-3 text-white/70 hover:text-white transition opacity-30 hover:opacity-100"
          aria-label="Previous"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-35 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 p-3 text-white/70 hover:text-white transition opacity-30 hover:opacity-100"
          aria-label="Next"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
        <div
          style={{
            width: "1440px",
            height: "900px",
            transform: `scale(${Math.min(size.w / 1440, size.h / 900)})`,
            transformOrigin: "center center",
          }}
          className="relative overflow-hidden bg-[var(--surface)] shadow-2xl rounded-2xl shrink-0"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {current.render(step)}
            </motion.div>
          </AnimatePresence>

          <GuidedCursor x={cx} y={cy} label={cursor.label} />
        </div>

        {/* Step dots */}
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/40 px-3 py-2 backdrop-blur">
          {current.cursor.map((_, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`h-1.5 rounded-full transition-all ${i === step ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"}`}
              aria-label={`Step ${i + 1}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--mint)] to-[var(--coral)]"
            animate={{ width: `${((slide + (step + 1) / totalSteps) / SLIDES.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
    </div>
  );
}
