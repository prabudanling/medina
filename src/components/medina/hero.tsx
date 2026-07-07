"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { MEDINA_BRAND } from "@/lib/medina-data";

const HERO_STATS = [
  { value: "Rp2.000+", label: "Triliun Investasi", sub: "2026–2035" },
  { value: "280 Juta", label: "Pengguna INA GOV", sub: "Target 2030" },
  { value: "514", label: "Kab/Kota Smart City", sub: "Coverage nasional" },
  { value: "165", label: "Dokumen PGA", sub: "20 Domain strategis" },
];

export function Hero() {
  const scrollToNext = () => {
    document.querySelector("#vision")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-medina-light">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-gold opacity-50" />

      {/* Radial glows — gold & navy on light */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-gold/12 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-navy/8 blur-[120px]" />
      </div>

      {/* Decorative rotating rings — gold on light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-30">
        <svg width="900" height="900" viewBox="0 0 900 900" className="animate-spin-slow">
          <circle cx="450" cy="450" r="380" fill="none" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="450" cy="450" r="320" fill="none" stroke="#8B6914" strokeWidth="0.5" strokeDasharray="2 12" />
          <circle cx="450" cy="450" r="260" fill="none" stroke="#D4AF37" strokeWidth="0.3" strokeDasharray="1 16" />
        </svg>
      </div>

      {/* Floating orbs — gold accent dots */}
      <motion.div
        className="absolute top-32 right-[12%] h-3 w-3 rounded-full bg-gold animate-pulse-glow"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 left-[15%] h-2.5 w-2.5 rounded-full bg-gold-dark animate-pulse-glow"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-1/2 left-[8%] h-2.5 w-2.5 rounded-full bg-navy animate-pulse-glow"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gold-dark shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Master Document 165 PGA · Versi {MEDINA_BRAND.version} · {MEDINA_BRAND.date}
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-navy text-balance"
          >
            MEDINA <span className="gold-shimmer">CAPITAL</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-gold-dark font-display"
          >
            {MEDINA_BRAND.fullName}
          </motion.p>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 max-w-3xl text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed text-balance"
          >
            Driving Indonesia&apos;s Digital Transformation &amp; Sustainable Prosperity.
            Grand Design ekosistem digital nasional —{" "}
            <span className="text-navy font-semibold">berdaulat, maju, inklusif &amp; berkelas dunia</span>{" "}
            menuju Indonesia Digital 2030.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <button
              onClick={() => document.querySelector("#domains")?.scrollIntoView({ behavior: "smooth" })}
              className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-navy-deep px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-navy/25 hover:shadow-navy/40 transition-all hover:scale-105"
            >
              Jelajahi 20 Domain × 165 PGA
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => document.querySelector("#investment")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 bg-white/80 backdrop-blur-sm px-8 py-4 text-base font-semibold text-navy hover:bg-white hover:border-gold/50 transition-all"
            >
              Peluang Investasi
            </button>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl"
          >
            {HERO_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="glass-light rounded-2xl p-5 text-center gold-border-glow hover:gold-border-glow-strong transition-all"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-navy tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-text-secondary">{stat.label}</div>
                <div className="text-xs text-text-muted mt-0.5">{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-14 text-sm sm:text-base text-text-secondary italic font-display tracking-wide"
          >
            &ldquo;{MEDINA_BRAND.tagline}&rdquo;
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-navy/50 hover:text-gold-dark transition-colors"
      >
        <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
