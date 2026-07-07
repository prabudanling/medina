"use client";

import { motion } from "framer-motion";
import { Quote, ArrowRight } from "lucide-react";
import { MEDINA_BRAND, CORE_VALUES } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

export function Vision() {
  // Split vision text into lines for staggered reveal
  const visionLines = MEDINA_BRAND.vision.split(/(?<=[.。])\s+/);

  return (
    <section id="vision" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-dots-navy opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 divider-gold" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Vision & Mission Statement */}
        <SectionHeader
          eyebrow="Visi & Misi 2030"
          title="Gerakan Kemerdekaan Digital"
          highlight="Kedua bagi Indonesia"
          description="MEDINA CAPITAL menghubungkan pemerintah, swasta, akademisi, dan masyarakat dalam satu platform kolaborasi nasional — memtransformasi 514 kabupaten/kota menjadi smart city melalui INA GOV Super App."
        />

        {/* Vision Card — Navy accent card with white/gold text (AA compliant) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 relative"
        >
          <div className="relative rounded-3xl bg-navy-accent overflow-hidden gold-border-glow-strong animate-border-flow">
            <div className="absolute inset-0 bg-grid-gold opacity-20" />
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl animate-orb-drift" />
            <div className="relative p-8 md:p-12 lg:p-16">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block mb-6"
              >
                <Quote className="h-10 w-10 text-gold" />
              </motion.div>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-medium text-white leading-relaxed text-balance">
                {visionLines.map((line, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                    className="inline-block"
                  >
                    {line}{" "}
                  </motion.span>
                ))}
              </p>
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-8 flex items-center gap-3"
              >
                <div className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent origin-left" />
                <span className="text-sm font-bold text-gold uppercase tracking-wider">
                  Visi MEDINA CAPITAL 2030
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Positioning roles */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-3">
          {MEDINA_BRAND.positioning.map((role, i) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.05 * (i + 1) }}
              className={`stagger-${i + 1} group relative rounded-xl border border-navy/10 bg-white p-4 text-center executive-card tilt-hover gradient-overlay-gold hover:border-gold/50 hover:shadow-lg hover:shadow-gold/5 overflow-hidden`}
            >
              <div className="icon-bounce-hover">
                <div className="font-display text-xs font-bold text-gold-dark uppercase tracking-wider mb-1 icon-bounce-target inline-block">
                  0{i + 1}
                </div>
              </div>
              <div className="text-sm font-semibold text-navy leading-snug">{role}</div>
            </motion.div>
          ))}
        </div>

        {/* Core Values */}
        <div className="mt-24">
          <SectionHeader
            eyebrow="9 Nilai Inti"
            title="Kompas Moral & Operasional"
            highlight="Ekosistem MEDINA"
            description="Sembilan nilai inti yang mengikat seluruh ekosistem — dari fondasi kedaulatan hingga kemanfaatan nyata bagi rakyat."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((value, i) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative rounded-2xl border border-navy/10 bg-white p-6 executive-card glow-on-hover gradient-overlay-gold hover:border-gold/50 overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gold/8 blur-2xl group-hover:bg-gold/15 transition-colors" />
                <div className="relative flex items-start gap-4">
                  <div className="icon-bounce-hover flex-shrink-0">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center text-gold shadow-md shadow-navy/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Icon name={value.icon} className="h-6 w-6 icon-bounce-target" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-gold-dark tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display font-bold text-navy text-lg tracking-wide">{value.name}</h3>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center text-center"
        >
          <p className="text-lg text-text-secondary italic font-display max-w-2xl">
            &ldquo;{MEDINA_BRAND.globalMission}&rdquo;
          </p>
          <button
            onClick={() => document.querySelector("#impact")?.scrollIntoView({ behavior: "smooth" })}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-gold-dark transition-colors underline-grow px-1"
          >
            Lihat Dampak Nasional yang Ditargetkan
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
