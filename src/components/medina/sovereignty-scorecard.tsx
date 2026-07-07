"use client";

import { motion } from "framer-motion";
import { ArrowRight, Target, Gauge } from "lucide-react";
import { SOVEREIGNTY_SCORECARD } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

// ═══════════════════════════════════════════════════════════════
// SVG RADAR CHART — Octagon geometry helpers
// center (200, 200), radius 150, 8 axes at 45° intervals
// ═══════════════════════════════════════════════════════════════

const CENTER = { x: 200, y: 200 };
const MAX_RADIUS = 150;
const DIMENSION_COUNT = 8;

/** angle in radians; 0 = top, increasing clockwise */
function polarToCartesian(angle: number, radius: number) {
  const a = angle - Math.PI / 2;
  return {
    x: CENTER.x + radius * Math.cos(a),
    y: CENTER.y + radius * Math.sin(a),
  };
}

/** Build SVG polygon points string from an array of 0–100 values */
function buildPolygonPoints(values: number[]): string {
  return values
    .map((v, i) => {
      const angle = (i * 2 * Math.PI) / DIMENSION_COUNT;
      const r = (v / 100) * MAX_RADIUS;
      const pt = polarToCartesian(angle, r);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");
}

function axisEndpoint(i: number, radius = MAX_RADIUS) {
  const angle = (i * 2 * Math.PI) / DIMENSION_COUNT;
  return polarToCartesian(angle, radius);
}

function textAnchorForAxis(i: number): "start" | "middle" | "end" {
  const angle = (i * 2 * Math.PI) / DIMENSION_COUNT;
  const a = angle - Math.PI / 2;
  const cos = Math.cos(a);
  if (cos > 0.3) return "start";
  if (cos < -0.3) return "end";
  return "middle";
}

function labelDyForAxis(i: number): number {
  const angle = (i * 2 * Math.PI) / DIMENSION_COUNT;
  const a = angle - Math.PI / 2;
  const sin = Math.sin(a);
  if (sin < -0.3) return -6; // top half — push up
  if (sin > 0.3) return 14;  // bottom half — push down
  return 4;                  // equator
}

// Short labels for the radar axes (kept compact to avoid overlap)
const AXIS_SHORT_LABELS = [
  "Identity",
  "Infra",
  "Cyber",
  "AI",
  "Data",
  "Ekonomi",
  "E-Gov",
  "Skills",
];

// Concentric gridline rings (percent of max radius)
const GRID_RINGS = [20, 40, 60, 80, 100];

export function SovereigntyScorecard() {
  const currentValues = SOVEREIGNTY_SCORECARD.map((d) => d.current);
  const targetValues = SOVEREIGNTY_SCORECARD.map((d) => d.target);
  const currentPoints = buildPolygonPoints(currentValues);
  const targetPoints = buildPolygonPoints(targetValues);

  return (
    <section
      id="sovereignty"
      className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 bg-dots-navy opacity-30" />
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-navy/6 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Digital Sovereignty Scorecard"
          title="8 Dimensi Kedaulatan"
          highlight="Digital Indonesia"
          description="Benchmark komprehensif posisi kedaulatan digital Indonesia hari ini versus target 2030 — dibandingkan dengan negara digital terdepan dunia: Estonia, Korea, Singapore, dan Israel."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* ════════════════════════════════════════════════
              LEFT — SVG Radar Chart (octagon)
              ════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative executive-card glow-on-hover rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 overflow-hidden shadow-xl shadow-navy/8"
          >
            {/* Decorative ambient orbs */}
            <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gold/10 blur-3xl pointer-events-none animate-orb-drift" />
            <div
              className="absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-navy/5 blur-3xl pointer-events-none animate-orb-drift"
              style={{ animationDelay: "4s" }}
            />

            {/* Card header */}
            <div className="relative flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-gold-dark" />
                <span className="text-xs font-bold uppercase tracking-wider text-navy">
                  Radar Kedaulatan Digital
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                Skala 0–100
              </span>
            </div>

            {/* Radar SVG — scale-in from 0 on scroll */}
            <div className="relative">
              <motion.svg
                viewBox="0 0 400 400"
                className="w-full h-auto"
                initial={{ scale: 0, opacity: 0, rotate: -25 }}
                whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.1, type: "spring", bounce: 0.32 }}
              >
                {/* Concentric grid octagons */}
                {GRID_RINGS.map((ring, idx) => {
                  const ringPoints = buildPolygonPoints(
                    SOVEREIGNTY_SCORECARD.map(() => ring)
                  );
                  return (
                    <polygon
                      key={`ring-${ring}`}
                      points={ringPoints}
                      fill="none"
                      stroke="#0A2463"
                      strokeOpacity={0.08 + idx * 0.02}
                      strokeWidth={1}
                    />
                  );
                })}

                {/* Axis spokes (8 lines from center) */}
                {SOVEREIGNTY_SCORECARD.map((_, i) => {
                  const end = axisEndpoint(i);
                  return (
                    <line
                      key={`axis-${i}`}
                      x1={CENTER.x}
                      y1={CENTER.y}
                      x2={end.x}
                      y2={end.y}
                      stroke="#0A2463"
                      strokeOpacity={0.1}
                      strokeWidth={1}
                    />
                  );
                })}

                {/* Ring labels (20, 40, 60, 80, 100) along the top axis */}
                {GRID_RINGS.map((ring) => {
                  const pt = polarToCartesian(0, (ring / 100) * MAX_RADIUS);
                  return (
                    <text
                      key={`ring-label-${ring}`}
                      x={pt.x + 4}
                      y={pt.y - 2}
                      textAnchor="start"
                      fill="#6B7280"
                      style={{ fontSize: "9px", fontWeight: 600 }}
                    >
                      {ring}
                    </text>
                  );
                })}

                {/* Target polygon — gold dashed outline */}
                <motion.polygon
                  points={targetPoints}
                  fill="rgba(212, 175, 55, 0.08)"
                  stroke="#D4AF37"
                  strokeWidth={2.5}
                  strokeDasharray="7 4"
                  strokeLinejoin="round"
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: 0.5, type: "spring", bounce: 0.3 }}
                  style={{ transformOrigin: "200px 200px" }}
                />

                {/* Current polygon — navy filled */}
                <motion.polygon
                  points={currentPoints}
                  fill="rgba(10, 36, 99, 0.30)"
                  stroke="#0A2463"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  initial={{ opacity: 0, scale: 0.2 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 1, delay: 0.7, type: "spring", bounce: 0.4 }}
                  style={{ transformOrigin: "200px 200px" }}
                />

                {/* Current polygon vertices — pop-in */}
                {SOVEREIGNTY_SCORECARD.map((d, i) => {
                  const angle = (i * 2 * Math.PI) / DIMENSION_COUNT;
                  const pt = polarToCartesian(angle, (d.current / 100) * MAX_RADIUS);
                  return (
                    <motion.circle
                      key={`vertex-${i}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={4.5}
                      fill="#0A2463"
                      stroke="#FFFFFF"
                      strokeWidth={1.8}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{
                        duration: 0.35,
                        delay: 1 + i * 0.05,
                        type: "spring",
                        bounce: 0.6,
                      }}
                    />
                  );
                })}

                {/* Axis labels (short names) */}
                {AXIS_SHORT_LABELS.map((label, i) => {
                  const labelPos = axisEndpoint(i, 175);
                  const anchor = textAnchorForAxis(i);
                  const dy = labelDyForAxis(i);
                  return (
                    <motion.text
                      key={`label-${i}`}
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor={anchor}
                      dy={dy}
                      fill="#0A2463"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.4, delay: 1.1 + i * 0.05 }}
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        fontFamily: "var(--font-display), Georgia, serif",
                      }}
                    >
                      {label}
                    </motion.text>
                  );
                })}

                {/* Center marker */}
                <circle cx={CENTER.x} cy={CENTER.y} r={3.5} fill="#D4AF37" />
              </motion.svg>
            </div>

            {/* Legend */}
            <div className="relative mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <span className="h-3 w-4 rounded-sm bg-navy/30 border-2 border-navy" />
                <span className="text-xs font-semibold text-navy">Current 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-4 rounded-sm border-2 border-gold"
                  style={{ borderStyle: "dashed" }}
                />
                <span className="text-xs font-semibold text-gold-dark">Target 2030</span>
              </div>
              <div className="flex items-center gap-1.5 text-text-muted">
                <Target className="h-3.5 w-3.5" />
                <span className="text-xs font-medium">8 Dimensi Kedaulatan</span>
              </div>
            </div>
          </motion.div>

          {/* ════════════════════════════════════════════════
              RIGHT — Dimension cards (8 staggered)
              ════════════════════════════════════════════════ */}
          <div className="space-y-3 sm:space-y-4">
            {SOVEREIGNTY_SCORECARD.map((dim, i) => (
              <motion.div
                key={dim.dimension}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group executive-card glow-on-hover gradient-overlay-gold rounded-2xl bg-white border border-navy/10 p-4 sm:p-5 overflow-hidden shadow-sm"
              >
                <div className="relative flex items-start gap-3 sm:gap-4">
                  {/* Icon — bounce on hover */}
                  <div className="icon-bounce-hover flex-shrink-0">
                    <div className="icon-bounce-target h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center text-gold shadow-md shadow-navy/20 group-hover:scale-110 transition-transform">
                      <Icon name={dim.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <h3 className="font-display font-bold text-navy text-sm sm:text-base leading-tight">
                        {dim.dimension}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold tabular-nums">
                        <span className="text-navy">{dim.current}</span>
                        <ArrowRight className="h-3 w-3 text-text-muted" />
                        <span className="text-gold-dark">{dim.target}</span>
                      </div>
                    </div>

                    {/* Progress bar — animated grow + target marker */}
                    <div className="relative mt-3 h-2.5 rounded-full bg-navy/10 overflow-visible">
                      {/* Current fill */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${dim.current}%` }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{
                          duration: 1,
                          delay: 0.25 + i * 0.08,
                          ease: "easeOut",
                        }}
                        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-navy to-navy-deep"
                      />
                      {/* Target marker — vertical gold line + dot */}
                      <div
                        className="absolute -top-1 bottom-[-4px] w-[2px] bg-gold-dark"
                        style={{ left: `${dim.target}%` }}
                      />
                      <div
                        className="absolute -top-1 h-4 w-4 -ml-2 rounded-full border-2 border-gold-dark bg-white shadow-sm"
                        style={{ left: `${dim.target}%` }}
                        title={`Target ${dim.target}`}
                      />
                    </div>

                    {/* Benchmark text */}
                    <p className="mt-3 text-[11px] sm:text-xs text-gold-dark font-semibold leading-snug">
                      <span className="uppercase tracking-wider text-text-muted font-bold mr-1.5">
                        Benchmark:
                      </span>
                      {dim.benchmark}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
