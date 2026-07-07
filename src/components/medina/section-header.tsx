"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  variant?: "light" | "navy";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  variant = "light",
  className,
}: SectionHeaderProps) {
  const isNavy = variant === "navy";
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-4",
            isNavy
              ? "border-gold/40 bg-gold/10 text-gold-light"
              : "border-gold/40 bg-gold/10 text-gold-dark"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className={cn(
          "font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance",
          isNavy ? "text-white" : "text-navy"
        )}
      >
        {title} {highlight && <span className="gold-shimmer">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed text-balance",
            isNavy ? "text-white/80" : "text-text-secondary"
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
