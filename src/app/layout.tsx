import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dra. [Nombre] | Psicóloga Clínica",
    template: "%s | Psicóloga Clínica",
  },
  description:
    "Psicóloga clínica especializada en ansiedad, depresión y bienestar emocional. Atención presencial y online. [Ciudad].",
  keywords: [
    "psicóloga",
    "psicología clínica",
    "terapia",
    "ansiedad",
    "depresión",
    "bienestar emocional",
    "terapia online",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Dra. [Nombre] | Psicóloga Clínica",
    description:
      "Espacio terapéutico profesional. Atención presencial y online.",
    siteName: "Psicóloga Clínica [Nombre]",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}