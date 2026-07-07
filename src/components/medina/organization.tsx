"use client";

import { motion } from "framer-motion";
import { ORG_STRUCTURE } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

export function Organization() {
  return (
    <section id="organization" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-light overflow-hidden">
      <div className="absolute inset-0 bg-grid-gold opacity-40" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Struktur Organisasi"
          title="Tata Kelola"
          highlight="MEDINA CAPITAL Holding"
          description="Struktur organisasi berkelas dunia yang menggabungkan tata kelola pemerintahan, profesionalisme korporasi sovereign fund, dan inovasi teknologi — dipimpin oleh dewan pakar 46 lintas bidang dengan 150+ tahun pengalaman."
        />

        {/* Leadership — animate-border-flow + icon-bounce + orb-drift + glow */}
        <div className="mt-16">
          <h3 className="font-display text-center text-sm font-bold uppercase tracking-widest text-gold-dark mb-6">
            Dewan Kepemimpinan
          </h3>
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {ORG_STRUCTURE.leadership.map((role, i) => (
              <motion.div
                key={role.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl bg-navy-accent p-6 text-center gold-border-glow animate-border-flow glow-on-hover executive-card overflow-hidden"
              >
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-gold/20 blur-2xl animate-orb-drift group-hover:bg-gold/30 transition-colors duration-500" />
                <div className="relative">
                  <div className="icon-bounce-hover">
                    <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy-deep mb-3 shadow-lg shadow-gold/20 group-hover:shadow-gold/50 group-hover:shadow-xl transition-all duration-300 icon-bounce-target">
                      <Icon name={role.icon} className="h-7 w-7" />
                    </div>
                  </div>
                  <h4 className="font-display font-bold text-white text-base">{role.role}</h4>
                  <p className="text-xs text-gold font-medium mt-0.5">{role.title}</p>
                  <p className="text-xs text-white/70 mt-2 leading-relaxed">{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connector — draw animation (scaleY 0 → 1) */}
        <div className="flex justify-center my-8">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="h-12 w-px bg-gradient-to-b from-gold/50 to-gold/10"
          />
        </div>

        {/* C-Suite — executive-card + gradient-overlay-gold + glow-on-hover + icon transition + C-Level pulse */}
        <div className="mt-4">
          <h3 className="font-display text-center text-sm font-bold uppercase tracking-widest text-gold-dark mb-6">
            C-Suite Executives
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {ORG_STRUCTURE.cSuite.map((role, i) => (
              <motion.div
                key={role.abbr}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
                className="group relative rounded-xl border border-navy/10 bg-white p-4 executive-card glow-on-hover gradient-overlay-gold hover:border-gold/40 hover:shadow-lg hover:shadow-navy/5 overflow-hidden"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-navy/5 group-hover:bg-gradient-to-br group-hover:from-navy group-hover:to-navy-deep flex items-center justify-center text-navy group-hover:text-gold group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                    <Icon name={role.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-navy text-sm">{role.abbr}</span>
                      <span className="text-[9px] font-bold text-gold-dark bg-gold/15 px-1.5 py-0.5 rounded transition-all duration-300 group-hover:bg-gold/40 group-hover:shadow-sm group-hover:shadow-gold/50">
                        C-Level
                      </span>
                    </div>
                    <p className="text-[10px] text-text-secondary leading-snug mt-0.5">{role.role}</p>
                  </div>
                </div>
                <p className="text-[11px] text-text-muted mt-2 leading-relaxed">{role.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connector — draw animation (scaleY 0 → 1) */}
        <div className="flex justify-center my-8">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="h-12 w-px bg-gradient-to-b from-gold/50 to-gold/10"
          />
        </div>

        {/* Divisions — executive-card + tilt-hover + gradient-overlay-gold + icon scale 1.15 + number fade */}
        <div className="mt-4">
          <h3 className="font-display text-center text-sm font-bold uppercase tracking-widest text-gold-dark mb-6">
            Divisi Operasional
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ORG_STRUCTURE.divisions.map((div, i) => (
              <motion.div
                key={div.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
                className="group relative rounded-xl border border-navy/10 bg-white p-5 executive-card tilt-hover glow-on-hover gradient-overlay-gold hover:border-gold/40 hover:shadow-lg overflow-hidden"
              >
                <div className="absolute top-3 right-3 text-[10px] font-bold text-navy/20 tabular-nums transition-opacity duration-300 group-hover:opacity-30">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 border border-gold/25 flex items-center justify-center text-gold-dark mb-3 transition-transform duration-300 group-hover:scale-[1.15]">
                  <Icon name={div.icon} className="h-5.5 w-5.5" />
                </div>
                <h4 className="font-display font-bold text-navy text-sm leading-snug pr-6">{div.name}</h4>
                <p className="text-[11px] text-text-secondary mt-2 leading-relaxed">{div.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Governance note — executive-card + slide-up reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 rounded-2xl border border-navy/10 bg-surface-alt p-6 text-center executive-card glow-on-hover"
        >
          <p className="text-sm text-text-secondary leading-relaxed max-w-3xl mx-auto">
            <span className="font-semibold text-navy">Model tata kelola multi-stakeholder:</span>{" "}
            menggabungkan praktik terbaik DIFC Dubai, PIF Saudi Arabia, dan Temasek Singapore —
            dengan struktur PMO berjenjang dari pusat (1) → regional (7) → kabupaten/kota (514).
          </p>
        </motion.div>
      </div>
    </section>
  );
}
