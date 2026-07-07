import type { Metadata } from "next";
import { Playfair_Display, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MEDINA CAPITAL — Masyarakat Ekosistem Digital Nasional | Indonesia Digital 2030",
  description:
    "MEDINA CAPITAL (Masyarakat Ekosistem Digital Nasional) — Grand Design Ekosistem Digital Nasional Indonesia. 20 Domain × 165 Dokumen PGA. Investasi Rp2.000+ Triliun. Visi Indonesia Digital Berdaulat, Maju, Inklusif & Berkelas Dunia 2030.",
  keywords: [
    "MEDINA CAPITAL",
    "Masyarakat Ekosistem Digital Nasional",
    "Indonesia Digital 2030",
    "INA GOV",
    "Smart City Indonesia",
    "SPBE",
    "Transformasi Digital Indonesia",
    "Sovereign Digital Ecosystem",
    "165 PGA",
    "Indonesia Emas 2045",
  ],
  authors: [{ name: "Dewan Pakar MEDINA CAPITAL — 46 Lintas Bidang" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "MEDINA CAPITAL — Indonesia Digital 2030",
    description:
      "Grand Design Ekosistem Digital Nasional. 20 Domain × 165 Dokumen PGA. Satu Ekosistem – Satu Data – Satu Portal – Satu Indonesia Digital.",
    siteName: "MEDINA CAPITAL",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEDINA CAPITAL — Indonesia Digital 2030",
    description:
      "Grand Design Ekosistem Digital Nasional Indonesia. Berdaulat, Maju, Inklusif & Berkelas Dunia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning className="dark">
      <body
        className={`${playfair.variable} ${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
