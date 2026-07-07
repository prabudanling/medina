"use client";

import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import { INVESTMENT } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

export function Investment() {
  return (
    <section id="investment" className="relative scroll-mt-nav py-24 md:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-dots-gold opacity-30" />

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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-2xl p-6 ${
                stat.highlight
                  ? "bg-sovereign-navy gold-border-glow-strong text-center md:text-left"
                  : "border border-navy/10 bg-card text-center md:text-left"
              }`}
            >
              <div className={`text-xs uppercase tracking-wider font-semibold mb-2 ${stat.highlight ? "text-gold/70" : "text-navy/50"}`}>
                {stat.label}
              </div>
              <div className={`font-display text-2xl sm:text-3xl font-bold ${stat.highlight ? "gold-shimmer" : "text-navy"}`}>
                {stat.value}
              </div>
              <div className={`text-xs mt-1 ${stat.highlight ? "text-white/60" : "text-navy/50"}`}>{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Investment thesis cards */}
        <div className="mt-16">
          <h3 className="font-display text-center text-xl font-bold text-navy mb-8">
            Mengapa Berinvestasi di <span className="gold-shimmer">MEDINA CAPITAL</span>?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INVESTMENT.thesis.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group rounded-2xl border border-navy/10 bg-card p-6 hover:border-gold/40 hover:shadow-xl hover:shadow-navy/5 transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                  <Icon name={point.icon} className="h-6 w-6" />
                </div>
                <h4 className="font-display font-bold text-navy text-base leading-tight">{point.title}</h4>
                <p className="text-sm text-navy/60 mt-2 leading-relaxed">{point.desc}</p>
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
            className="rounded-2xl border border-navy/10 bg-card p-6 sm:p-8"
          >
            <h3 className="font-display font-bold text-navy text-lg mb-1">Model Pendapatan</h3>
            <p className="text-xs text-navy/55 mb-6">Revenue streams diversifikasi</p>
            <div className="space-y-4">
              {INVESTMENT.revenueModel.map((rev, i) => (
                <div key={rev.source}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-navy">{rev.source}</span>
                    <span className="font-display font-bold text-gold-dark text-sm">{rev.percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-navy/8 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${rev.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold"
                    />
                  </div>
                  <p className="text-[11px] text-navy/50 mt-1">{rev.desc}</p>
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
            className="rounded-2xl border border-navy/10 bg-card p-6 sm:p-8"
          >
            <h3 className="font-display font-bold text-navy text-lg mb-1">Alokasi Sumber Daya</h3>
            <p className="text-xs text-navy/55 mb-6">Distribusi investasi 2026–2035</p>
            {/* Stacked bar */}
            <div className="flex h-4 w-full rounded-full overflow-hidden mb-5">
              {INVESTMENT.allocation.map((alloc, i) => (
                <motion.div
                  key={alloc.category}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${alloc.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                  className="h-full border-r border-white/10 last:border-r-0"
                  style={{
                    background: `linear-gradient(90deg, ${["#0A2463", "#1E50BC", "#D4AF37", "#2E8B57", "#A8862A", "#5A6478"][i]}, ${["#1B3B8C", "#4A78D1", "#F0D77B", "#52B788", "#C9A227", "#7A8499"][i]})`,
                  }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {INVESTMENT.allocation.map((alloc, i) => (
                <div key={alloc.category} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-sm flex-shrink-0"
                    style={{ background: ["#0A2463", "#1E50BC", "#D4AF37", "#2E8B57", "#A8862A", "#5A6478"][i] }}
                  />
                  <span className="text-xs text-navy/70 flex-1 truncate">{alloc.category}</span>
                  <span className="text-xs font-bold text-navy tabular-nums">{alloc.percent}%</span>
                </div>
              ))}
            </div>
            {/* Unit economics */}
            <div className="mt-6 pt-5 border-t border-navy/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50 mb-3">Unit Economics</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <div className="text-[10px] text-navy/50">Cost per Citizen</div>
                  <div className="font-display font-bold text-navy text-sm">{INVESTMENT.unitEconomics.costPerCitizen}</div>
                  <div className="text-[10px] text-emerald-600 mt-0.5">↓ dari {INVESTMENT.unitEconomics.costPerCitizenNow}</div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3">
                  <div className="text-[10px] text-navy/50">EBITDA Target</div>
                  <div className="font-display font-bold text-navy text-sm">{INVESTMENT.unitEconomics.ebitdaTarget}</div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3 col-span-2">
                  <div className="text-[10px] text-navy/50">Payback Period</div>
                  <div className="font-display font-bold text-navy text-sm">{INVESTMENT.unitEconomics.paybackPeriod}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 rounded-2xl bg-sovereign-navy p-8 gold-border-glow text-center"
        >
          <h3 className="font-display font-bold text-white text-lg mb-2">Mitra Strategis Ekosistem</h3>
          <p className="text-white/60 text-sm mb-6">Kolaborasi multi-stakeholder untuk transformasi digital nasional</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {INVESTMENT.partners.map((partner, i) => (
              <motion.span
                key={partner}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-full border border-gold/20 bg-navy-deep/40 px-4 py-2 text-sm font-semibold text-gold/90"
              >
                {partner}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold/15 to-gold/5 border border-gold/30 px-4 py-1.5 text-sm font-semibold text-gold-dark mb-4">
            <TrendingUp className="h-4 w-4" />
            Investor Relations
          </div>
          <p className="text-navy/70 text-lg font-display max-w-2xl">
            Bergabunglah dengan sovereign fund, venture capital, dan investor global lainnya
            dalam peluang investasi digital terbesar di Asia Tenggara.
          </p>
          <button
            onClick={() => document.querySelector("#partnership")?.scrollIntoView({ behavior: "smooth" })}
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-navy-deep px-8 py-3.5 text-base font-semibold text-gold shadow-xl shadow-navy/20 hover:shadow-navy/40 transition-all hover:scale-105"
          >
            Hubungi Investor Relations
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
