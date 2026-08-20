"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCheckCircle, FaBalanceScale, FaHome, FaFileSignature, FaLaptop, FaHospital } from "react-icons/fa";
import { GiFamilyHouse } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const areas = [
  { icon: FaHome,         title: "Direito Cível",                  slug: null,             desc: "Imobiliário, Possessório e Contratual. Defesa de interesses patrimoniais com foco em segurança jurídica.", temas: ["Imobiliário","Possessório","Contratos","Responsabilidade Civil"] },
  { icon: GiFamilyHouse,  title: "Direito de Família e Sucessões",  slug: "familia",        desc: "Abordagem humanizada para conflitos familiares, com discrição e respeito aos laços afetivos.", temas: ["Divórcio","Guarda","Pensão Alimentícia","Inventários","Planejamento Sucessório"] },
  { icon: FaFileSignature,title: "Direito Previdenciário",          slug: "previdenciario",  desc: "Atuação estratégica junto ao INSS para garantir aposentadorias, benefícios e revisões.", temas: ["Aposentadoria","Auxílio-doença","BPC/LOAS","Pensão por Morte","Revisão de Benefícios"] },
  { icon: FaBalanceScale, title: "Direito Trabalhista",             slug: "trabalhista",     desc: "Defesa combativa dos direitos do trabalhador, garantindo a justa reparação de irregularidades.", temas: ["Verbas Rescisórias","Vínculo Empregatício","Rescisão Indireta","Assédio Moral"] },
  { icon: FaLaptop,       title: "Direito Digital",                 slug: null,             desc: "Proteção de direitos no ambiente virtual, de vazamento de dados a ofensas online.", temas: ["Remoção de Conteúdo","Danos Morais Online","Fraudes Virtuais","LGPD"] },
  { icon: FaHospital,     title: "Direito à Saúde",                 slug: null,             desc: "Defesa contra negativas abusivas de planos de saúde, com atuação rápida em urgências.", temas: ["Negativa de Cobertura","Liminares","Cancelamento Indevido","Reajuste Abusivo"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function AreasDeAtuacaoPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero
        label="Especialidades"
        title="Áreas de"
        highlight="Atuação"
        subtitle="Advocacia estratégica e personalizada, unindo o rigor técnico à sensibilidade necessária para cada caso."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-7">
            {areas.map((area, i) => (
              <motion.div
                key={area.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden flex flex-col"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#c69ba4] to-[#b58a93] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-2xl flex items-center justify-center shadow-md mb-5 group-hover:scale-105 transition-transform duration-300">
                    <area.icon className="text-white text-2xl" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#530312] font-serif mb-3 group-hover:text-[#790229] transition-colors duration-300">
                    {area.title}
                  </h2>
                  <p className="text-[#530312]/60 text-sm leading-relaxed mb-5 flex-1">{area.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {area.temas.map((tema) => (
                      <span key={tema} className="text-xs px-3 py-1 bg-[#f8f9fc] border border-[#e5e9f0] text-[#530312]/65 rounded-full group-hover:border-[#c69ba4]/30 transition-colors duration-300">
                        {tema}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={area.slug ? `/areas-de-atuacao/${area.slug}` : "/contato"}
                    className="flex items-center justify-between px-5 py-3 rounded-xl border border-[#c69ba4]/30 text-[#530312] hover:bg-[#c69ba4] hover:text-white hover:border-[#c69ba4] transition-all duration-300 text-sm font-semibold group/btn"
                  >
                    <span>{area.slug ? "Ver mais detalhes" : "Consultar agora"}</span>
                    <IoIosArrowForward className="group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-b from-[#f8f9fc] to-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-[#530312]/50 text-xs font-medium tracking-[0.3em] uppercase">Diferenciais</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mt-2 mb-3">
              Por que nos <span className="text-[#c69ba4]">escolher</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { titulo: "Atendimento Personalizado", desc: "Cada caso é único. Dedicamos atenção individualizada a cada cliente." },
              { titulo: "Digital + Presencial", desc: "Atendimento em Maceió-AL e online para todo o Brasil." },
              { titulo: "Transparência Total", desc: "Informações claras sobre honorários, prazos e estratégias desde o início." },
              { titulo: "Escuta Ativa", desc: "A advocacia moderna exige estratégia, escuta ativa e atenção às particularidades." },
              { titulo: "Rigor Técnico", desc: "Excelência técnica e ética para assegurar a proteção dos seus direitos." },
              { titulo: "Consulta Gratuita", desc: "Primeira análise sem custo para que você conheça seus direitos antes de decidir." },
            ].map((item, i) => (
              <motion.div key={item.titulo} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="flex gap-4 p-5 bg-white rounded-xl border border-[#e5e9f0] hover:border-[#c69ba4]/30 hover:shadow-sm transition-all duration-300"
              >
                <FaCheckCircle className="text-[#c69ba4] text-xl shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[#530312] font-bold text-sm font-serif mb-1">{item.titulo}</h3>
                  <p className="text-[#530312]/55 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        icon={<FaBalanceScale />}
        title="Qual é o seu caso?"
        subtitle="Entre em contato e agende uma análise gratuita. A Dra. Heloisa está pronta para orientar você."
      />
    </main>
  );
}
