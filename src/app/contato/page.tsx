"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGavel, FaPhone, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { GiEnvelope } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import PageHero from "@/components/shared/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const horarios = [
  { dia: "Segunda a Sexta", hora: "8h às 18h", aberto: true },
  { dia: "Sábado", hora: "Fechado", aberto: false },
  { dia: "Domingo e Feriados", hora: "Fechado", aberto: false },
];

export default function ContatoPage() {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
  };

  return (
    <main className="min-h-screen bg-white font-serif">
      <PageHero
        label="Fale conosco"
        title="Entre em"
        highlight="Contato"
        subtitle="Atendimento presencial em Maceió-AL e online para todo o Brasil. Estamos prontos para ouvir você."
      />

      {/* ── Cards de contato rápido ── */}
      <section className="py-12 bg-white border-b border-[#e5e9f0]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                icon: FaPhone,
                titulo: "Telefone",
                valor: "(82) 9 9635-1427",
                sub: "Toque para ligar",
                link: "tel:+5582996351427",
                linkLabel: "Ligar agora",
                bg: "bg-[#790229]",
              },
              {
                icon: GiEnvelope,
                titulo: "E-mail",
                valor: "heloisanascimentto.adv@gmail.com",
                sub: "Respondemos em até 24h úteis",
                link: "mailto:heloisanascimentto.adv@gmail.com",
                linkLabel: "Enviar e-mail",
                bg: "bg-[#c69ba4]",
              },
            ].map((card, i) => (
              <motion.div
                key={card.titulo}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-[#f8f9fc] rounded-2xl p-6 border border-[#e5e9f0] flex items-start gap-5 hover:border-[#c69ba4]/30 hover:shadow-sm transition-all duration-300"
              >
                <div className={`w-12 h-12 ${card.bg} rounded-xl flex items-center justify-center shadow-md shrink-0`}>
                  <card.icon className="text-white text-lg" />
                </div>
                <div className="min-w-0">
                  <p className="text-[#530312]/50 text-xs font-medium tracking-[0.2em] uppercase mb-1">
                    {card.titulo}
                  </p>
                  <p className="text-[#530312] font-semibold text-base font-serif break-all">{card.valor}</p>
                  <p className="text-[#530312]/50 text-xs mt-0.5">{card.sub}</p>
                  <a
                    href={card.link}
                    className="inline-flex items-center gap-1.5 text-[#790229] text-sm font-medium mt-2 hover:gap-2.5 transition-all duration-200"
                  >
                    {card.linkLabel} <IoIosArrowForward className="text-xs" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <motion.a
            href="https://wa.me/558296351427"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="flex items-center justify-center gap-3 w-full mt-5 px-6 py-4 bg-[#25D366] hover:bg-[#1ebe5c] text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg text-base"
          >
            <FaWhatsapp className="text-xl" />
            Chamar no WhatsApp agora
            <IoIosArrowForward />
          </motion.a>
        </div>
      </section>

      {/* ── Formulário + Info ── */}
      <section className="py-16 md:py-24 bg-[#e5e9f0] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #530312 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 items-start">

            {/* Formulário */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-[#cbd5e1]">
                <h2 className="text-2xl font-bold text-[#530312] font-serif mb-1">
                  Envie sua mensagem
                </h2>
                <p className="text-[#530312]/55 text-sm mb-7">
                  Respondemos em até 24 horas em dias úteis.
                </p>

                {enviado && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2"
                  >
                    ✓ Mensagem enviada! Entraremos em contato em breve.
                  </motion.div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input
                    required
                    type="text"
                    placeholder="Nome completo *"
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all duration-200 bg-white"
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="email"
                      placeholder="E-mail *"
                      className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all duration-200 bg-white"
                    />
                    <input
                      type="tel"
                      placeholder="WhatsApp (com DDD)"
                      className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all duration-200 bg-white"
                    />
                  </div>
                  <select
                    required
                    defaultValue=""
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312]/70 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all duration-200 bg-white"
                  >
                    <option value="" disabled>Selecione a área *</option>
                    <option value="civel">Direito Cível</option>
                    <option value="familia">Direito de Família e Sucessões</option>
                    <option value="previdenciario">Direito Previdenciário</option>
                    <option value="trabalhista">Direito Trabalhista</option>
                    <option value="digital">Direito Digital</option>
                    <option value="saude">Direito à Saúde</option>
                    <option value="outros">Outros</option>
                  </select>
                  <textarea
                    required
                    rows={4}
                    placeholder="Descreva brevemente sua situação *"
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all duration-200 resize-none bg-white"
                  />
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#790229] hover:bg-[#5c0120] text-white font-bold rounded-xl transition-all duration-300 text-base shadow-md hover:shadow-lg"
                  >
                    <FaGavel />
                    Solicitar Análise Gratuita
                    <IoIosArrowForward />
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Informações */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-5"
            >
              {/* Horário */}
              <div className="bg-white p-7 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h3 className="text-lg font-bold text-[#530312] font-serif mb-4 flex items-center gap-2">
                  <span className="text-[#c69ba4]">🕒</span> Horário de Atendimento
                </h3>
                <div className="space-y-0">
                  {horarios.map((h, i) => (
                    <div
                      key={h.dia}
                      className={`flex justify-between items-center py-3 ${i < horarios.length - 1 ? "border-b border-[#e5e9f0]" : ""}`}
                    >
                      <span className="text-[#530312]/70 text-sm">{h.dia}</span>
                      <span className={`text-sm font-semibold ${h.aberto ? "text-[#530312]" : "text-[#530312]/35"}`}>
                        {h.hora}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Localização */}
              <div className="bg-white p-7 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h3 className="text-lg font-bold text-[#530312] font-serif mb-3 flex items-center gap-2">
                  <span className="text-[#c69ba4]">📍</span> Localização
                </h3>
                <p className="text-[#530312]/65 text-sm leading-relaxed">
                  Av. Dr. Fábio Wanderley, nº 2 — 1º andar<br />
                  Maceió — AL<br />
                  CEP: 57072-760
                </p>
                <p className="text-xs text-[#530312]/45 mt-2">
                  Atendimento também online para todo o Brasil
                </p>
              </div>

              {/* Redes Sociais */}
              <div className="bg-white p-7 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h3 className="text-lg font-bold text-[#530312] font-serif mb-4 flex items-center gap-2">
                  <span className="text-[#c69ba4]">✦</span> Redes Sociais
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      href: "https://instagram.com/heloisanacimentoadv",
                      Icon: FaInstagram,
                      label: "Instagram",
                      user: "@heloisanacimentoadv",
                      bg: "bg-gradient-to-br from-[#E4405F] to-[#F56040]",
                    },
                    {
                      href: "https://wa.me/558296351427",
                      Icon: FaWhatsapp,
                      label: "WhatsApp",
                      user: "(82) 9 9635-1427",
                      bg: "bg-[#25D366]",
                    },
                  ].map(({ href, Icon, label, user, bg }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 p-4 bg-[#f8f9fc] hover:bg-[#e5e9f0] rounded-xl transition-all duration-200 group border border-[#e5e9f0] hover:border-[#c69ba4]/30"
                    >
                      <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center`}>
                        <Icon className="text-white text-base" />
                      </div>
                      <span className="text-[#530312] font-semibold text-xs">{label}</span>
                      <span className="text-[#530312]/45 text-[10px] text-center leading-tight">{user}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
