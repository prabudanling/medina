"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { ROADMAP, ROADMAP_PHASES_SHORT } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const PHASE_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-300", dot: "bg-emerald-500" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-300", dot: "bg-amber-500" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-300", dot: "bg-violet-500" },
};

export function Roadmap() {
  const [view, setView] = useState<"timeline" | "phases">("timeline");

  return (
    <section id="roadmap" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px] animate-orb-drift" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Roadmap Transformasi"
          title="Dari Fondasi ke"
          highlight="Regional Digital Leader"
          description="Visi inter-temporal 2026–2035: dari pembentukan legal-formasi, integrasi inti, ekspansi nasional, akselerasi, hingga pencapaian visi Indonesia Top 10 E-Government Index 2030 dan menjadi regional digital leader Asia."
        />

        {/* View toggle */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-navy/15 bg-white p-1 shadow-sm relative">
            {/* Sliding indicator */}
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute top-1 bottom-1 rounded-full bg-gradient-to-r from-navy to-navy-deep shadow-md"
              style={{
                left: view === "timeline" ? "0.25rem" : "calc(50% + 0.125rem)",
                right: view === "timeline" ? "calc(50% + 0.125rem)" : "0.25rem",
              }}
            />
            <button
              onClick={() => setView("timeline")}
              className={cn(
                "relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                view === "timeline" ? "text-white shine-on-hover" : "text-navy/60 hover:text-navy"
              )}
            >
              <span className="relative z-10">Timeline 2026–2035</span>
            </button>
            <button
              onClick={() => setView("phases")}
              className={cn(
                "relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                view === "phases" ? "text-white shine-on-hover" : "text-navy/60 hover:text-navy"
              )}
            >
              <span className="relative z-10">Fase Eksekusi 24 Bulan</span>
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
                {/* Vertical line — draw animation */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  style={{ transformOrigin: "top" }}
                  className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold/30 to-gold/10 md:-translate-x-px"
                />

                <div className="space-y-8">
                  {ROADMAP.map((item, i) => (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                      className={cn(
                        "relative pl-12 md:pl-0",
                        "md:w-1/2",
                        i % 2 === 0 ? "md:pr-12 md:text-right md:ml-0" : "md:pl-12 md:ml-auto"
                      )}
                    >
                      {/* Dot on timeline — pulse ring + stagger pop-in */}
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.4, delay: 0.3 + i * 0.1, type: "spring", bounce: 0.5 }}
                        className={cn(
                          "absolute top-6 h-4 w-4 rounded-full border-2 border-gold bg-white z-10 left-2 md:left-auto animate-pulse-ring text-gold",
                          i % 2 === 0 ? "md:-right-2 md:translate-x-full" : "md:-left-2 md:-translate-x-full"
                        )}
                      >
                        <div className="absolute inset-0.5 rounded-full bg-gold-dark animate-dot-blink" />
                      </motion.div>

                      {/* Card */}
                      <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm executive-card glow-on-hover gradient-overlay-gold border border-navy/10">
                        <div className={cn("relative z-10 flex items-center gap-3 mb-3", i % 2 === 0 && "md:flex-row-reverse")}>
                          <motion.span
                            whileHover={{ scale: 1.15 }}
                            transition={{ type: "spring", stiffness: 400, damping: 12 }}
                            className="font-display text-3xl font-bold gold-shimmer animate-text-gradient cursor-default"
                          >
                            {item.year}
                          </motion.span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-dark animate-dot-blink" />
                            {item.phase}
                          </span>
                        </div>
                        <h3 className="relative z-10 font-display font-bold text-navy text-lg leading-tight">{item.title}</h3>
                        <p className="relative z-10 text-sm text-text-secondary mt-2 leading-relaxed">{item.desc}</p>

                        {/* Milestones — stagger with docIdx * 0.05, CheckCircle2 pops with scale */}
                        <div className={cn("relative z-10 mt-4 space-y-1.5", i % 2 === 0 && "md:text-left")}>
                          {item.milestones.map((m, mi) => (
                            <motion.div
                              key={mi}
                              initial={{ opacity: 0, x: i % 2 === 0 ? 10 : -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, margin: "-60px" }}
                              transition={{ duration: 0.4, delay: mi * 0.05 }}
                              className={cn("flex items-start gap-2 text-xs text-text-secondary", i % 2 === 0 && "md:flex-row-reverse md:text-right")}
                            >
                              <motion.span
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.35, delay: mi * 0.05 + 0.1, type: "spring", bounce: 0.55 }}
                                className="flex-shrink-0 mt-0.5"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 text-gold-dark" />
                              </motion.span>
                              <span>{m}</span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Target */}
                        <div className={cn("relative z-10 mt-4 pt-4 border-t border-navy/10 flex items-center gap-2", i % 2 === 0 && "md:flex-row-reverse")}>
                          <span className="text-[10px] uppercase tracking-wider text-text-muted font-semibold">Target:</span>
                          <span className="text-sm font-bold text-gold-dark">{item.target}</span>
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
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" }}
                    className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm executive-card tilt-hover glow-on-hover border border-navy/10"
                  >
                    <div className={cn("relative z-10 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold border animate-pulse-ring", colors.bg, colors.text, colors.border)}>
                      <span className={cn("h-1.5 w-1.5 rounded-full animate-dot-blink", colors.dot)} />
                      <Calendar className="h-3.5 w-3.5" />
                      {phase.period}
                    </div>
                    <h3 className="relative z-10 font-display font-bold text-navy text-lg mt-3">{phase.title}</h3>
                    <p className="relative z-10 text-xs text-gold-dark font-bold mt-0.5">{phase.phase}</p>

                    <div className="relative z-10 mt-4 space-y-2">
                      {phase.items.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                          className="flex items-start gap-2"
                        >
                          <div className={cn("mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 animate-dot-blink", colors.dot)} />
                          <span className="text-xs text-text-secondary leading-relaxed">{item}</span>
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
          <p className="text-text-secondary text-sm italic font-display max-w-2xl mx-auto">
            &ldquo;2026 fondasi, 2027 integrasi inti, 2028 300 kab/kota, 2029 400 kab/kota,
            2030 514 + Top 10 E-Government, 2035 regional digital leader.&rdquo;
          </p>
          <button
            onClick={() => document.querySelector("#investment")?.scrollIntoView({ behavior: "smooth" })}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-gold-dark transition-colors"
          >
            <span className="underline-grow">Peluang Investasi Rp2.000+ Triliun</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
