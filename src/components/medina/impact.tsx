"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { KEY_METRICS, IMPACT_OUTCOMES } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 2000,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) raf = requestAnimationFrame(step);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section id="impact" className="relative scroll-mt-nav py-24 md:py-32 bg-sovereign-navy overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
      <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-digital/10 blur-[120px]" />
      <div className="absolute bottom-1/3 -right-32 h-96 w-96 rounded-full bg-gold/8 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dampak Nasional"
          title="Angka yang Mentransformasi"
          highlight="Sebuah Bangsa"
          description="Dari investasi strategis hingga dampak ekonomi, dari jangkauan layanan hingga peringkat global — setiap metrik adalah komitmen nyata bagi rakyat Indonesia."
          variant="dark"
        />

        {/* Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {KEY_METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
              className="group relative rounded-2xl glass-navy p-5 gold-border-glow hover:gold-border-glow-strong transition-all overflow-hidden"
            >
              <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gold/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                    <Icon name={metric.icon} className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gold/50 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold gold-shimmer leading-none">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="mt-2 text-sm font-semibold text-white/90">{metric.label}</div>
                <div className="text-xs text-white/50 mt-0.5">{metric.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Outcomes highlight */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="font-display text-center text-2xl sm:text-3xl font-bold text-white mb-10"
          >
            Outcome Nasional <span className="gold-shimmer">2030</span>
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {IMPACT_OUTCOMES.map((outcome, i) => (
              <motion.div
                key={outcome.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center rounded-2xl border border-gold/20 bg-navy-deep/40 p-6 hover:border-gold/50 transition-all"
              >
                <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-navy-deep mb-3">
                  <Icon name={outcome.icon} className="h-6 w-6" />
                </div>
                <div className="font-display text-3xl sm:text-4xl font-bold gold-shimmer">{outcome.metric}</div>
                <div className="mt-2 text-sm font-semibold text-white/90 leading-snug">{outcome.label}</div>
                <div className="text-xs text-white/50 mt-1">{outcome.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
