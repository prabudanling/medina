"use client";

import { motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { GIGA_PROJECTS } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

// ═══════════════════════════════════════════════════════════════
// Status badge styles — all WCAG AA compliant on white badge bg
// In Development = amber · Phase 1 Active = emerald · Planning = navy
// ═══════════════════════════════════════════════════════════════
const STATUS_STYLES: Record<string, { badge: string; dot: string }> = {
  "In Development": {
    badge: "bg-amber-50 text-amber-800 border-amber-300",
    dot: "bg-amber-500",
  },
  "Phase 1 Active": {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-300",
    dot: "bg-emerald-500",
  },
  Planning: {
    badge: "bg-navy/8 text-navy border-navy/20",
    dot: "bg-navy",
  },
};

const STATS_BAR = [
  { value: "6", label: "Giga Projects" },
  { value: "Rp1.240T+", label: "Total Investasi" },
  { value: "2026–2030", label: "Timeline" },
];

// ── Mini stat tile (Investasi | Scale | Timeline) ──
function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-medina-cream/70 px-2 py-2 text-center border border-navy/5">
      <div className="text-[9px] uppercase tracking-wider text-text-muted font-bold">
        {label}
      </div>
      <div className="text-[11px] font-bold text-navy mt-0.5 leading-tight">
        {value}
      </div>
    </div>
  );
}

// ── Progress bar with animated gold fill + hover glow ──
function ProgressBar({ value }: { value: number }) {
  return (
    <div className="relative h-2 w-full rounded-full bg-navy/10 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-dark shadow-[0_0_0_rgba(212,175,55,0)] group-hover:shadow-[0_0_14px_rgba(212,175,55,0.75)] transition-shadow duration-500"
      />
    </div>
  );
}

export function GigaProjects() {
  return (
    <section
      id="giga-projects"
      className="relative scroll-mt-nav py-24 md:py-32 bg-medina-light overflow-hidden"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 bg-grid-gold opacity-30" />
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-gold/10 blur-[120px] animate-orb-drift" />
      <div
        className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-navy/6 blur-[120px] animate-orb-drift"
        style={{ animationDelay: "4s" }}
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Giga Projects"
          title="Megaproject Transformasi"
          highlight="Setara NEOM & PIF"
          description="Enam megaproject terkoordinasi ala NEOM Saudi Arabia & PIF sovereign wealth fund — menyatukan platform nasional, smart city, smart village, sovereign AI, data exchange, dan cyber SOC dalam satu ekosistem digital berdaulat senilai Rp1.240T+."
        />

        {/* ── Top Stats Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 mx-auto max-w-3xl"
        >
          <div className="relative rounded-2xl border border-gold/30 bg-white/80 backdrop-blur shadow-sm animate-border-flow overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gold/20">
              {STATS_BAR.map((s) => (
                <div key={s.label} className="px-5 py-3 text-center">
                  <div className="font-display text-xl sm:text-2xl font-bold text-navy">
                    {s.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-gold-dark font-bold mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Giga Projects Grid (6 cards) ── */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GIGA_PROJECTS.map((project, i) => {
            const status =
              STATUS_STYLES[project.status] ?? STATUS_STYLES.Planning;
            const staggerClass = `stagger-${(i % 3) + 1}`;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative flex flex-col rounded-2xl bg-white border border-navy/10 shadow-sm",
                  "executive-card glow-on-hover gradient-overlay-gold hover:border-gold/50 overflow-hidden",
                  staggerClass
                )}
              >
                {/* ── Gradient header bar with icon ── */}
                <div
                  className={cn(
                    "relative h-24 bg-gradient-to-br overflow-hidden",
                    project.color
                  )}
                >
                  {/* Darken overlay for AA white text/icon contrast */}
                  <div className="absolute inset-0 bg-black/15" />
                  {/* Decorative dot pattern */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  {/* Shine sweep on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-out" />

                  <div className="relative h-full flex items-center justify-between px-5">
                    <div className="icon-bounce-hover">
                      <div className="icon-bounce-target h-12 w-12 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white shadow-lg">
                        <Icon name={project.icon} className="h-6 w-6" />
                      </div>
                    </div>
                    {/* Decorative project number watermark */}
                    <span className="font-display text-3xl font-bold text-white/25 tabular-nums select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Status badge — floating on header/body edge */}
                  <div
                    className={cn(
                      "absolute -bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md bg-white",
                      status.badge
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full animate-dot-blink",
                        status.dot
                      )}
                    />
                    {project.status}
                  </div>
                </div>

                {/* ── Card body ── */}
                <div className="flex-1 flex flex-col p-5 pt-6">
                  {/* Category badge */}
                  <span className="inline-flex self-start items-center rounded-full bg-gold/10 border border-gold/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                    {project.category}
                  </span>

                  {/* Project name + tagline */}
                  <h3 className="mt-3 font-display text-xl font-bold text-navy leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-gold-dark italic text-sm mt-0.5">
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Progress */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] uppercase tracking-wider text-text-muted font-bold">
                        Progress
                      </span>
                      <span className="text-xs font-bold text-navy tabular-nums">
                        {project.progress}%
                      </span>
                    </div>
                    <ProgressBar value={project.progress} />
                  </div>

                  {/* Stats row: Investasi | Scale | Timeline */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <MiniStat label="Investasi" value={project.investasi} />
                    <MiniStat label="Scale" value={project.scale} />
                    <MiniStat label="Timeline" value={project.timeline} />
                  </div>

                  {/* Features list (5 items) */}
                  <ul className="mt-4 space-y-1.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-text-secondary"
                      >
                        <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Benchmark tag */}
                  <div className="mt-4 pt-4 border-t border-navy/10 flex items-center gap-2 flex-wrap">
                    <Globe className="h-3.5 w-3.5 text-gold-dark flex-shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider text-text-muted font-bold">
                      Benchmark:
                    </span>
                    <span className="text-xs font-bold text-navy">
                      {project.benchmark}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom note ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-text-secondary max-w-2xl mx-auto">
            Total investasi <span className="font-bold text-navy">Rp1.240T+</span>{" "}
            · Eksekusi paralel{" "}
            <span className="font-bold text-navy">2026–2030</span> · Model
            pendanaan{" "}
            <span className="font-bold text-gold-dark">
              sovereign wealth fund
            </span>{" "}
            setara PIF Saudi & Temasek Singapore.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
