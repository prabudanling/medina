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
    <footer className="relative bg-surface-alt border-t border-gold/30">
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <MedinaLogo size={44} variant="navy" />
            <p className="mt-4 text-sm text-text-secondary leading-relaxed max-w-md">
              {MEDINA_BRAND.vision}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-bold text-gold-dark">
              <Sparkles className="h-3.5 w-3.5" />
              Master Document 165 PGA · {MEDINA_BRAND.version} · {MEDINA_BRAND.date}
            </div>
            <div className="mt-4 text-xs text-text-muted">
              Disusun oleh Dewan Pakar 46 lintas bidang · 150+ tahun pengalaman gabungan
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-navy text-sm uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-text-secondary hover:text-gold-dark transition-colors text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Info */}
          <div>
            <h4 className="font-display font-bold text-navy text-sm uppercase tracking-wider mb-4">
              Ekosistem
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>20 Domain Strategis</li>
              <li>165 Dokumen PGA</li>
              <li>514 Kabupaten/Kota</li>
              <li>280 Juta Pengguna INA GOV</li>
              <li>Rp2.000+ Triliun Investasi</li>
            </ul>
            <button
              onClick={() => handleNav("#partnership")}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-navy to-navy-deep px-4 py-2 text-xs font-semibold text-gold hover:scale-105 transition-transform"
            >
              Bergabung Sekarang
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-navy/15 to-transparent" />

        {/* Tagline + hashtag */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-display text-base sm:text-lg font-bold text-navy">
              {MEDINA_BRAND.tagline}
            </p>
            <p className="text-sm text-gold-dark mt-1 font-bold">{MEDINA_BRAND.hashtag}</p>
          </div>
          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-4 py-2 text-xs font-bold text-navy hover:bg-navy hover:text-gold transition-colors"
          >
            Kembali ke Atas
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <p>© 2026 MEDINA CAPITAL — Masyarakat Ekosistem Digital Nasional. All rights reserved.</p>
          <p>Grand Design Ekosistem Digital Nasional Indonesia · Status Final</p>
        </div>
      </div>
    </footer>
  );
}
