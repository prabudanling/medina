"use client";

import { motion } from "framer-motion";
import { STAKEHOLDERS, PRINCIPLES, FUNDING_MODEL } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

export function Stakeholders() {
  return (
    <section id="stakeholders" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      <div className="absolute inset-0 bg-dots-navy opacity-40" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Ekosistem Stakeholder"
          title="Kolaborasi Multi-Pihak"
          highlight="Gotong Royong Digital"
          description="Enam pilar stakeholder bergandengan tangan dalam semangat gotong royong digital — pemerintah, swasta, akademisi, masyarakat, investor global, dan media teknologi."
        />

        {/* Stakeholders grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STAKEHOLDERS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group text-center rounded-2xl border border-navy/10 bg-white p-5 hover:border-gold/40 hover:shadow-lg transition-all"
            >
              <div className="mx-auto h-14 w-14 rounded-2xl bg-navy/5 group-hover:bg-gradient-to-br group-hover:from-navy group-hover:to-navy-deep flex items-center justify-center text-navy group-hover:text-gold transition-all mb-3">
                <Icon name={s.icon} className="h-7 w-7" />
              </div>
              <h3 className="font-display font-bold text-navy text-sm leading-tight">{s.name}</h3>
              <p className="text-[11px] text-text-secondary mt-1.5 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Principles & Funding side by side */}
        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          {/* Implementation Principles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-navy/8 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy mb-4">
              Prinsip Pelaksanaan
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-6">5 Prinsip Pelaksanaan</h3>
            <div className="space-y-4">
              {PRINCIPLES.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-gradient-to-br from-gold/15 to-gold/5 border border-gold/25 flex items-center justify-center text-gold-dark">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-navy text-sm">{p.name}</h4>
                    <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Funding Model */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-dark mb-4">
              Model Pendanaan
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-6">6 Sumber Pendanaan Berkelanjutan</h3>
            <div className="grid grid-cols-2 gap-3">
              {FUNDING_MODEL.map((f, i) => (
                <motion.div
                  key={f.source}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-xl border border-navy/8 bg-surface-alt p-4 hover:border-gold/30 transition-colors"
                >
                  <div className="h-9 w-9 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-2">
                    <Icon name={f.icon} className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="font-semibold text-navy text-xs leading-tight">{f.source}</h4>
                  <p className="text-[10px] text-text-secondary mt-1 leading-snug">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sovereign slogan — Navy accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 text-center"
        >
          <div className="inline-block rounded-3xl bg-navy-accent px-10 py-8 gold-border-glow-strong overflow-hidden relative">
            <div className="absolute inset-0 bg-grid-gold opacity-15" />
            <div className="relative">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                Satu Ekosistem · Satu Data ·{" "}
                <span className="gold-shimmer">Satu Portal</span> · Satu Indonesia Digital
              </div>
              <div className="mt-3 text-sm font-bold text-gold uppercase tracking-widest">
                #IndonesiaDigitalMaju
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
