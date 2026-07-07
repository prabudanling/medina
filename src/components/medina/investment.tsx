"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TrendingUp, ArrowRight } from "lucide-react";
import { INVESTMENT } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

/** Animated count-up for percentage values — eases out and pops on completion */
function AnimatedPercent({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf: number;
    const duration = 1100;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDone(true);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={done ? "animate-number-pop" : ""}>
      {display}%
    </span>
  );
}

export function Investment() {
  return (
    <section id="investment" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-light overflow-hidden">
      <div className="absolute inset-0 bg-grid-gold opacity-40" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Investment Thesis"
          title="Peluang Investasi Digital"
          highlight="Terbesar di ASEAN"
          description="Pasar teknologi pemerintahan Indonesia tumbuh dari USD 8B (2025) menuju USD 25B (2035), CAGR 12%. MEDINA CAPITAL adalah gerbang investasi ke ekosistem digital terbesar di ASEAN — 280 juta penduduk, 514 kab/kota, 65 juta UMKM."
        />

        {/* Key financial highlights */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Investasi Total", value: INVESTMENT.totalInvestment, sub: INVESTMENT.period, highlight: true },
            { label: "Dampak Ekonomi", value: INVESTMENT.economicImpact, sub: "2030 projection", highlight: false },
            { label: "Cost Savings Pemerintah", value: INVESTMENT.costSavings, sub: "Mulai 2030", highlight: false },
            { label: "Pasar Teknologi Gov", value: INVESTMENT.marketSize, sub: `${INVESTMENT.marketGrowth} · ${INVESTMENT.marketYear}`, highlight: false },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-2xl p-6 executive-card glow-on-hover ${
                stat.highlight
                  ? "bg-navy-accent text-center md:text-left border border-gold/30"
                  : "border border-navy/10 bg-white shadow-sm text-center md:text-left"
              }`}
            >
              {stat.highlight ? (
                <>
                  {/* Animated gold border flow + floating background orb */}
                  <div className="absolute inset-0 rounded-2xl animate-border-flow pointer-events-none" />
                  <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gold/25 blur-3xl animate-orb-drift pointer-events-none" />
                  <div className="absolute inset-0 bg-grid-gold opacity-15 pointer-events-none" />
                </>
              ) : null}
              <div className={`relative text-xs uppercase tracking-wider font-bold mb-2 ${stat.highlight ? "text-gold" : "text-text-muted"}`}>
                {stat.label}
              </div>
              <div
                className={`relative font-display text-2xl sm:text-3xl font-bold animate-number-pop ${stat.highlight ? "gold-shimmer" : "text-navy"}`}
              >
                {stat.value}
              </div>
              <div className={`relative text-xs mt-1 ${stat.highlight ? "text-white/70" : "text-text-muted"}`}>{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Investment thesis cards */}
        <div className="mt-16">
          <h3 className="font-display text-center text-xl font-bold text-navy mb-8">
            Mengapa Berinvestasi di <span className="gold-shimmer animate-text-gradient">MEDINA CAPITAL</span>?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INVESTMENT.thesis.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 executive-card tilt-hover glow-on-hover gradient-overlay-gold hover:border-gold/40"
              >
                <div className="relative z-10 icon-bounce-hover inline-block mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center text-gold icon-bounce-target group-hover:scale-110 transition-transform shadow-md shadow-navy/20 group-hover:shadow-gold/50">
                    <Icon name={point.icon} className="h-6 w-6" />
                  </div>
                </div>
                <h4 className="relative z-10 font-display font-bold text-navy text-base leading-tight">{point.title}</h4>
                <p className="relative z-10 text-sm text-text-secondary mt-2 leading-relaxed">{point.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Revenue model & Allocation */}
        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          {/* Revenue Model */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-sm executive-card glow-on-hover"
          >
            <h3 className="font-display font-bold text-navy text-lg mb-1">Model Pendapatan</h3>
            <p className="text-xs text-text-muted mb-6">Revenue streams diversifikasi</p>
            <div className="space-y-4">
              {INVESTMENT.revenueModel.map((rev, i) => (
                <div key={rev.source}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-navy">{rev.source}</span>
                    <span className="font-display font-bold text-gold-dark text-sm">
                      <AnimatedPercent value={rev.percent} />
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-navy/8 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${rev.percent}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.9, delay: i * 0.12, type: "spring", bounce: 0.25 }}
                      className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold"
                    />
                  </div>
                  <p className="text-[11px] text-text-muted mt-1">{rev.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Resource Allocation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 sm:p-8 shadow-sm executive-card glow-on-hover"
          >
            <h3 className="font-display font-bold text-navy text-lg mb-1">Alokasi Sumber Daya</h3>
            <p className="text-xs text-text-muted mb-6">Distribusi investasi 2026–2035</p>
            {/* Stacked bar — segments grow in sequentially with stagger */}
            <div className="flex h-4 w-full rounded-full overflow-hidden mb-5 border border-navy/10">
              {INVESTMENT.allocation.map((alloc, i) => (
                <motion.div
                  key={alloc.category}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${alloc.percent}%` }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
                  className="h-full border-r border-white/20 last:border-r-0"
                  style={{
                    background: `linear-gradient(90deg, ${["#0A2463", "#1E50BC", "#8B6914", "#047857", "#B45309", "#6B7280"][i]}, ${["#1B3B8C", "#4A78D1", "#B8860B", "#10B981", "#D97706", "#9CA3AF"][i]})`,
                  }}
                />
              ))}
            </div>
            {/* Legend items stagger reveal */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {INVESTMENT.allocation.map((alloc, i) => (
                <motion.div
                  key={alloc.category}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-2"
                >
                  <div
                    className="h-3 w-3 rounded-sm flex-shrink-0"
                    style={{ background: ["#0A2463", "#1E50BC", "#8B6914", "#047857", "#B45309", "#6B7280"][i] }}
                  />
                  <span className="text-xs text-text-secondary flex-1 truncate">{alloc.category}</span>
                  <span className="text-xs font-bold text-navy tabular-nums">{alloc.percent}%</span>
                </motion.div>
              ))}
            </div>
            {/* Unit economics — scale up on hover */}
            <div className="mt-6 pt-5 border-t border-navy/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">Unit Economics</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Cost per Citizen", value: INVESTMENT.unitEconomics.costPerCitizen, sub: `↓ dari ${INVESTMENT.unitEconomics.costPerCitizenNow}`, span: 1 },
                  { label: "EBITDA Target", value: INVESTMENT.unitEconomics.ebitdaTarget, sub: "", span: 1 },
                  { label: "Payback Period", value: INVESTMENT.unitEconomics.paybackPeriod, sub: "", span: 2 },
                ].map((u, i) => (
                  <motion.div
                    key={u.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className={`group/unit rounded-lg bg-surface-alt p-3 executive-card hover:scale-[1.03] transition-transform ${u.span === 2 ? "col-span-2" : ""}`}
                  >
                    <div className="text-[10px] text-text-muted font-medium">{u.label}</div>
                    <div className="font-display font-bold text-navy text-sm">{u.value}</div>
                    {u.sub && <div className="text-[10px] text-emerald-600 mt-0.5 font-semibold">{u.sub}</div>}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners — Navy accent card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 relative rounded-2xl bg-navy-accent p-8 text-center overflow-hidden"
        >
          {/* Animated gold border flow */}
          <div className="absolute inset-0 rounded-2xl animate-border-flow pointer-events-none" />
          {/* Floating background orbs */}
          <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl animate-orb-drift pointer-events-none" />
          <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-gold/10 blur-3xl animate-orb-drift pointer-events-none" style={{ animationDelay: "3s" }} />
          <div className="absolute inset-0 bg-grid-gold opacity-15 pointer-events-none" />
          <div className="relative">
            <h3 className="font-display font-bold text-white text-lg mb-2">Mitra Strategis Ekosistem</h3>
            <p className="text-white/70 text-sm mb-6">Kolaborasi multi-stakeholder untuk transformasi digital nasional</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {INVESTMENT.partners.map((partner, i) => (
                <motion.span
                  key={partner}
                  initial={{ opacity: 0, scale: 0.5, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06, type: "spring", bounce: 0.45 }}
                  className="rounded-full border border-gold/30 bg-white/5 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-gold"
                >
                  {partner}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/40 px-4 py-1.5 text-sm font-bold text-gold-dark mb-4">
            <TrendingUp className="h-4 w-4" />
            <span className="gold-shimmer animate-text-gradient">Investor Relations</span>
          </div>
          <p className="text-text-secondary text-lg font-display max-w-2xl">
            <span className="underline-grow inline-block">
              Bergabunglah dengan sovereign fund, venture capital, dan investor global lainnya
              dalam peluang investasi digital terbesar di Asia Tenggara.
            </span>
          </p>
          <button
            onClick={() => document.querySelector("#partnership")?.scrollIntoView({ behavior: "smooth" })}
            className="shine-on-hover group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-navy-deep px-8 py-3.5 text-base font-semibold text-gold shadow-xl shadow-navy/20 hover:shadow-navy/40 transition-all hover:scale-105"
          >
            <span className="relative z-10 underline-grow">Hubungi Investor Relations</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
