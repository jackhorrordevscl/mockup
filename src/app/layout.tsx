import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    <html lang="es" className={`${lora.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-white text-stone-800">
        {children}
      </body>
    </html>
  );
}