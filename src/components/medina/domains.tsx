"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Layers, FileText, X } from "lucide-react";
import { DOMAINS, type Domain } from "@/lib/medina-data";
import { SectionHeader } from "./section-header";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function DomainsExplorer() {
  const [search, setSearch] = useState("");
  const [expandedDomain, setExpandedDomain] = useState<number | null>(null);

  const filteredDomains = useMemo(() => {
    if (!search.trim()) return DOMAINS;
    const q = search.toLowerCase();
    return DOMAINS.map((d) => ({
      ...d,
      pgaDocs: d.pgaDocs.filter(
        (p) =>
          p.id.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.titleId.toLowerCase().includes(q) ||
          p.owner.toLowerCase().includes(q)
      ),
    })).filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.nameId.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.pgaDocs.length > 0
    );
  }, [search]);

  const totalDocs = DOMAINS.reduce((sum, d) => sum + d.pgaDocs.length, 0);

  return (
    <section id="domains" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-cream overflow-hidden">
      <div className="absolute inset-0 bg-dots-navy opacity-40" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="20 Domain × 165 PGA"
          title="Arsitektur Lengkap"
          highlight="Transformasi Digital"
          description="Dari identitas peradaban hingga sistem hukum, dari visi strategis hingga keamanan siber. 20 Domain strategis dijabarkan ke dalam 165 dokumen Policy, Governance & Architecture — masing-masing dengan tujuan, elemen kunci, owner, dan metrik keberhasilan terukur."
        />

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          <div className="flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2 shadow-sm">
            <Layers className="h-4 w-4 text-gold-dark" />
            <span className="font-display font-bold text-navy text-lg">20</span>
            <span className="text-sm text-text-secondary">Domain</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2 shadow-sm">
            <FileText className="h-4 w-4 text-gold-dark" />
            <span className="font-display font-bold text-navy text-lg">{totalDocs}</span>
            <span className="text-sm text-text-secondary">Dokumen PGA</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-5 py-2">
            <span className="text-gold-dark">●</span>
            <span className="text-sm font-semibold text-gold-dark">Status Final — Ready for Implementation</span>
          </div>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.1 }}
          className="mt-8 max-w-2xl mx-auto"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari domain, dokumen PGA, atau owner..."
              className="w-full rounded-full border border-navy/15 bg-white pl-12 pr-12 py-3.5 text-sm text-navy placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 shadow-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
          {search && (
            <p className="mt-3 text-center text-xs text-text-muted">
              Menampilkan {filteredDomains.length} domain ·{" "}
              {filteredDomains.reduce((s, d) => s + d.pgaDocs.length, 0)} dokumen PGA
            </p>
          )}
        </motion.div>

        {/* Domains grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDomains.map((domain, i) => (
            <DomainCard
              key={domain.number}
              domain={domain}
              index={i}
              isExpanded={expandedDomain === domain.number}
              onToggle={() =>
                setExpandedDomain(expandedDomain === domain.number ? null : domain.number)
              }
              searchQuery={search}
            />
          ))}
        </div>

        {filteredDomains.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-text-secondary">Tidak ada hasil untuk &ldquo;{search}&rdquo;</p>
            <button
              onClick={() => setSearch("")}
              className="mt-4 text-sm font-semibold text-gold-dark hover:underline"
            >
              Reset pencarian
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function DomainCard({
  domain,
  index,
  isExpanded,
  onToggle,
  searchQuery,
}: {
  domain: Domain;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  searchQuery: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
      className={cn(
        "group relative rounded-2xl border bg-white overflow-hidden transition-all shadow-sm",
        isExpanded
          ? "border-gold/50 shadow-2xl shadow-navy/10 sm:col-span-2 lg:col-span-3 xl:col-span-4"
          : "border-navy/10 hover:border-gold/40 hover:shadow-xl hover:shadow-navy/5"
      )}
    >
      {/* Card header */}
      <button onClick={onToggle} className="w-full text-left p-5">
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <div className={cn("h-14 w-14 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg", domain.color)}>
              <Icon name={domain.icon} className="h-7 w-7" />
            </div>
            <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-gold text-navy-deep text-[10px] font-bold flex items-center justify-center shadow-md">
              {domain.number}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-navy text-base leading-tight">
                {domain.name}
              </h3>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-text-muted transition-transform flex-shrink-0",
                  isExpanded && "rotate-180 text-gold-dark"
                )}
              />
            </div>
            <p className="text-xs text-text-secondary mt-0.5">{domain.nameId}</p>
            <p className="text-[11px] text-text-muted mt-2 leading-relaxed line-clamp-2">{domain.tagline}</p>
            <div className="mt-3 flex items-center gap-3 text-[10px]">
              <span className="rounded-full bg-navy/8 px-2 py-0.5 font-semibold text-navy">
                {domain.range}
              </span>
              <span className="rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-gold-dark">
                {domain.total} dokumen
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1">
              <div className="divider-gold mb-4" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {domain.pgaDocs.map((doc, docIdx) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: docIdx * 0.03 }}
                    className="group/doc rounded-xl border border-navy/8 bg-surface-alt p-4 hover:border-gold/40 hover:bg-gold/5 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-navy px-2 py-0.5 text-[10px] font-bold text-gold">
                        <FileText className="h-3 w-3" />
                        {doc.id}
                      </span>
                      <span className="text-[9px] font-bold text-text-muted tabular-nums">
                        {String(docIdx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-navy leading-snug mb-1">
                      <Highlight text={doc.title} query={searchQuery} />
                    </h4>
                    <p className="text-[11px] text-text-secondary leading-relaxed mb-2">
                      {doc.titleId}
                    </p>
                    <div className="flex items-center gap-1 pt-2 border-t border-navy/8">
                      <span className="text-[9px] uppercase tracking-wider text-text-muted font-semibold">Owner:</span>
                      <span className="text-[10px] font-medium text-gold-dark">{doc.owner}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const parts = text.split(new RegExp(`(${query})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="bg-gold/30 text-navy rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}
