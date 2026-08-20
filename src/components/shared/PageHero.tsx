"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  label: string;
  title: string;
  highlight?: string;
  subtitle: string;
}

export default function PageHero({ label, title, highlight, subtitle }: PageHeroProps) {
  return (
    <section
      style={{ position: "relative", overflow: "hidden" }}
      className="bg-gradient-to-br from-[#790229] via-[#890229] to-[#91022f] pb-16 pt-28 sm:pt-32 md:pb-20 md:pt-40"
    >
      {/* Marca d'água */}
      <img
        aria-hidden="true"
        src="/images/monograma-hn.png"
        alt=""
        style={{
          position: "absolute",
          top: "50%",
          right: "-5%",
          transform: "translateY(-50%)",
          width: 460,
          maxWidth: "60%",
          height: "auto",
          opacity: 0.15,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/15" style={{ zIndex: 1 }} />

      {/* Gradiente base */}
      <div
        className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#c69ba4]/10 to-transparent"
        style={{ zIndex: 1 }}
      />

      {/* Conteúdo */}
      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-[#c69ba4]" />
            <span className="text-[#fffafb]/70 text-xs font-medium tracking-[0.3em] uppercase">
              {label}
            </span>
            <div className="w-8 h-px bg-[#c69ba4]" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-serif leading-tight mb-4">
            {title}{" "}
            {highlight && <span className="text-[#c69ba4]">{highlight}</span>}
          </h1>

          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c69ba4] to-[#d4af37] mx-auto mb-5" />

          <p className="text-[#fffafb]/75 text-base sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
