"use client";

import { motion } from "framer-motion";
import { FaGavel } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";

interface CtaSectionProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function CtaSection({
  title = "Pronta para ajudar você",
  subtitle = "Agende uma consulta e descubra como podemos encontrar a melhor solução jurídica para o seu caso.",
  icon,
}: CtaSectionProps) {
  return (
    <section style={{ position: "relative", overflow: "hidden" }} className="py-16 md:py-20 bg-gradient-to-br from-[#790229] to-[#91022f]">

      {/* Marca d'água */}
      <img
        aria-hidden="true"
        src="/images/monograma-hn.png"
        alt=""
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          maxWidth: "80%",
          height: "auto",
          opacity: 0.15,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      <div className="relative" style={{ zIndex: 1 }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {icon && (
              <div className="text-4xl text-[#c69ba4] flex justify-center mb-4">{icon}</div>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mb-4">
              {title}
            </h2>
            <p className="text-[#fffafb]/75 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              {subtitle}
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c69ba4] hover:bg-[#b58a93] text-[#530312] font-bold rounded-xl transition-all duration-300 text-base shadow-lg hover:shadow-xl"
            >
              <FaGavel />
              Fale com a Dra. Heloisa
              <IoIosArrowForward />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
