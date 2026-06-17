import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Marcellus } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const marcellus = Marcellus({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Bagayatdar Farmstay | Experience the Real Konkan",
  description:
    "Escape crowded resorts. Live amidst forests, farms, wildlife, and authentic Konkan culture in the Western Ghats of Maharashtra.",
  keywords: [
    "Konkan farmstay",
    "eco tourism",
    "Western Ghats",
    "Maharashtra",
    "nature retreat",
    "village experience",
    "monsoon retreat",
    "organic farm stay",
  ],
  openGraph: {
    title: "Bagayatdar Farmstay | Experience the Real Konkan",
    description:
      "Escape crowded resorts. Live amidst forests, farms, wildlife, and authentic Konkan culture.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${inter.variable} ${marcellus.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
