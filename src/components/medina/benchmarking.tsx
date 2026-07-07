"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { BENCHMARKING } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";

const COMPARISON_ROWS = [
  { key: "vision", label: "Visi Strategis", icon: "🎯" },
  { key: "digitalId", label: "Digital Identity", icon: "🪪" },
  { key: "superApp", label: "Government Super App", icon: "📱" },
  { key: "smartCity", label: "Smart City", icon: "🏙️" },
  { key: "investmentHub", label: "Investment Hub", icon: "💼" },
  { key: "edge", label: "Keunggulan Utama", icon: "⭐" },
];

// Words of the positioning quote — for staggered reveal
const POSITIONING_WORDS = [
  "MEDINA",
  "CAPITAL",
  "bukan",
  "sekadar",
  "mengikuti",
  "benchmark",
  "global",
  "—",
  "kami",
  "menetapkan",
  "standar",
  "baru",
  "untuk",
  "ekosistem",
  "digital",
  "berdaulat",
  "di",
  "Asia.",
];

export function Benchmarking() {
  return (
    <section id="benchmarking" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      <div className="absolute inset-0 bg-dots-navy opacity-40" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Global Benchmarking"
          title="Setara Pemain Global"
          highlight="Dubai · Saudi · Singapore"
          description="MEDINA CAPITAL diposisikan setara DIFC Dubai, PIF Saudi Arabia, dan Temasek Singapore — namun dengan keunggulan populasi 280 juta, pasar terbesar ASEAN, dan bonus demografi."
        />

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl shadow-navy/8"
        >
          {/* Header row with countries — staggered entrance */}
          <div className="grid grid-cols-5 gap-px bg-navy/10">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-navy p-4 sm:p-5"
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-gold">
                Komparator
              </div>
            </motion.div>
            {BENCHMARKING.countries.map((country, idx) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, y: -16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.08 + idx * 0.1 }}
                className={`p-4 sm:p-5 relative ${
                  country.highlight
                    ? "bg-gradient-to-br from-navy to-navy-deep glow-on-hover"
                    : "bg-navy"
                }`}
              >
                {country.highlight && (
                  <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold animate-border-flow" />
                )}
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1, type: "spring", bounce: 0.5 }}
                  className="text-2xl sm:text-3xl mb-1 inline-block"
                >
                  {country.flag}
                </motion.div>
                <div className={`font-display font-bold text-sm sm:text-base ${country.highlight ? "text-gold" : "text-white"}`}>
                  {country.name}
                </div>
                <div className="text-[10px] text-white/60 mt-0.5 hidden sm:block">{country.fullName}</div>
                {country.highlight && (
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold">
                    <Star className="h-2.5 w-2.5 fill-gold text-gold animate-dot-blink" />
                    <span className="animate-dot-blink">MEDINA</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Fund row — slide in from left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-5 gap-px bg-navy/10"
          >
            <div className="bg-surface-alt p-4 text-xs font-semibold text-navy uppercase tracking-wide">
              Sovereign Fund
            </div>
            {BENCHMARKING.countries.map((country) => (
              <div
                key={country.name}
                className={`p-4 relative ${country.highlight ? "bg-gold/8" : "bg-white"}`}
              >
                {/* Subtle continuous glow behind MEDINA cells */}
                {country.highlight && (
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5 animate-pulse-glow pointer-events-none" />
                )}
                <div className={`relative font-semibold text-sm ${country.highlight ? "text-gold-dark" : "text-navy"}`}>
                  {country.fund}
                </div>
                <div className="relative text-[10px] text-text-muted mt-0.5">{country.fundType}</div>
              </div>
            ))}
          </motion.div>

          {/* Comparison rows — row-by-row slide-in from left with stagger */}
          {COMPARISON_ROWS.map((row, rowIdx) => (
            <motion.div
              key={row.key}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.2 + rowIdx * 0.1 }}
              className="grid grid-cols-5 gap-px bg-navy/10"
            >
              <div className={`p-4 flex items-center gap-2 ${rowIdx % 2 === 0 ? "bg-surface-alt" : "bg-surface-alt/60"}`}>
                <span className="text-base">{row.icon}</span>
                <span className="text-xs sm:text-sm font-semibold text-navy">{row.label}</span>
              </div>
              {BENCHMARKING.countries.map((country) => {
                const val = (country.initiatives as Record<string, string>)[row.key];
                return (
                  <div
                    key={country.name}
                    className={`p-4 relative ${
                      country.highlight
                        ? "bg-gradient-to-br from-gold/10 to-gold/3 border-l-2 border-gold/50"
                        : "bg-white"
                    }`}
                  >
                    {/* Continuous glow behind MEDINA column cells */}
                    {country.highlight && (
                      <div className="absolute inset-0 bg-gold/5 animate-pulse-glow pointer-events-none" />
                    )}
                    {row.key === "edge" ? (
                      <div className={`relative text-[11px] sm:text-xs leading-relaxed ${country.highlight ? "text-navy font-medium" : "text-text-secondary"}`}>
                        {val}
                      </div>
                    ) : (
                      <div className="relative flex items-start gap-1.5">
                        <Check className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${country.highlight ? "text-gold-dark" : "text-emerald-600"}`} />
                        <span className={`text-[11px] sm:text-xs leading-snug ${country.highlight ? "text-navy font-semibold" : "text-text-secondary"}`}>
                          {val}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          ))}
        </motion.div>

        {/* Positioning statement — Navy accent card with rich animations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 rounded-2xl bg-navy-accent p-8 md:p-10 gold-border-glow-strong text-center overflow-hidden relative animate-border-flow"
        >
          {/* Background patterns */}
          <div className="absolute inset-0 bg-grid-gold opacity-15" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-80 rounded-full bg-gold/15 blur-3xl" />

          {/* Floating gold orbs */}
          <div className="absolute top-8 left-8 h-16 w-16 rounded-full bg-gold/20 blur-2xl animate-orb-drift pointer-events-none" />
          <div className="absolute bottom-8 right-12 h-20 w-20 rounded-full bg-gold/15 blur-2xl animate-orb-drift pointer-events-none" style={{ animationDelay: "3s" }} />
          <div className="absolute top-1/2 right-1/4 h-12 w-12 rounded-full bg-gold-light/20 blur-2xl animate-orb-drift pointer-events-none" style={{ animationDelay: "6s" }} />

          {/* Typewriter-like reveal on the quote — staggered per word */}
          <p className="relative font-display text-xl sm:text-2xl md:text-3xl text-white font-medium leading-relaxed text-balance">
            &ldquo;
            {POSITIONING_WORDS.map((word, i) => {
              const isHighlight = ["kami", "menetapkan", "standar", "baru"].includes(word);
              return (
                <motion.span
                  key={`${word}-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.35, delay: 0.3 + i * 0.08 }}
                  className={`inline-block ${isHighlight ? "gold-shimmer animate-text-gradient" : ""}`}
                >
                  {word}&nbsp;
                </motion.span>
              );
            })}
            &rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
