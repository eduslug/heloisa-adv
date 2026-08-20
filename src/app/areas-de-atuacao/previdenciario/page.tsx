"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCheckCircle, FaFileSignature } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const servicos = [
  { titulo: "Aposentadorias", desc: "Planejamento e concessão de aposentadorias, garantindo o melhor benefício possível.", items: ["Aposentadoria por idade urbana e rural", "Aposentadoria por tempo de contribuição", "Aposentadoria por invalidez", "Simulação e planejamento previdenciário"] },
  { titulo: "Auxílio-doença e Acidente", desc: "Concessão e manutenção de benefícios por incapacidade temporária ou acidente.", items: ["Auxílio-doença B31 (acidente comum)", "Auxílio por acidente de trabalho B91", "Acompanhamento em perícia médica", "Recurso de benefício negado ou cessado"] },
  { titulo: "Salário-maternidade", desc: "Garantia do salário-maternidade para trabalhadoras urbanas, rurais, MEI e desempregadas.", items: ["Trabalhadora com carteira assinada", "MEI — Microempreendedora Individual", "Trabalhadora desempregada ou informal", "Adoção e guarda judicial"] },
  { titulo: "BPC/LOAS", desc: "Obtenção do Benefício de Prestação Continuada para idosos e pessoas com deficiência.", items: ["BPC para idosos com 65 anos ou mais", "BPC para pessoa com deficiência", "Comprovação de hipossuficiência econômica", "Recurso administrativo e judicial"] },
  { titulo: "Pensão por Morte", desc: "Orientação e representação para dependentes que perderam o provedor da família.", items: ["Pensão para cônjuge ou companheiro(a)", "Pensão para filhos menores ou inválidos", "Dependentes econômicos", "Restabelecimento de pensão cessada"] },
  { titulo: "Revisão de Benefícios", desc: "Análise e revisão de benefícios concedidos com valor inferior ao devido.", items: ["Revisão do valor inicial do benefício", "Teto do INSS — revisão de benefícios", "Restabelecimento de benefício cessado", "Auxílio-acidente cumulativo"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function PrevidenciarioPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero label="Área de Atuação" title="Direito" highlight="Previdenciário" subtitle="Atuação estratégica na busca pelos seus direitos junto ao INSS, com foco na segurança do seu futuro." />

      <section className="py-12 md:py-16 bg-white border-b border-[#e5e9f0]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <FaFileSignature className="text-3xl text-[#c69ba4] mx-auto mb-4" />
            <p className="text-[#530312]/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              O sistema previdenciário brasileiro é complexo e muitos trabalhadores perdem
              benefícios por falta de conhecimento ou por erros do INSS. A Dra. Heloisa atua
              para garantir que cada contribuinte receba o que tem direito — sem deixar nada para trás.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#f8f9fc]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mb-3">
              Serviços em <span className="text-[#c69ba4]">Direito Previdenciário</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicos.map((s, i) => (
              <motion.div key={s.titulo} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-md hover:border-[#c69ba4]/30 transition-all duration-300 p-6 group"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <FaFileSignature className="text-white text-sm" />
                </div>
                <h3 className="text-[#530312] font-bold text-lg font-serif mb-2 group-hover:text-[#790229] transition-colors">{s.titulo}</h3>
                <p className="text-[#530312]/55 text-sm leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[#530312]/65">
                      <FaCheckCircle className="text-[#c69ba4] shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-[#e5e9f0]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/areas-de-atuacao" className="text-sm text-[#530312]/60 hover:text-[#530312] transition-colors">← Ver todas as áreas</Link>
            <span className="text-[#e5e9f0]">|</span>
            <Link href="/areas-de-atuacao/familia" className="text-sm text-[#530312]/60 hover:text-[#c69ba4] transition-colors flex items-center gap-1">Direito de Família <IoIosArrowForward className="text-xs" /></Link>
            <Link href="/areas-de-atuacao/trabalhista" className="text-sm text-[#530312]/60 hover:text-[#c69ba4] transition-colors flex items-center gap-1">Direito Trabalhista <IoIosArrowForward className="text-xs" /></Link>
          </div>
        </div>
      </section>

      <CtaSection title="Não perca seus direitos previdenciários" subtitle="Muitos benefícios são negados por falta de orientação. Consulte a Dra. Heloisa gratuitamente." />
    </main>
  );
}
