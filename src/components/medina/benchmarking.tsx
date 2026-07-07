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
          {/* Header row with countries */}
          <div className="grid grid-cols-5 gap-px bg-navy/10">
            <div className="bg-navy p-4 sm:p-5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gold">
                Komparator
              </div>
            </div>
            {BENCHMARKING.countries.map((country) => (
              <div
                key={country.name}
                className={`p-4 sm:p-5 relative ${
                  country.highlight
                    ? "bg-gradient-to-br from-navy to-navy-deep"
                    : "bg-navy"
                }`}
              >
                {country.highlight && (
                  <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />
                )}
                <div className="text-2xl sm:text-3xl mb-1">{country.flag}</div>
                <div className={`font-display font-bold text-sm sm:text-base ${country.highlight ? "text-gold" : "text-white"}`}>
                  {country.name}
                </div>
                <div className="text-[10px] text-white/60 mt-0.5 hidden sm:block">{country.fullName}</div>
                {country.highlight && (
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold">
                    <Star className="h-2.5 w-2.5 fill-gold text-gold" />
                    MEDINA
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Fund row */}
          <div className="grid grid-cols-5 gap-px bg-navy/10">
            <div className="bg-surface-alt p-4 text-xs font-semibold text-navy uppercase tracking-wide">
              Sovereign Fund
            </div>
            {BENCHMARKING.countries.map((country) => (
              <div
                key={country.name}
                className={`p-4 ${country.highlight ? "bg-gold/8" : "bg-white"}`}
              >
                <div className={`font-semibold text-sm ${country.highlight ? "text-gold-dark" : "text-navy"}`}>
                  {country.fund}
                </div>
                <div className="text-[10px] text-text-muted mt-0.5">{country.fundType}</div>
              </div>
            ))}
          </div>

          {/* Comparison rows */}
          {COMPARISON_ROWS.map((row, rowIdx) => (
            <div key={row.key} className="grid grid-cols-5 gap-px bg-navy/10">
              <div className={`p-4 flex items-center gap-2 ${rowIdx % 2 === 0 ? "bg-surface-alt" : "bg-surface-alt/60"}`}>
                <span className="text-base">{row.icon}</span>
                <span className="text-xs sm:text-sm font-semibold text-navy">{row.label}</span>
              </div>
              {BENCHMARKING.countries.map((country) => {
                const val = (country.initiatives as Record<string, string>)[row.key];
                return (
                  <div
                    key={country.name}
                    className={`p-4 ${
                      country.highlight
                        ? "bg-gradient-to-br from-gold/10 to-gold/3 border-l-2 border-gold/50"
                        : "bg-white"
                    }`}
                  >
                    {row.key === "edge" ? (
                      <div className={`text-[11px] sm:text-xs leading-relaxed ${country.highlight ? "text-navy font-medium" : "text-text-secondary"}`}>
                        {val}
                      </div>
                    ) : (
                      <div className="flex items-start gap-1.5">
                        <Check className={`h-3.5 w-3.5 mt-0.5 flex-shrink-0 ${country.highlight ? "text-gold-dark" : "text-emerald-600"}`} />
                        <span className={`text-[11px] sm:text-xs leading-snug ${country.highlight ? "text-navy font-semibold" : "text-text-secondary"}`}>
                          {val}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>

        {/* Positioning statement — Navy accent card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 rounded-2xl bg-navy-accent p-8 md:p-10 gold-border-glow-strong text-center overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-grid-gold opacity-15" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-80 rounded-full bg-gold/15 blur-3xl" />
          <p className="relative font-display text-xl sm:text-2xl md:text-3xl text-white font-medium leading-relaxed text-balance">
            &ldquo;MEDINA CAPITAL bukan sekadar mengikuti benchmark global —{" "}
            <span className="gold-shimmer">kami menetapkan standar baru</span> untuk ekosistem
            digital berdaulat di Asia.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
