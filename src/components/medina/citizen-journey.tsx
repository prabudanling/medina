"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Clock,
  MapPin,
  FileText,
  X,
  Check,
} from "lucide-react";
import { CITIZEN_JOURNEY } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────
   CountUpText — parses a leading integer from a string and
   counts up to it when scrolled into view, preserving suffix.
   e.g. "24 menit" → 0..24 + " menit"
        "0 (semua digital)" → "0" + " (semua digital)" (instant)
   ───────────────────────────────────────────────────────────── */
function CountUpText({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  // Zero-target values are final immediately (no animation needed).
  const [display, setDisplay] = useState(0);
  const [done, setDone] = useState(target === 0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    // Only run the rAF count-up for non-zero targets once in view.
    if (!inView || target === 0) return;
    let start: number | null = null;
    let raf: number;
    const duration = 1200;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(target);
        setDone(true);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span
      ref={ref}
      className={cn(done && target > 0 && "animate-number-pop", className)}
    >
      {display}
      {suffix}
    </span>
  );
}

interface JourneyStep {
  step: string;
  time: string;
  location: string;
  papers: string;
  desc: string;
}

/* ─────────────────────────────────────────────────────────────
   StepTimeline — numbered vertical timeline with staggered
   reveal and per-segment draw-down connector lines.
   ───────────────────────────────────────────────────────────── */
function StepTimeline({
  steps,
  variant,
}: {
  steps: JourneyStep[];
  variant: "before" | "after";
}) {
  const isBefore = variant === "before";
  return (
    <ol className="relative space-y-5">
      {steps.map((s, i) => (
        <motion.li
          key={s.step}
          initial={{ opacity: 0, x: isBefore ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: "easeOut" }}
          className="relative flex items-start gap-4"
        >
          {/* connector line to next step (draw-down, staggered) */}
          {i < steps.length - 1 && (
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className={cn(
                "absolute left-[18px] top-[18px] -bottom-5 w-0.5 -translate-x-1/2",
                isBefore
                  ? "bg-gradient-to-b from-red-300 to-red-200"
                  : "bg-gradient-to-b from-emerald-300 to-emerald-200"
              )}
            />
          )}

          {/* numbered circle */}
          <div
            className={cn(
              "relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-bold shadow-sm",
              isBefore
                ? "border-red-300 bg-red-50 text-red-700"
                : "border-emerald-300 bg-emerald-50 text-emerald-700"
            )}
          >
            {isBefore ? i + 1 : <Check className="h-4 w-4" strokeWidth={3} />}
          </div>

          {/* step content */}
          <div className="min-w-0 flex-1 pt-0.5">
            <h4 className="font-display text-sm font-bold leading-tight text-navy">
              {s.step}
            </h4>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium">
              <span
                className={cn(
                  "inline-flex items-center gap-1",
                  isBefore ? "text-red-700" : "text-emerald-700"
                )}
              >
                <Clock className="h-3 w-3" /> {s.time}
              </span>
              <span className="inline-flex items-center gap-1 text-text-muted">
                <MapPin className="h-3 w-3" /> {s.location}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1",
                  isBefore ? "text-red-700" : "text-emerald-700"
                )}
              >
                {isBefore ? (
                  <FileText className="h-3 w-3" />
                ) : (
                  <X className="h-3 w-3" />
                )}{" "}
                {s.papers}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
              {s.desc}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ─────────────────────────────────────────────────────────────
   CitizenJourney — Before/After comparison inspired by
   Estonia's once-only principle (data asked once, reused).
   ───────────────────────────────────────────────────────────── */
export function CitizenJourney() {
  const before = CITIZEN_JOURNEY.before;
  const after = CITIZEN_JOURNEY.after;

  const stats = [
    { label: "Total Waktu", before: before.totalTime, after: after.totalTime },
    { label: "Total Kunjungan", before: before.totalVisits, after: after.totalVisits },
    { label: "Total Dokumen", before: before.totalPapers, after: after.totalPapers },
  ];

  return (
    <section
      id="citizen-journey"
      className="relative scroll-mt-nav overflow-hidden bg-medina-cream py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-grid-gold opacity-30" />
      {/* ambient color washes mirroring the two columns */}
      <div className="absolute left-0 top-1/3 h-80 w-80 rounded-full bg-red-100/40 blur-[120px]" />
      <div className="absolute right-0 bottom-1/3 h-80 w-80 rounded-full bg-emerald-100/40 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Citizen Journey Transformation"
          title="Dari Birokrasi ke"
          highlight="Digital Super App"
          description="Prinsip once-only principle terinspirasi dari Estonia — data diminta sekali, lalu dipakai ulang oleh semua instansi via National Data Exchange. Dari 19 hari kerja menjadi 24 menit, dari 44 dokumen menjadi nol kertas."
        />

        {/* before → TRANSFORM → after */}
        <div className="mt-14 flex flex-col items-stretch gap-6 lg:flex-row lg:gap-3">
          {/* ───── BEFORE ───── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="executive-card group relative flex-1 overflow-hidden rounded-2xl border border-red-200 bg-red-50/50 p-6 sm:p-7"
          >
            {/* header */}
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-red-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-dot-blink" />
                  Before
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  {before.title}
                </h3>
                <p className="text-xs text-text-muted">{before.subtitle}</p>
              </div>
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                <FileText className="h-5 w-5" />
              </div>
            </div>

            {/* steps */}
            <StepTimeline steps={before.steps} variant="before" />

            {/* footer stats — static (no count-up on before) */}
            <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-red-200 bg-white/70 p-3">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-base font-bold tabular-nums text-red-700 sm:text-lg">
                    {s.before}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ───── TRANSFORM indicator ───── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.3, type: "spring", bounce: 0.45 }}
            className="flex flex-row items-center justify-center gap-2 py-1 lg:flex-col lg:gap-2 lg:px-1 lg:py-0"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-deep text-gold animate-pulse-glow">
              <ArrowRight className="hidden h-6 w-6 lg:block" strokeWidth={2.5} />
              <ArrowDown className="h-6 w-6 lg:hidden" strokeWidth={2.5} />
            </div>
            <div className="lg:text-center">
              <div className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                Transform
              </div>
            </div>
          </motion.div>

          {/* ───── AFTER ───── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
            className="executive-card group relative flex-1 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-7"
          >
            {/* premium accent: animated gold border + drifting orb */}
            <div className="absolute inset-0 rounded-2xl animate-border-flow pointer-events-none opacity-50" />
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-200/40 blur-3xl animate-orb-drift pointer-events-none" />

            {/* header */}
            <div className="relative mb-5 flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-dot-blink" />
                  After
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  {after.title}
                </h3>
                <p className="text-xs text-text-muted">{after.subtitle}</p>
              </div>
              <div className="icon-bounce-hover flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 icon-bounce-target transition-transform group-hover:scale-110">
                <Check className="h-5 w-5" strokeWidth={2.5} />
              </div>
            </div>

            {/* steps */}
            <div className="relative">
              <StepTimeline steps={after.steps} variant="after" />
            </div>

            {/* footer stats — count-up on after */}
            <div className="relative mt-6 grid grid-cols-3 gap-2 rounded-xl border border-emerald-200 bg-white/70 p-3">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-base font-bold tabular-nums text-emerald-700 sm:text-lg">
                    <CountUpText value={s.after} />
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* footnote — once-only principle explainer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mx-auto mt-10 max-w-2xl text-center text-xs text-text-muted"
        >
          <span className="font-semibold text-gold-dark">
            Once-only principle (Estonia X-Road inspired):
          </span>{" "}
          setiap data yang sudah pernah diberikan warga ke satu instansi tidak
          boleh diminta lagi oleh instansi lain. INA GOV ID + National Data
          Exchange memungkinkan hal ini untuk 1.247 layanan publik.
        </motion.p>
      </div>
    </section>
  );
}
