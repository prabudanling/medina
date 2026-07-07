"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { ROADMAP, ROADMAP_PHASES_SHORT } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const PHASE_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600", border: "border-emerald-500/30", dot: "bg-emerald-500" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600", border: "border-amber-500/30", dot: "bg-amber-500" },
  violet: { bg: "bg-violet-500/10", text: "text-violet-600", border: "border-violet-500/30", dot: "bg-violet-500" },
};

export function Roadmap() {
  const [view, setView] = useState<"timeline" | "phases">("timeline");

  return (
    <section id="roadmap" className="relative scroll-mt-nav py-24 md:py-32 bg-sovereign-navy overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-gold/8 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Roadmap Transformasi"
          title="Dari Fondasi ke"
          highlight="Regional Digital Leader"
          description="Visi inter-temporal 2026–2035: dari pembentukan legal-formasi, integrasi inti, ekspansi nasional, akselerasi, hingga pencapaian visi Indonesia Top 10 E-Government Index 2030 dan menjadi regional digital leader Asia."
          variant="dark"
        />

        {/* View toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-gold/20 bg-navy-deep/40 p-1">
            <button
              onClick={() => setView("timeline")}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                view === "timeline" ? "bg-gradient-to-r from-gold to-gold-dark text-navy-deep" : "text-white/60 hover:text-white"
              )}
            >
              Timeline 2026–2035
            </button>
            <button
              onClick={() => setView("phases")}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                view === "phases" ? "bg-gradient-to-r from-gold to-gold-dark text-navy-deep" : "text-white/60 hover:text-white"
              )}
            >
              Fase Eksekusi 24 Bulan
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "timeline" ? (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-12"
            >
              {/* Timeline */}
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-gold/5 md:-translate-x-px" />

                <div className="space-y-8">
                  {ROADMAP.map((item, i) => (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "relative pl-12 md:pl-0",
                        "md:w-1/2",
                        i % 2 === 0 ? "md:pr-12 md:text-right md:ml-0" : "md:pl-12 md:ml-auto"
                      )}
                    >
                      {/* Dot on timeline */}
                      <div
                        className={cn(
                          "absolute top-6 h-4 w-4 rounded-full border-2 border-gold bg-navy-deep z-10 left-2 md:left-auto",
                          i % 2 === 0 ? "md:-right-2 md:translate-x-full" : "md:-left-2 md:-translate-x-full"
                        )}
                      >
                        <div className="absolute inset-0.5 rounded-full bg-gold animate-pulse" />
                      </div>

                      {/* Card */}
                      <div className="rounded-2xl glass-navy p-6 gold-border-glow hover:gold-border-glow-strong transition-all">
                        <div className={cn("flex items-center gap-3 mb-3", i % 2 === 0 && "md:flex-row-reverse")}>
                          <span className="font-display text-3xl font-bold gold-shimmer">{item.year}</span>
                          <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                            {item.phase}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-white text-lg leading-tight">{item.title}</h3>
                        <p className="text-sm text-white/65 mt-2 leading-relaxed">{item.desc}</p>

                        {/* Milestones */}
                        <div className={cn("mt-4 space-y-1.5", i % 2 === 0 && "md:text-left")}>
                          {item.milestones.map((m, mi) => (
                            <div key={mi} className={cn("flex items-start gap-2 text-xs text-white/70", i % 2 === 0 && "md:flex-row-reverse md:text-right")}>
                              <CheckCircle2 className="h-3.5 w-3.5 text-gold flex-shrink-0 mt-0.5" />
                              <span>{m}</span>
                            </div>
                          ))}
                        </div>

                        {/* Target */}
                        <div className={cn("mt-4 pt-4 border-t border-white/10 flex items-center gap-2", i % 2 === 0 && "md:flex-row-reverse")}>
                          <span className="text-[10px] uppercase tracking-wider text-white/40">Target:</span>
                          <span className="text-sm font-semibold text-gold">{item.target}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="phases"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-12 grid lg:grid-cols-3 gap-6"
            >
              {ROADMAP_PHASES_SHORT.map((phase, i) => {
                const colors = PHASE_COLORS[phase.color];
                return (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative rounded-2xl glass-navy p-6 gold-border-glow"
                  >
                    <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold", colors.bg, colors.text)}>
                      <Calendar className="h-3.5 w-3.5" />
                      {phase.period}
                    </div>
                    <h3 className="font-display font-bold text-white text-lg mt-3">{phase.title}</h3>
                    <p className="text-xs text-gold/70 font-semibold mt-0.5">{phase.phase}</p>

                    <div className="mt-4 space-y-2">
                      {phase.items.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-2"
                        >
                          <div className={cn("mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0", colors.dot)} />
                          <span className="text-xs text-white/75 leading-relaxed">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 text-center"
        >
          <p className="text-white/60 text-sm italic font-display max-w-2xl mx-auto">
            &ldquo;2026 fondasi, 2027 integrasi inti, 2028 300 kab/kota, 2029 400 kab/kota,
            2030 514 + Top 10 E-Government, 2035 regional digital leader.&rdquo;
          </p>
          <button
            onClick={() => document.querySelector("#investment")?.scrollIntoView({ behavior: "smooth" })}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light transition-colors"
          >
            Peluang Investasi Rp2.000+ Triliun
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
