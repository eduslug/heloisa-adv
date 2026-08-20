"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCheckCircle, FaHome, FaBalanceScale, FaFileSignature, FaLaptop, FaHospital } from "react-icons/fa";
import { GiFamilyHouse } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const servicos = [
  {
    Icon: FaHome,
    tag: "Imobiliário · Possessório · Contratual",
    title: "Direito Cível",
    desc: "Atuação estratégica e responsável na defesa de interesses individuais e patrimoniais, com foco na segurança de bens e negócios.",
    benefits: [
      "Direito Imobiliário e Possessório — proteção da posse e regularização de imóveis",
      "Direito Contratual — elaboração e análise minuciosa de contratos",
      "Responsabilidade Civil — defesa em casos de danos e reparações",
      "Ações de reintegração de posse",
    ],
    href: "/areas-de-atuacao",
  },
  {
    Icon: GiFamilyHouse,
    tag: "Família & Sucessões",
    title: "Direito de Família e Sucessões",
    desc: "Abordagem humanizada para a resolução de conflitos familiares, priorizando a discrição e o respeito aos laços afetivos.",
    benefits: [
      "Divórcio consensual e litigioso",
      "Guarda, visitas e pensão alimentícia",
      "Inventários, partilhas e planejamento sucessório",
      "Reconhecimento e dissolução de união estável",
    ],
    href: "/areas-de-atuacao/familia",
  },
  {
    Icon: FaFileSignature,
    tag: "Benefícios & INSS",
    title: "Direito Previdenciário",
    desc: "Atuação estratégica na busca pelos seus direitos junto ao INSS, com foco na segurança do seu futuro.",
    benefits: [
      "Aposentadorias, auxílio-doença e auxílio-acidente",
      "Salário-maternidade (inclusive para MEI e desempregadas)",
      "Benefício assistencial BPC/LOAS",
      "Revisões de benefícios negados",
    ],
    href: "/areas-de-atuacao/previdenciario",
  },
  {
    Icon: FaBalanceScale,
    tag: "Relações de Trabalho",
    title: "Direito Trabalhista",
    desc: "Atuação combativa na defesa dos direitos do trabalhador, garantindo a justa reparação de irregularidades.",
    benefits: [
      "Verbas rescisórias, horas extras e rescisão indireta",
      "Reconhecimento de vínculo empregatício",
      "Indenizações por assédio moral ou acidentes de trabalho",
      "Representação em audiências e acordos",
    ],
    href: "/areas-de-atuacao/trabalhista",
  },
  {
    Icon: FaLaptop,
    tag: "Ambiente Virtual",
    title: "Direito Digital",
    desc: "Proteção jurídica e defesa de direitos diante de conflitos e violações ocorridas no ambiente virtual.",
    benefits: [
      "Remoção de conteúdo indevido",
      "Danos morais por ofensas online e vazamento de dados",
      "Fraudes, golpes virtuais e proteção de privacidade",
      "Responsabilidade civil na internet",
    ],
    href: "/areas-de-atuacao",
  },
  {
    Icon: FaHospital,
    tag: "Planos de Saúde",
    title: "Direito à Saúde",
    desc: "Defesa jurídica especializada diante de negativas de cobertura e reajustes abusivos por parte dos planos de saúde.",
    benefits: [
      "Negativas de cobertura — exames, cirurgias e medicamentos",
      "Urgências e liminares para autorização imediata",
      "Cancelamentos indevidos e suspensões arbitrárias",
      "Reajustes abusivos de planos de saúde",
    ],
    href: "/areas-de-atuacao",
  },
];

const processo = [
  { num: "01", title: "Consulta Inicial", desc: "Análise gratuita do seu caso, de forma sigilosa e sem compromisso." },
  { num: "02", title: "Diagnóstico Jurídico", desc: "Identificação das melhores estratégias e caminhos legais disponíveis." },
  { num: "03", title: "Proposta de Atuação", desc: "Apresentação clara do plano de ação, prazos e honorários." },
  { num: "04", title: "Acompanhamento", desc: "Representação completa com atualizações constantes sobre o andamento." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function ServicosPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero
        label="O que oferecemos"
        title="Nossos"
        highlight="Serviços"
        subtitle="Advocacia estratégica e personalizada, unindo o rigor técnico à sensibilidade necessária para cada caso."
      />

      {/* ── Cards de Serviços ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="space-y-8 md:space-y-10">
            {servicos.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#c69ba4] to-[#b58a93] opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="p-7 md:p-10">
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                    <div>
                      <span className="inline-block text-[#c69ba4] text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                        {s.tag}
                      </span>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-xl flex items-center justify-center shadow-md shrink-0">
                          <s.Icon className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#530312] font-serif group-hover:text-[#790229] transition-colors duration-300">
                          {s.title}
                        </h2>
                      </div>
                      <p className="text-[#530312]/65 text-base leading-relaxed mb-6">{s.desc}</p>
                      <Link
                        href="/contato"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#790229] hover:bg-[#5c0120] text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg"
                      >
                        <FaGavel className="text-xs" />
                        Solicitar Análise Gratuita
                        <IoIosArrowForward className="text-xs" />
                      </Link>
                    </div>
                    <div className="bg-[#f8f9fc] rounded-xl p-6 border border-[#e5e9f0]">
                      <p className="text-[#530312]/50 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                        O que inclui
                      </p>
                      <ul className="space-y-2.5">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-sm text-[#530312]/80">
                            <FaCheckCircle className="text-[#c69ba4] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Como funciona ── */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-[#f8f9fc] to-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-[#530312]/50 text-xs font-medium tracking-[0.3em] uppercase">Nosso processo</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mt-2 mb-3">
              Como <span className="text-[#c69ba4]">trabalhamos</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processo.map((p, i) => (
              <motion.div
                key={p.num}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 border border-[#e5e9f0] shadow-sm text-center group hover:border-[#c69ba4]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="text-4xl font-bold text-[#790229]/10 font-serif mb-3 group-hover:text-[#790229]/20 transition-colors">
                  {p.num}
                </div>
                <h3 className="text-[#530312] font-bold text-base font-serif mb-2">{p.title}</h3>
                <p className="text-[#530312]/55 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Tem alguma dúvida?"
        subtitle="Entre em contato para uma consulta gratuita e descubra como podemos ajudar no seu caso."
      />
    </main>
  );
}
