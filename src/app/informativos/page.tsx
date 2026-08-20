"use client";

import { motion } from "framer-motion";
import { FaGavel, FaCalendarAlt, FaClock, FaTag } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";

const categorias = ["Todos", "Família", "Trabalhista", "Previdenciário", "Geral"];

const posts = [
  {
    id: 1,
    categoria: "Família",
    titulo: "Tudo sobre a guarda compartilhada: o que mudou com o novo Código Civil",
    resumo: "Entenda como funciona a guarda compartilhada no Brasil, os critérios avaliados pela justiça e como garantir o melhor para seus filhos em caso de separação.",
    data: "10 Jan 2024",
    leitura: "5 min",
    destaque: true,
  },
  {
    id: 2,
    categoria: "Trabalhista",
    titulo: "Rescisão indireta: saiba quando você tem direito a demitir seu empregador",
    resumo: "Poucos trabalhadores conhecem esse instrumento legal poderoso. Descubra em quais situações você pode romper o contrato de trabalho por culpa do empregador.",
    data: "05 Jan 2024",
    leitura: "6 min",
    destaque: false,
  },
  {
    id: 3,
    categoria: "Previdenciário",
    titulo: "Aposentadoria por idade em 2024: regras, requisitos e como planejar",
    resumo: "Com as mudanças da Reforma da Previdência, muitos trabalhadores ficaram em dúvida sobre seus direitos. Veja o que mudou e como se preparar.",
    data: "28 Dez 2023",
    leitura: "7 min",
    destaque: false,
  },
  {
    id: 4,
    categoria: "Família",
    titulo: "Pensão alimentícia: como funciona o cálculo e quando pode ser revista",
    resumo: "A pensão alimentícia é um direito garantido por lei, mas pode ser ajustada conforme as condições de vida mudam. Saiba como funciona na prática.",
    data: "20 Dez 2023",
    leitura: "4 min",
    destaque: false,
  },
  {
    id: 5,
    categoria: "Trabalhista",
    titulo: "Assédio moral no trabalho: como identificar, provar e buscar indenização",
    resumo: "O assédio moral é mais comum do que parece e pode gerar graves danos psicológicos. Conheça seus direitos e os passos para buscar reparação.",
    data: "12 Dez 2023",
    leitura: "8 min",
    destaque: false,
  },
  {
    id: 6,
    categoria: "Previdenciário",
    titulo: "BPC/LOAS: quem tem direito ao benefício e como solicitar",
    resumo: "O Benefício de Prestação Continuada garante um salário mínimo a idosos e pessoas com deficiência de baixa renda. Veja os critérios e como pedir.",
    data: "04 Dez 2023",
    leitura: "5 min",
    destaque: false,
  },
];

const tagColors: Record<string, string> = {
  Família: "bg-[#c69ba4]/15 text-[#790229]",
  Trabalhista: "bg-[#790229]/10 text-[#790229]",
  Previdenciário: "bg-[#d4af37]/15 text-[#7a5c00]",
  Geral: "bg-[#e5e9f0] text-[#530312]",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
};

export default function InformativosPage() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero
        label="Conteúdo jurídico"
        title="Informativos"
        highlight="Jurídicos"
        subtitle="Artigos, atualizações legais e orientações práticas para você conhecer e defender seus direitos."
      />

      {/* ── Destaque ── */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">

          {/* Filtros */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categorias.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                  i === 0
                    ? "bg-[#790229] text-white border-[#790229]"
                    : "bg-white text-[#530312]/70 border-[#e5e9f0] hover:border-[#c69ba4]/50 hover:text-[#530312]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Post em destaque */}
          {posts
            .filter((p) => p.destaque)
            .map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group mb-10 bg-gradient-to-br from-[#790229] to-[#91022f] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="p-8 md:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="bg-[#c69ba4] text-[#530312] text-xs font-bold px-3 py-1 rounded-full">
                      Destaque
                    </span>
                    <span className="bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full">
                      {post.categoria}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-serif leading-snug mb-4 max-w-3xl group-hover:text-[#c69ba4] transition-colors duration-300">
                    {post.titulo}
                  </h2>
                  <p className="text-[#fffafb]/65 text-base leading-relaxed mb-6 max-w-2xl">
                    {post.resumo}
                  </p>
                  <div className="flex flex-wrap items-center gap-5 text-[#fffafb]/50 text-sm">
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt className="text-[#c69ba4]" /> {post.data}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaClock className="text-[#c69ba4]" /> {post.leitura} de leitura
                    </span>
                    <span className="flex items-center gap-2 text-[#c69ba4] font-medium group-hover:gap-3 transition-all duration-200">
                      Ler artigo <IoIosArrowForward />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

          {/* Grid de posts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts
              .filter((p) => !p.destaque)
              .map((post, i) => (
                <motion.div
                  key={post.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="group bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-md hover:border-[#c69ba4]/30 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
                >
                  {/* Barra de cor no topo */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#c69ba4] to-[#b58a93] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${tagColors[post.categoria] ?? tagColors["Geral"]}`}>
                        <FaTag className="text-[10px]" /> {post.categoria}
                      </span>
                      <span className="flex items-center gap-1.5 text-[#530312]/40 text-xs">
                        <FaClock className="text-[10px]" /> {post.leitura}
                      </span>
                    </div>

                    <h3 className="text-[#530312] font-bold text-base sm:text-lg font-serif leading-snug mb-3 group-hover:text-[#790229] transition-colors duration-300 flex-1">
                      {post.titulo}
                    </h3>

                    <p className="text-[#530312]/55 text-sm leading-relaxed mb-5 line-clamp-3">
                      {post.resumo}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-[#e5e9f0]">
                      <span className="flex items-center gap-1.5 text-[#530312]/40 text-xs">
                        <FaCalendarAlt className="text-[10px]" /> {post.data}
                      </span>
                      <span className="flex items-center gap-1 text-[#790229] text-sm font-medium group-hover:gap-2 transition-all duration-200">
                        Ler mais <IoIosArrowForward className="text-xs" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-16 bg-[#e5e9f0]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[#530312]/50 text-xs font-medium tracking-[0.3em] uppercase">
              Fique por dentro
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#530312] font-serif mt-2 mb-3">
              Receba novidades <span className="text-[#c69ba4]">jurídicas</span>
            </h2>
            <p className="text-[#530312]/60 text-sm sm:text-base mb-7">
              Cadastre-se e receba informativos jurídicos diretamente no seu e-mail, sem spam.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-xl border border-[#cbd5e1] text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none bg-white"
              />
              <button className="px-6 py-3 bg-[#790229] hover:bg-[#5c0120] text-white font-semibold rounded-xl text-sm transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap">
                Cadastrar
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
