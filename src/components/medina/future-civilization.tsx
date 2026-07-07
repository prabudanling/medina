"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";
import { FRONTIER_TECH } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────
   FutureCivilization — Frontier technology vision for 2045.
   Aligns Japan Society 5.0 with Indonesia Emas 2045 across 8
   frontier domains: quantum, space, AGI, BCI, metaverse gov,
   climate tech, biotech, ocean data.
   ───────────────────────────────────────────────────────────── */
export function FutureCivilization() {
  return (
    <section
      id="future"
      className="relative scroll-mt-nav overflow-hidden bg-medina-light py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-grid-gold opacity-30" />
      {/* ambient drifting glow at the top center */}
      <div className="absolute left-1/2 top-0 h-96 w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-gold/8 blur-[140px] animate-orb-drift" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Future Civilization 2045"
          title="Teknologi Frontier untuk"
          highlight="Indonesia Emas 2045"
          description="Menyelaraskan visi Japan Society 5.0 dengan Indonesia Emas 2045 — quantum computing, sovereign space tech, AGI readiness, brain-computer interface, metaverse government, climate tech, biotech, dan ocean data untuk peradaban digital generasi emas."
        />

        {/* ───── 2045 Vision banner (navy accent) ───── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative mt-12 overflow-hidden rounded-2xl bg-navy-accent p-6 sm:p-8"
        >
          <div className="absolute inset-0 rounded-2xl animate-border-flow pointer-events-none" />
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl animate-orb-drift pointer-events-none" />
          <div className="absolute inset-0 bg-grid-gold opacity-15 pointer-events-none" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold-dark text-navy-deep shadow-lg">
              <Sparkles className="h-7 w-7" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-dot-blink" />
                2045 Vision Alignment
              </div>
              <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
                Japan <span className="gold-shimmer">Society 5.0</span> ×
                Indonesia <span className="gold-shimmer">Emas 2045</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                Membangun peradaban digital yang menempatkan manusia di pusat —
                mengintegrasikan ruang siber dan ruang fisik, di mana teknologi
                frontier melayani 280 juta warga Indonesia menuju golden
                generation 2045.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ───── Frontier tech grid (8 cards) ───── */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FRONTIER_TECH.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: "easeOut" }}
              className="group executive-card tilt-hover glow-on-hover gradient-overlay-gold relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 hover:border-gold/40"
            >
              {/* PGA reference badge — top right */}
              <div className="absolute right-4 top-4 z-10 rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold-dark">
                {tech.pgaRef}
              </div>

              {/* gradient icon header — bounces on hover */}
              <div className="relative z-10 icon-bounce-hover mb-4 inline-block">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg icon-bounce-target transition-transform group-hover:scale-110",
                    tech.color
                  )}
                >
                  <Icon name={tech.icon} className="h-6 w-6" />
                </div>
              </div>

              {/* year target — gold shimmer, animated gradient */}
              <div className="relative z-10 font-display text-3xl font-bold leading-none gold-shimmer animate-text-gradient">
                {tech.year}
              </div>

              {/* tech name */}
              <h3 className="relative z-10 mt-2 font-display text-base font-bold leading-tight text-navy">
                {tech.name}
              </h3>

              {/* description */}
              <p className="relative z-10 mt-2 text-xs leading-relaxed text-text-secondary">
                {tech.desc}
              </p>

              {/* impact statement */}
              <p className="relative z-10 mt-3 border-l-2 border-gold/40 pl-2 text-xs italic leading-snug text-gold-dark">
                {tech.impact}
              </p>

              {/* progress bar — animates in, glows on hover */}
              <div className="relative z-10 mt-4">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                    Progress
                  </span>
                  <span className="text-[10px] font-bold tabular-nums text-gold-dark">
                    {tech.progress}%
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-navy/8">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.progress}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.2 + (i % 4) * 0.08,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold transition-shadow duration-300 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ───── Visionary quote ───── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-14 max-w-3xl text-center"
        >
          <Quote className="mx-auto h-8 w-8 text-gold/60" />
          <blockquote className="mt-4 font-display text-xl font-bold leading-snug text-navy text-balance sm:text-2xl">
            &ldquo;Indonesia Emas 2045 bukan mimpi — ia adalah{" "}
            <span className="gold-shimmer animate-text-gradient">kode sumber</span>{" "}
            yang kita tulis hari ini, satu PGA, satu layanan, satu warga pada
            satu waktu.&rdquo;
          </blockquote>
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-text-secondary">
            <span className="h-px w-8 bg-gold-dark/40" />
            <span className="font-semibold text-gold-dark">
              Visi MEDINA CAPITAL 2045
            </span>
            <span className="h-px w-8 bg-gold-dark/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
