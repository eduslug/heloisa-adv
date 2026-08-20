import type { Metadata, Viewport } from "next";
import Header from "../components/layout/Header";
import Watermark from "../components/shared/Watermark";
import "./globals.css";

export const metadata: Metadata = {
  title: "Heloisa Nascimento Advocacia",
  description:
    "Advocacia especializada em Direito de Família, Trabalhista e Previdenciário. Atendimento humanizado com soluções jurídicas eficientes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {/* Marca d'água do monograma HN em todas as páginas */}
        <Watermark />
        <Header />
        {children}
      </body>
    </html>
  );
}
