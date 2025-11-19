import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Atelier Luxe | Haute Couture & Luxury Fashion",
  description: "Discover timeless elegance with Atelier Luxe. Bespoke haute couture, luxury ready-to-wear collections, and personalized styling services.",
  keywords: "luxury fashion, haute couture, designer clothing, bespoke fashion, atelier luxe",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className={montserrat.className}>
        {children}
      </body>
    </html>
  );
}
