"use client";

import { motion } from "framer-motion";
import { ORG_STRUCTURE } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

export function Organization() {
  return (
    <section id="organization" className="relative scroll-mt-nav py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-dots-gold opacity-30" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Struktur Organisasi"
          title="Tata Kelola"
          highlight="MEDINA CAPITAL Holding"
          description="Struktur organisasi berkelas dunia yang menggabungkan tata kelola pemerintahan, profesionalisme korporasi sovereign fund, dan inovasi teknologi — dipimpin oleh dewan pakar 46 lintas bidang dengan 150+ tahun pengalaman."
        />

        {/* Leadership */}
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
                className="relative rounded-2xl bg-sovereign-navy p-6 text-center gold-border-glow overflow-hidden"
              >
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-gold/15 blur-2xl" />
                <div className="relative">
                  <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy-deep mb-3 shadow-lg shadow-gold/20">
                    <Icon name={role.icon} className="h-7 w-7" />
                  </div>
                  <h4 className="font-display font-bold text-white text-base">{role.role}</h4>
                  <p className="text-xs text-gold/80 font-medium mt-0.5">{role.title}</p>
                  <p className="text-xs text-white/55 mt-2 leading-relaxed">{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center my-8">
          <div className="h-12 w-px bg-gradient-to-b from-gold/40 to-gold/10" />
        </div>

        {/* C-Suite */}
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
                className="group rounded-xl border border-navy/10 bg-card p-4 hover:border-gold/40 hover:shadow-lg hover:shadow-navy/5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-navy/5 group-hover:bg-gradient-to-br group-hover:from-navy group-hover:to-navy-deep flex items-center justify-center text-navy group-hover:text-gold transition-all flex-shrink-0">
                    <Icon name={role.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-navy text-sm">{role.abbr}</span>
                      <span className="text-[9px] font-bold text-gold-dark bg-gold/10 px-1.5 py-0.5 rounded">
                        C-Level
                      </span>
                    </div>
                    <p className="text-[10px] text-navy/60 leading-snug mt-0.5">{role.role}</p>
                  </div>
                </div>
                <p className="text-[11px] text-navy/50 mt-2 leading-relaxed">{role.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center my-8">
          <div className="h-12 w-px bg-gradient-to-b from-gold/40 to-gold/10" />
        </div>

        {/* Divisions */}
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
                className="group relative rounded-xl border border-navy/10 bg-gradient-to-br from-card to-secondary/30 p-5 hover:border-gold/40 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="absolute top-3 right-3 text-[10px] font-bold text-navy/20 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 border border-gold/20 flex items-center justify-center text-gold-dark mb-3 group-hover:scale-110 transition-transform">
                  <Icon name={div.icon} className="h-5.5 w-5.5" />
                </div>
                <h4 className="font-display font-bold text-navy text-sm leading-snug pr-6">{div.name}</h4>
                <p className="text-[11px] text-navy/55 mt-2 leading-relaxed">{div.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Governance note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 rounded-2xl border border-navy/10 bg-secondary/40 p-6 text-center"
        >
          <p className="text-sm text-navy/65 leading-relaxed max-w-3xl mx-auto">
            <span className="font-semibold text-navy">Model tata kelola multi-stakeholder:</span>{" "}
            menggabungkan praktik terbaik DIFC Dubai, PIF Saudi Arabia, dan Temasek Singapore —
            dengan struktur PMO berjenjang dari pusat (1) → regional (7) → kabupaten/kota (514).
          </p>
        </motion.div>
      </div>
    </section>
  );
}
