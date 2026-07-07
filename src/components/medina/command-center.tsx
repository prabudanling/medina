"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, TrendingUp, TrendingDown, Shield, Zap } from "lucide-react";
import { COMMAND_CENTER_METRICS, SYSTEM_HEALTH } from "@/lib/medina-global";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

function LiveCounter({
  value,
  format,
  duration = 2500,
}: {
  value: number;
  format: string;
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

  const formatValue = (val: number) => {
    if (format === "compact") {
      if (val >= 1000000) return (val / 1000000).toFixed(1) + "M";
      if (val >= 1000) return (val / 1000).toFixed(1) + "K";
      return val.toLocaleString("id-ID");
    }
    if (format === "triliun") return val.toLocaleString("id-ID");
    return val.toLocaleString("id-ID");
  };

  return <span ref={ref} className="tabular-nums">{formatValue(display)}</span>;
}

const COLOR_MAP: Record<string, { text: string; bg: string; icon: string }> = {
  navy: { text: "text-navy", bg: "bg-navy/8", icon: "bg-navy text-gold" },
  gold: { text: "text-gold-dark", bg: "bg-gold/12", icon: "bg-gradient-to-br from-gold to-gold-dark text-navy-deep" },
  emerald: { text: "text-emerald-700", bg: "bg-emerald-50", icon: "bg-emerald-600 text-white" },
  digital: { text: "text-digital", bg: "bg-digital/10", icon: "bg-digital text-white" },
  red: { text: "text-red-600", bg: "bg-red-50", icon: "bg-red-600 text-white" },
};

export function CommandCenter() {
  // Fix hydration: initialize time to null, only set on client after mount
  // Server renders placeholder, client sets real time in useEffect
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    // Live clock: legitimate use of setState in effect for real-time updates
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(new Date());
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="command-center" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-navy/8 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="National Command Center"
          title="Pusat Komando Digital"
          highlight="Real-time Nasional"
          description="Dashboard real-time ekosistem MEDINA CAPITAL — terinspirasi Singapore Smart Nation & Dubai National Command Center. Monitoring KPI transformasi digital 514 kabupaten/kota dalam satu layar."
        />

        {/* Live indicator */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-navy text-white px-5 py-2 shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-semibold">LIVE · Update setiap detik</span>
            <span className="text-xs text-gold font-mono tabular-nums" suppressHydrationWarning>
              {time ? time.toLocaleTimeString("id-ID", { hour12: false }) : "--:--:--"}
            </span>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {COMMAND_CENTER_METRICS.map((metric, i) => {
            const colors = COLOR_MAP[metric.color];
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl bg-white p-5 executive-card glow-on-hover gradient-overlay-gold overflow-hidden border border-navy/10 shadow-sm"
              >
                {/* Pulse indicator */}
                <motion.div
                  className="absolute top-3 right-3 h-2 w-2 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                />
                <div className={`h-10 w-10 rounded-lg ${colors.icon} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon name={metric.icon} className="h-5 w-5" />
                </div>
                <div className={`font-display text-2xl sm:text-3xl font-bold ${colors.text} leading-none`}>
                  <LiveCounter value={metric.value} format={metric.format} />
                  {metric.suffix}
                </div>
                <div className="mt-2 text-sm font-semibold text-text-secondary">{metric.label}</div>
                <div className="flex items-center gap-1 mt-1 text-[11px]">
                  <TrendingUp className="h-3 w-3 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">{metric.trend}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* System Health Status */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 rounded-2xl bg-white border border-navy/10 p-6 sm:p-8 shadow-sm executive-card glow-on-hover"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-navy flex items-center justify-center text-gold">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-navy text-lg">System Health Status</h3>
                <p className="text-xs text-text-muted">Real-time monitoring · 6 critical systems</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-emerald-700">All Systems Operational</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SYSTEM_HEALTH.map((sys, i) => (
              <motion.div
                key={sys.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="group flex items-center justify-between rounded-xl border border-navy/8 bg-surface-alt p-4 hover:border-emerald-300 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <div className="absolute inset-0 h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy truncate">{sys.name}</div>
                    <div className="text-[10px] text-text-muted">Latency: {sys.latency}</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display font-bold text-emerald-700 text-sm">{sys.uptime}%</div>
                  <div className="text-[9px] text-text-muted uppercase tracking-wider">uptime</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-text-muted italic">
            <Shield className="inline h-3 w-3 mr-1" />
            Data ilustratif · Dashboard produksi real-time akan diintegrasikan via National Data Exchange (PGA-027)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
