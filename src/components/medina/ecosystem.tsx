"use client";

import { motion } from "framer-motion";
import { ArrowRight, Smartphone } from "lucide-react";
import { ECOSYSTEM_PILLARS } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";

const INA_SERVICES = [
  "Kependudukan", "Perizinan", "Pajak", "Kesehatan",
  "Pendidikan", "Pekerjaan", "Keuangan", "Transportasi",
  "Sosial", "Kebudayaan", "Pariwisata", "Pemberdayaan",
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="relative scroll-mt-nav py-24 md:py-32 bg-sovereign-navy overflow-hidden">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gold/8 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-digital/10 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Arsitektur Ekosistem Digital"
          title="Fondasi Transformasi"
          highlight="Digital Nasional"
          description="Tujuh pilar teknologi inti yang membentuk tulang punggung ekosistem digital berdaulat Indonesia — dari identitas digital hingga AI Government."
          variant="dark"
        />

        {/* Pillars Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ECOSYSTEM_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative rounded-2xl glass-navy p-6 gold-border-glow hover:gold-border-glow-strong transition-all overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-gold/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                    <Icon name={pillar.icon} className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-display font-bold text-gold/15 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">{pillar.name}</h3>
                <p className="text-xs text-gold/70 font-medium mt-0.5">{pillar.fullName}</p>
                <p className="mt-3 text-sm text-white/65 leading-relaxed">{pillar.desc}</p>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-white/40">Target</span>
                    <span className="text-xs font-semibold text-gold">{pillar.metric}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* INA GOV Super App Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Left: Description */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold mb-4">
              <Smartphone className="h-3.5 w-3.5" />
              INA GOV Super App
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              Satu Pintu — Satu Akun —{" "}
              <span className="gold-shimmer">Semua Layanan Pemerintah</span>
            </h3>
            <p className="mt-4 text-white/70 leading-relaxed">
              INA GOV adalah super app nasional yang menyatukan seluruh layanan publik dalam satu
              platform. Tersedia sebagai mobile app, web portal, call center, dan chatbot AI —
              melayani 280 juta warga Indonesia dengan 99.9% uptime.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gold/20 bg-navy-deep/40 p-4">
                <div className="font-display text-2xl font-bold gold-shimmer">280Jt</div>
                <div className="text-xs text-white/60 mt-1">Pengguna aktif 2030</div>
              </div>
              <div className="rounded-xl border border-gold/20 bg-navy-deep/40 p-4">
                <div className="font-display text-2xl font-bold gold-shimmer">99.9%</div>
                <div className="text-xs text-white/60 mt-1">Uptime SLA</div>
              </div>
              <div className="rounded-xl border border-gold/20 bg-navy-deep/40 p-4">
                <div className="font-display text-2xl font-bold gold-shimmer">&lt;2s</div>
                <div className="text-xs text-white/60 mt-1">Response time</div>
              </div>
              <div className="rounded-xl border border-gold/20 bg-navy-deep/40 p-4">
                <div className="font-display text-2xl font-bold gold-shimmer">WCAG</div>
                <div className="text-xs text-white/60 mt-1">2.1 AA accessible</div>
              </div>
            </div>

            <button
              onClick={() => document.querySelector("#domains")?.scrollIntoView({ behavior: "smooth" })}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light transition-colors"
            >
              Lihat spesifikasi lengkap PGA-025
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right: Phone mockup */}
          <div className="order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              {/* Phone frame */}
              <div className="relative w-[280px] h-[560px] rounded-[3rem] border-4 border-gold/30 bg-navy-deep p-3 shadow-2xl shadow-gold/10">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 h-6 w-32 rounded-b-2xl bg-navy-deep border-x-4 border-b-4 border-gold/30 z-10" />
                <div className="h-full w-full rounded-[2.2rem] bg-gradient-to-b from-navy to-navy-deep overflow-hidden flex flex-col">
                  {/* App header */}
                  <div className="pt-10 px-4 pb-4 bg-gradient-to-b from-gold/10 to-transparent">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-gold/70 font-medium">Selamat datang</div>
                        <div className="text-white font-display font-bold text-sm">Warga Indonesia</div>
                      </div>
                      <div className="h-9 w-9 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold text-xs font-bold">
                        ID
                      </div>
                    </div>
                  </div>
                  {/* Search */}
                  <div className="px-4 pb-3">
                    <div className="rounded-lg bg-white/10 border border-white/10 px-3 py-2 text-xs text-white/40">
                      Cari layanan...
                    </div>
                  </div>
                  {/* Services grid */}
                  <div className="flex-1 px-4 overflow-hidden">
                    <div className="grid grid-cols-3 gap-2">
                      {INA_SERVICES.slice(0, 9).map((service, idx) => (
                        <motion.div
                          key={service}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          className="aspect-square rounded-xl bg-white/5 border border-gold/10 flex flex-col items-center justify-center text-center p-1.5 hover:bg-gold/10 transition-colors"
                        >
                          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center mb-1">
                            <div className="h-2.5 w-2.5 rounded-sm bg-gold" />
                          </div>
                          <span className="text-[8px] font-medium text-white/80 leading-tight">{service}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  {/* Bottom bar */}
                  <div className="px-4 py-3 border-t border-white/10 flex items-center justify-around">
                    {["Home", "Layanan", "Notif", "Profil"].map((tab, idx) => (
                      <div
                        key={tab}
                        className={`flex flex-col items-center gap-0.5 ${
                          idx === 0 ? "text-gold" : "text-white/40"
                        }`}
                      >
                        <div className="h-1 w-1 rounded-full bg-current" />
                        <span className="text-[8px] font-medium">{tab}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-4 rounded-[3.5rem] bg-gold/10 blur-2xl -z-10" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
