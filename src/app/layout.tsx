import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Auto Green Salon Mobil — Nano Ceramic Coating & Detailing Cikarang",
  description:
    "Salon mobil, Nano Ceramic Coating, Paint Correction, Interior & Engine Detailing di Jl. Raya Cikarang – Cibarusah, Sukaresmi, Bekasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0E7C5B]/20 selection:text-[#111514]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
