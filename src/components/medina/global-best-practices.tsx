"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe2 } from "lucide-react";
import { GLOBAL_INNOVATIONS } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";

// ═══════════════════════════════════════════════════════════════
// Derive unique country list from GLOBAL_INNOVATIONS
// (10 unique countries × 16 innovations)
// ═══════════════════════════════════════════════════════════════

const UNIQUE_COUNTRIES = Array.from(
  GLOBAL_INNOVATIONS.reduce<Map<string, string>>((map, item) => {
    if (!map.has(item.country)) map.set(item.country, item.flag);
    return map;
  }, new Map()).entries()
).map(([country, flag]) => ({ country, flag }));

// Country chip color accents (subtle border tints) for visual variety
const COUNTRY_ACCENTS = [
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
  "border-navy/15 hover:border-gold/60",
];

export function GlobalBestPractices() {
  return (
    <section
      id="best-practices"
      className="relative scroll-mt-nav py-24 md:py-32 bg-medina-light overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div className="absolute inset-0 bg-grid-gold opacity-30" />
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-navy/6 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Global Best Practices"
          title="Belajar dari 9 Negara"
          highlight="Digital Terdepan Dunia"
          description="Mengadopsi inovasi terbaik dari Estonia, Singapore, Dubai, Saudi, India, Korea, Japan, Finland, Switzerland, dan Israel — diadaptasi ke konteks Indonesia untuk lompatan kedaulatan digital."
        />

        {/* ════════════════════════════════════════════════
            Top — Country flag chips (staggered bounce-in)
            ════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {UNIQUE_COUNTRIES.map((c, i) => (
            <motion.div
              key={c.country}
              initial={{ opacity: 0, scale: 0.4, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.07,
                type: "spring",
                bounce: 0.55,
              }}
              className={`group flex items-center gap-2 rounded-full bg-white border ${COUNTRY_ACCENTS[i % COUNTRY_ACCENTS.length]} px-3.5 py-2 shadow-sm transition-colors`}
            >
              <span className="text-xl sm:text-2xl inline-block group-hover:animate-bounce">
                {c.flag}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-navy whitespace-nowrap">
                {c.country}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* ════════════════════════════════════════════════
            Innovation cards — 16 across sm:2 / lg:3 grid
            ════════════════════════════════════════════════ */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GLOBAL_INNOVATIONS.map((inn, i) => (
            <motion.div
              key={`${inn.country}-${inn.innovation}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="group executive-card glow-on-hover gradient-overlay-gold rounded-2xl bg-white border border-navy/10 p-5 sm:p-6 overflow-hidden shadow-sm"
            >
              {/* Decorative gold blur top-right */}
              <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-gold/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Header: flag + country + category */}
              <div className="relative flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl sm:text-4xl inline-block group-hover:animate-bounce">
                    {inn.flag}
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      {inn.country}
                    </div>
                    <div className="text-[11px] text-gold-dark font-semibold mt-0.5">
                      {inn.category}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold-dark">
                  <Globe2 className="h-2.5 w-2.5" />
                  Global
                </span>
              </div>

              {/* Innovation name */}
              <h3 className="relative font-display font-bold text-navy text-base sm:text-lg leading-tight">
                {inn.innovation}
              </h3>

              {/* Description */}
              <p className="relative mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                {inn.desc}
              </p>

              {/* Flow indicator: country → MEDINA */}
              <div className="relative mt-4 flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-text-muted">
                <span className="px-1.5 py-0.5 rounded bg-navy/5 text-navy">
                  {inn.country.split(" ")[0]}
                </span>
                <ArrowRight className="h-3 w-3 text-gold-dark animate-pulse" />
                <span className="px-1.5 py-0.5 rounded bg-gold/15 text-gold-dark">
                  MEDINA
                </span>
              </div>

              {/* MEDINA Equivalent badge */}
              <div className="relative mt-3 inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-gold shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-dot-blink" />
                {inn.medinaEquivalent}
              </div>

              {/* Impact statement */}
              <p className="relative mt-3 pt-3 border-t border-navy/10 text-xs italic text-gold-dark font-medium leading-snug">
                <span className="not-italic font-bold uppercase tracking-wider text-text-muted mr-1.5">
                  Impact:
                </span>
                {inn.impact}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ════════════════════════════════════════════════
            Footer — synthesis statement
            ════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 rounded-2xl bg-navy-accent p-8 md:p-10 text-center overflow-hidden relative animate-border-flow gold-border-glow-strong"
        >
          <div className="absolute inset-0 bg-grid-gold opacity-15" />
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-32 w-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
          <div className="absolute top-8 left-8 h-14 w-14 rounded-full bg-gold/20 blur-2xl animate-orb-drift pointer-events-none" />
          <div
            className="absolute bottom-8 right-8 h-16 w-16 rounded-full bg-gold/15 blur-2xl animate-orb-drift pointer-events-none"
            style={{ animationDelay: "3s" }}
          />

          <p className="relative font-display text-lg sm:text-xl md:text-2xl text-white font-medium leading-relaxed text-balance">
            &ldquo;Bukan meniru —{" "}
            <span className="gold-shimmer animate-text-gradient">mengadaptasi</span>{" "}
            yang terbaik dari dunia, membangun yang lebih baik untuk Indonesia.&rdquo;
          </p>
          <div className="relative mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-dot-blink" />
            16 Inovasi · 10 Negara · 1 Indonesia Digital
          </div>
        </motion.div>
      </div>
    </section>
  );
}
