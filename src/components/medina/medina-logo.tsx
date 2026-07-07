import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  variant?: "navy" | "gold" | "light";
}

export function MedinaLogo({ className, size = 40, showText = true, variant = "navy" }: LogoProps) {
  // "light" = for use on dark backgrounds (white text)
  // "navy" = for use on light backgrounds (navy text — default)
  // "gold" = gold text (for special accents)
  const textColor = variant === "gold" ? "text-gold-dark" : variant === "light" ? "text-white" : "text-navy";
  const subColor = variant === "gold" ? "text-gold-dark/70" : variant === "light" ? "text-white/60" : "text-text-secondary";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="logo-navy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0A2463" />
            <stop offset="1" stopColor="#061539" />
          </linearGradient>
          <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F0D77B" />
            <stop offset="0.5" stopColor="#D4AF37" />
            <stop offset="1" stopColor="#A8862A" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#logo-navy)" />
        <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" fill="none" stroke="url(#logo-gold)" strokeWidth="1.5" opacity="0.7" />
        <path d="M14 46V18h4.5l9.5 14 9.5-14H42v28h-5.5V27.5L28 40.5 19.5 27.5V46H14z" fill="url(#logo-gold)" />
        <circle cx="32" cy="52" r="2.5" fill="url(#logo-gold)" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-display font-bold text-base tracking-tight", textColor)}>
            MEDINA <span className="gold-shimmer">CAPITAL</span>
          </span>
          <span className={cn("text-[10px] font-medium tracking-wide mt-0.5", subColor)}>
            Masyarakat Ekosistem Digital Nasional
          </span>
        </div>
      )}
    </div>
  );
}
