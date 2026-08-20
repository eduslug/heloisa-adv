"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCheckCircle, FaBalanceScale } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import CtaSection from "@/components/shared/CtaSection";

const servicos = [
  { titulo: "Verbas Rescisórias", desc: "Garantia do recebimento correto de todas as verbas devidas na rescisão do contrato.", items: ["Saldo de salário e 13º proporcional", "Férias + 1/3 vencidas e proporcionais", "FGTS + multa de 40%", "Aviso prévio indenizado"] },
  { titulo: "Horas Extras e Adicionais", desc: "Reconhecimento e pagamento de horas extras, adicionais noturnos e de insalubridade.", items: ["Horas extras não pagas", "Adicional noturno", "Adicional de insalubridade e periculosidade", "Intervalo intrajornada não concedido"] },
  { titulo: "Rescisão Indireta", desc: "Quando o empregador descumpre obrigações, o trabalhador pode romper o contrato com todos os direitos.", items: ["Descumprimento de obrigações contratuais", "Assédio moral comprovado", "Redução salarial ilegal", "Condições de trabalho degradantes"] },
  { titulo: "Reconhecimento de Vínculo", desc: "Reconhecimento judicial de vínculo empregatício para trabalhadores sem registro.", items: ["Pejotização fraudulenta", "Trabalhador autônomo com vínculo real", "Trabalho informal sem CTPS", "Direitos decorrentes do reconhecimento"] },
  { titulo: "Assédio Moral e Sexual", desc: "Identificação e busca de indenização por danos morais decorrentes de assédio no trabalho.", items: ["Assédio moral por chefias", "Assédio sexual no ambiente de trabalho", "Ambiente hostil e discriminatório", "Indenização por danos psicológicos"] },
  { titulo: "Acidentes de Trabalho", desc: "Defesa do trabalhador acidentado, buscando estabilidade e indenizações devidas.", items: ["Estabilidade acidentária de 12 meses", "Indenização por danos materiais e morais", "Nexo causal com a atividade laboral", "Aposentadoria por invalidez acidentária"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function TrabalhistaPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero label="Área de Atuação" title="Direito" highlight="Trabalhista" subtitle="Atuação combativa na defesa dos direitos do trabalhador, garantindo a justa reparação de irregularidades." />

      <section className="py-12 md:py-16 bg-white border-b border-[#e5e9f0]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <FaBalanceScale className="text-3xl text-[#c69ba4] mx-auto mb-4" />
            <p className="text-[#530312]/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              A relação de emprego é regida por inúmeras leis que protegem tanto o trabalhador
              quanto o empregador. A Dra. Heloisa atua com estratégia e determinação para garantir
              que seus direitos sejam respeitados em todas as fases da relação de trabalho.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#f8f9fc]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mb-3">
              Serviços em <span className="text-[#c69ba4]">Direito Trabalhista</span>
            </h2>
            <div className="w-14 h-0.5 bg-[#c69ba4] mx-auto" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicos.map((s, i) => (
              <motion.div key={s.titulo} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-md hover:border-[#c69ba4]/30 transition-all duration-300 p-6 group"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <FaBalanceScale className="text-white text-sm" />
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
            <Link href="/areas-de-atuacao/previdenciario" className="text-sm text-[#530312]/60 hover:text-[#c69ba4] transition-colors flex items-center gap-1">Direito Previdenciário <IoIosArrowForward className="text-xs" /></Link>
          </div>
        </div>
      </section>

      <CtaSection title="Seus direitos trabalhistas importam" subtitle="Não deixe seus direitos serem ignorados. Agende uma consulta gratuita agora." />
    </main>
  );
}
