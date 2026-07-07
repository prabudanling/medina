"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { MEDINA_BRAND } from "@/lib/medina-data";

const HERO_STATS = [
  { value: "Rp2.000+", label: "Triliun Investasi", sub: "2026–2035" },
  { value: "280 Juta", label: "Pengguna INA GOV", sub: "Target 2030" },
  { value: "514", label: "Kab/Kota Smart City", sub: "Coverage nasional" },
  { value: "165", label: "Dokumen PGA", sub: "20 Domain strategis" },
];

const FLOATING_ORBS = [
  { size: 12, top: "12%", left: "15%", color: "bg-gold", delay: 0, duration: 8 },
  { size: 10, top: "20%", right: "18%", color: "bg-gold-dark", delay: 1, duration: 7 },
  { size: 14, bottom: "25%", left: "10%", color: "bg-navy", delay: 2, duration: 9 },
  { size: 8, top: "40%", right: "12%", color: "bg-gold", delay: 0.5, duration: 6 },
  { size: 10, bottom: "15%", right: "25%", color: "bg-navy-light", delay: 1.5, duration: 7.5 },
  { size: 6, top: "60%", left: "20%", color: "bg-gold", delay: 2.5, duration: 5 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yOrbs = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yStats = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  const scrollToNext = () => {
    document.querySelector("#vision")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-medina-light">
      {/* Animated grid background with slow zoom */}
      <div className="absolute inset-0 bg-grid-gold opacity-50 animate-slow-zoom" />

      {/* Radial glows — gold & navy breathing */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-gold/12 blur-[140px]"
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-navy/8 blur-[120px]"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Dual rotating rings — opposite directions */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-25">
        <svg width="900" height="900" viewBox="0 0 900 900" className="animate-spin-slow">
          <circle cx="450" cy="450" r="380" fill="none" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="450" cy="450" r="320" fill="none" stroke="#8B6914" strokeWidth="0.5" strokeDasharray="2 12" />
        </svg>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
        <svg width="700" height="700" viewBox="0 0 700 700" className="animate-spin-reverse-slow">
          <circle cx="350" cy="350" r="280" fill="none" stroke="#D4AF37" strokeWidth="0.3" strokeDasharray="1 16" />
          <circle cx="350" cy="350" r="240" fill="none" stroke="#0A2463" strokeWidth="0.4" strokeDasharray="6 10" />
        </svg>
      </div>

      {/* Floating orbs with drift animation */}
      <motion.div style={{ y: yOrbs }} className="absolute inset-0 pointer-events-none">
        {FLOATING_ORBS.map((orb, i) => (
          <motion.div
            key={i}
            className={`absolute ${orb.color} rounded-full animate-pulse-glow`}
            style={{
              width: orb.size,
              height: orb.size,
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
            }}
            animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
            transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
          />
        ))}
      </motion.div>

      <motion.div
        style={{ y: yTitle, opacity, scale }}
        className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20"
      >
        <div className="flex flex-col items-center text-center">
          {/* Badge with slide + glow */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gold-dark shadow-lg shadow-gold/10 animate-border-flow"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-3.5 w-3.5" />
            </motion.span>
            Master Document 165 PGA · Versi {MEDINA_BRAND.version} · {MEDINA_BRAND.date}
          </motion.div>

          {/* Main title — letter stagger reveal */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-navy text-balance flex flex-wrap justify-center items-baseline gap-x-4"
          >
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
              className="inline-block"
            >
              MEDINA
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: 90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
              className="gold-shimmer inline-block"
            >
              CAPITAL
            </motion.span>
          </motion.h1>

          {/* Subtitle with slide up */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-gold-dark font-display"
          >
            {MEDINA_BRAND.fullName}
          </motion.p>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 max-w-3xl text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed text-balance"
          >
            Driving Indonesia&apos;s Digital Transformation &amp; Sustainable Prosperity.
            Grand Design ekosistem digital nasional —{" "}
            <span className="text-navy font-semibold">berdaulat, maju, inklusif &amp; berkelas dunia</span>{" "}
            menuju Indonesia Digital 2030.
          </motion.p>

          {/* CTAs with stagger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.querySelector("#domains")?.scrollIntoView({ behavior: "smooth" })}
              className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-navy-deep px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-navy/25 hover:shadow-navy/50 transition-all"
            >
              Jelajahi 20 Domain × 165 PGA
              <motion.span
                className="inline-flex"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.querySelector("#investment")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-navy/20 bg-white/80 backdrop-blur-sm px-8 py-4 text-base font-semibold text-navy hover:bg-white hover:border-gold/50 transition-all"
            >
              Peluang Investasi
            </motion.button>
          </motion.div>

          {/* Stats grid with stagger pop */}
          <motion.div
            style={{ y: yStats }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 1 } },
            }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl"
          >
            {HERO_STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.85 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
                  },
                }}
                whileHover={{ y: -8, scale: 1.03, transition: { duration: 0.3 } }}
                className="group glass-light rounded-2xl p-5 text-center gold-border-glow hover:gold-border-glow-strong transition-all relative overflow-hidden"
              >
                {/* Shimmer overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="relative">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-navy tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-text-secondary">{stat.label}</div>
                  <div className="text-xs text-text-muted mt-0.5">{stat.sub}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-14 text-sm sm:text-base text-text-secondary italic font-display tracking-wide"
          >
            &ldquo;{MEDINA_BRAND.tagline}&rdquo;
          </motion.p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-navy/50 hover:text-gold-dark transition-colors z-20"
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
