"use client";

import { motion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import { MEDINA_BRAND, NAV_LINKS } from "@/lib/medina-data";
import { MedinaLogo } from "./medina-logo";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-navy-deep border-t border-gold/20">
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <MedinaLogo size={44} />
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-md">
              {MEDINA_BRAND.vision}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1.5 text-xs font-semibold text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Master Document 165 PGA · {MEDINA_BRAND.version} · {MEDINA_BRAND.date}
            </div>
            <div className="mt-4 text-xs text-white/40">
              Disusun oleh Dewan Pakar 46 lintas bidang · 150+ tahun pengalaman gabungan
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-gold text-sm uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-white/60 hover:text-gold transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Info */}
          <div>
            <h4 className="font-display font-bold text-gold text-sm uppercase tracking-wider mb-4">
              Ekosistem
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>20 Domain Strategis</li>
              <li>165 Dokumen PGA</li>
              <li>514 Kabupaten/Kota</li>
              <li>280 Juta Pengguna INA GOV</li>
              <li>Rp2.000+ Triliun Investasi</li>
            </ul>
            <button
              onClick={() => handleNav("#partnership")}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-dark px-4 py-2 text-xs font-semibold text-navy-deep hover:scale-105 transition-transform"
            >
              Bergabung Sekarang
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Tagline + hashtag */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-display text-base sm:text-lg font-semibold text-white">
              {MEDINA_BRAND.tagline}
            </p>
            <p className="text-sm text-gold/70 mt-1">{MEDINA_BRAND.hashtag}</p>
          </div>
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-xs font-semibold text-gold hover:bg-gold/10 transition-colors"
          >
            Kembali ke Atas
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© 2026 MEDINA CAPITAL — Masyarakat Ekosistem Digital Nasional. All rights reserved.</p>
          <p>Grand Design Ekosistem Digital Nasional Indonesia · Status Final</p>
        </div>
      </div>
    </footer>
  );
}
