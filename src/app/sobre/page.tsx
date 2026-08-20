"use client";

import { motion } from "framer-motion";
import { FaGavel, FaUserTie, FaAward, FaHandshake, FaBalanceScale, FaLaptop } from "react-icons/fa";
import { GiGraduateCap } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const valores = [
  {
    icon: FaHandshake,
    title: "Compromisso",
    desc: "Dedicação total a cada caso, com atenção individualizada e respeito à história de cada cliente.",
  },
  {
    icon: FaBalanceScale,
    title: "Ética",
    desc: "Atuação pautada na legalidade, transparência e nos mais altos padrões da ética profissional.",
  },
  {
    icon: FaAward,
    title: "Excelência Técnica",
    desc: "Busca constante por atualização jurídica para oferecer as melhores soluções para cada caso.",
  },
  {
    icon: FaLaptop,
    title: "Advocacia Digital",
    desc: "Atendimento presencial em Maceió e online para todo o Brasil, com a mesma qualidade e proximidade.",
  },
];

const formacao = [
  {
    icon: GiGraduateCap,
    ano: "OAB/AL",
    titulo: "23.428",
    local: "Ordem dos Advogados do Brasil — Seccional Alagoas",
  },
  {
    icon: GiGraduateCap,
    ano: "Atuação",
    titulo: "Direito Cível, Família, Previdenciário, Trabalhista, Digital e Saúde",
    local: "HN Advocacia & Consultoria Jurídica",
  },
  {
    icon: FaAward,
    ano: "Atendimento",
    titulo: "Presencial e Online",
    local: "Maceió-AL · Todo o Brasil",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero
        label="Conheça o Escritório"
        title="Sobre a"
        highlight="HN Advocacia"
        subtitle="Um escritório comprometido com a excelência técnica, a ética e a entrega de soluções jurídicas inteligentes."
      />

      {/* ── Apresentação ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Foto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#c69ba4]/20 to-[#790229]/10 rounded-3xl blur-xl" />
                <div
                  className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden"
                  style={{ border: "3px solid #c69ba4", boxShadow: "0 8px 40px rgba(121,2,41,0.15)" }}
                >
                  <img
                    src="/images/IMG_9810.JPG.jpeg"
                    alt="Dra. Heloisa Nascimento"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#790229] text-white px-4 py-2.5 rounded-xl shadow-lg border border-[#c69ba4]/30">
                  <p className="text-xs font-medium tracking-wider text-[#c69ba4]">OAB/AL</p>
                  <p className="text-sm font-bold">23.428</p>
                </div>
              </div>
            </motion.div>

            {/* Texto */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-[#c69ba4]" />
                <span className="text-[#530312]/60 text-xs font-medium tracking-[0.25em] uppercase">
                  O Escritório
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] mb-5 leading-tight font-serif">
                HN Advocacia & Consultoria Jurídica
              </h2>

              <p className="text-[#530312]/70 text-base leading-relaxed mb-4">
                HN Advocacia e Consultoria é um escritório comprometido com a excelência técnica,
                a ética e a entrega de soluções jurídicas inteligentes.
              </p>
              <p className="text-[#530312]/70 text-base leading-relaxed mb-4">
                Combinamos a agilidade do atendimento digital com a proximidade e o acolhimento
                do atendimento presencial, oferecendo uma consultoria personalizada que se adapta
                à conveniência e às necessidades de cada cliente.
              </p>
              <p className="text-[#530312]/70 text-base leading-relaxed mb-8">
                Acreditamos que a advocacia moderna exige mais do que conhecimento legal; exige
                estratégia, escuta ativa e um olhar atento às particularidades de cada história.
                Por isso, cada demanda é tratada com o rigor técnico necessário para assegurar a
                proteção de direitos e o equilíbrio nas relações jurídicas.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                {[
                  { num: "6", label: "Áreas de atuação" },
                  { num: "AL", label: "OAB 23.428" },
                  { num: "100%", label: "Dedicação ao cliente" },
                ].map(({ num, label }) => (
                  <div key={label} className="bg-[#f8f9fc] rounded-xl p-4 border border-[#e5e9f0]">
                    <p className="text-2xl font-bold text-[#790229] font-serif">{num}</p>
                    <p className="text-[#530312]/60 text-xs mt-1 leading-snug">{label}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#790229] hover:bg-[#5c0120] text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg"
              >
                <FaGavel className="text-xs" />
                Agendar uma Consulta
                <IoIosArrowForward className="text-xs" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Valores ── */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-[#f8f9fc] to-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-[#530312]/50 text-xs font-medium tracking-[0.3em] uppercase">
              Nossos Princípios
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mt-2 mb-3">
              O que nos <span className="text-[#c69ba4]">define</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valores.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 border border-[#e5e9f0] shadow-sm hover:shadow-md transition-all duration-300 group text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#f8f9fc] to-white rounded-xl flex items-center justify-center border border-[#e5e9f0] mx-auto mb-4 group-hover:border-[#c69ba4]/30 transition-colors duration-300">
                  <v.icon className="text-xl text-[#790229] group-hover:text-[#c69ba4] transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-[#530312] mb-2 font-serif">{v.title}</h3>
                <p className="text-[#530312]/60 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Informações ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-[#530312]/50 text-xs font-medium tracking-[0.3em] uppercase">
              Informações
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mt-2 mb-3">
              Registro & <span className="text-[#c69ba4]">Atuação</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>

          <div className="space-y-5">
            {formacao.map((item, i) => (
              <motion.div
                key={item.titulo}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-5 sm:gap-6"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#790229] rounded-full flex items-center justify-center shadow-md border-4 border-white shrink-0">
                  <item.icon className="text-white text-base sm:text-xl" />
                </div>
                <div className="flex-1 bg-[#f8f9fc] rounded-xl p-5 border border-[#e5e9f0] hover:border-[#c69ba4]/30 hover:shadow-sm transition-all duration-300">
                  <span className="text-[#c69ba4] text-xs font-semibold tracking-wider uppercase">
                    {item.ano}
                  </span>
                  <h3 className="text-[#530312] font-bold text-base sm:text-lg font-serif mt-1 mb-1">
                    {item.titulo}
                  </h3>
                  <p className="text-[#530312]/55 text-sm">{item.local}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        icon={<FaUserTie />}
        title="Vamos conversar sobre o seu caso?"
        subtitle="Atendimento presencial em Maceió-AL e online para todo o Brasil. Agende uma consulta gratuita."
      />
    </main>
  );
}
