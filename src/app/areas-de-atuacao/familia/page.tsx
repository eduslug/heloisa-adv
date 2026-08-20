"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCheckCircle, FaHeart } from "react-icons/fa";
import { GiFamilyHouse } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const servicos = [
  { titulo: "Divórcio", desc: "Assistência em divórcios consensuais e litigiosos, buscando a solução mais ágil para todos.", items: ["Divórcio extrajudicial (cartório)", "Divórcio judicial consensual", "Divórcio litigioso", "Partilha de bens e dívidas"] },
  { titulo: "Guarda e Visitas", desc: "Regulamentação sempre priorizando o melhor interesse das crianças e adolescentes.", items: ["Guarda compartilhada", "Guarda unilateral", "Regulamentação de visitas", "Modificação de guarda"] },
  { titulo: "Pensão Alimentícia", desc: "Fixação, revisão e execução de alimentos para filhos, cônjuges e companheiros.", items: ["Fixação de alimentos", "Revisão de pensão", "Execução de alimentos", "Alimentos provisórios"] },
  { titulo: "Inventário e Herança", desc: "Condução de inventários judiciais e extrajudiciais protegendo os direitos de todos os herdeiros.", items: ["Inventário extrajudicial", "Inventário judicial", "Partilha de bens", "Testamentos"] },
  { titulo: "União Estável", desc: "Reconhecimento, regulamentação e dissolução de uniões estáveis com proteção patrimonial.", items: ["Reconhecimento de união estável", "Contrato de convivência", "Dissolução de união estável", "Partilha de bens"] },
  { titulo: "Planejamento Sucessório", desc: "Organização patrimonial para garantir a transmissão segura e eficiente do patrimônio.", items: ["Testamentos", "Doação em vida", "Holding familiar", "Blindagem patrimonial"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function FamiliaPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero label="Área de Atuação" title="Direito de" highlight="Família e Sucessões" subtitle="Abordagem humanizada para a resolução de conflitos familiares, priorizando a discrição e o respeito aos laços afetivos." />

      <section className="py-12 md:py-16 bg-white border-b border-[#e5e9f0]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <FaHeart className="text-3xl text-[#c69ba4] mx-auto mb-4" />
            <p className="text-[#530312]/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Questões de família são delicadas e exigem um olhar humano além do jurídico.
              A Dra. Heloisa atua com empatia, sigilo e determinação para encontrar as melhores
              soluções, preservando o bem-estar de todos os envolvidos.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#f8f9fc]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mb-3">
              Serviços em <span className="text-[#c69ba4]">Direito de Família</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicos.map((s, i) => (
              <motion.div key={s.titulo} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-md hover:border-[#c69ba4]/30 transition-all duration-300 p-6 group"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <GiFamilyHouse className="text-white text-base" />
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
            <Link href="/areas-de-atuacao/trabalhista" className="text-sm text-[#530312]/60 hover:text-[#c69ba4] transition-colors flex items-center gap-1">Direito Trabalhista <IoIosArrowForward className="text-xs" /></Link>
            <Link href="/areas-de-atuacao/previdenciario" className="text-sm text-[#530312]/60 hover:text-[#c69ba4] transition-colors flex items-center gap-1">Direito Previdenciário <IoIosArrowForward className="text-xs" /></Link>
          </div>
        </div>
      </section>

      <CtaSection title="Precisa de orientação em Direito de Família?" subtitle="Atendimento humanizado e sigiloso. Agende uma consulta gratuita." />
    </main>
  );
}
