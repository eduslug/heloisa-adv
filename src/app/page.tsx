"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGavel, FaUserTie, FaWhatsapp, FaPhone, FaCheckCircle,
         FaHome, FaBalanceScale, FaFileSignature, FaLaptop, FaHospital } from "react-icons/fa";
import { GiFamilyHouse, GiEnvelope, GiPhone } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import { services, socialLinks } from "../domain/servicesData";
import CtaSection from "@/components/shared/CtaSection";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

// Card de serviço — igual ao padrão das páginas internas
const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  const IconComponent = service.icon2;
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="group bg-white rounded-2xl border border-[#e5e9f0] shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden flex flex-col"
    >
      <div className="h-1 w-full bg-gradient-to-r from-[#c69ba4] to-[#b58a93] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="flex flex-col flex-1 p-7 lg:p-8">
        <div className="relative mb-6 inline-block">
          <div className="absolute inset-0 bg-[#c69ba4]/10 rounded-xl blur-md group-hover:blur-lg transition-all duration-500" />
          <div className="relative w-14 h-14 bg-gradient-to-br from-[#f8f9fc] to-white rounded-xl flex items-center justify-center border border-[#e5e9f0] group-hover:border-[#c69ba4]/30 transition-all duration-500">
            {IconComponent ? (
              <IconComponent className="text-xl text-[#530312] group-hover:text-[#c69ba4] transition-colors duration-500" />
            ) : (
              <span className="text-xl text-[#530312] group-hover:text-[#c69ba4] transition-colors duration-500">✦</span>
            )}
          </div>
        </div>
        <h3 className="text-lg md:text-xl font-bold text-[#530312] mb-3 font-serif group-hover:text-[#c69ba4] transition-colors duration-500 leading-snug">
          {service.title}
        </h3>
        <p className="text-[#530312]/65 mb-5 leading-relaxed text-sm border-b border-[#e5e9f0] pb-5 flex-grow">
          {service.description}
        </p>
        <ul className="space-y-2 mb-6">
          {service.benefits.map((benefit: string, idx: number) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#530312]">
              <FaCheckCircle className="text-[#c69ba4] mt-0.5 shrink-0 text-xs" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/servicos"
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#c69ba4]/40 text-[#530312] hover:bg-[#c69ba4] hover:text-white hover:border-[#c69ba4] transition-all duration-300 text-sm font-semibold mt-auto group/btn"
        >
          Saiba mais
          <IoIosArrowForward className="group-hover/btn:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>
    </motion.div>
  );
};

// Card de Rede Social
const SocialCard = ({ social }: { social: any }) => {
  const IconComponent = social.icon;
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center gap-2 p-5 bg-[#e5e9f0] hover:bg-[#d1d9e8] rounded-xl transition-all duration-300 group hover:-translate-y-0.5"
    >
      {IconComponent ? (
        <IconComponent className="text-xl text-[#530312] group-hover:text-[#c69ba4] transition-colors" />
      ) : (
        <span className="text-xl text-[#530312]">🔗</span>
      )}
      <span className="font-semibold text-[#530312] text-sm">{social.name}</span>
      <span className="text-xs text-[#530312]/55">{social.username}</span>
    </a>
  );
};

export default function Home() {
  const [profileImageError, setProfileImageError] = useState(false);
  const [currentImageSrc, setCurrentImageSrc] = useState("/images/IMG_9810.JPG.jpeg");
  const [formEnviado, setFormEnviado] = useState(false);

  const imageAttempts = [
    "/images/IMG_9810.JPG.jpeg",
    "/images/advogada.jpeg",
    "/images/IMG_9770.JPG.jpeg",
  ];

  const handleImageError = () => {
    const idx = imageAttempts.indexOf(currentImageSrc);
    if (idx < imageAttempts.length - 1) setCurrentImageSrc(imageAttempts[idx + 1]);
    else setProfileImageError(true);
  };

  return (
    <main className="min-h-screen bg-white font-serif">

      {/* ══════════════════════════════════════════
          HERO — fundo vinho + monograma visível
      ══════════════════════════════════════════ */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#790229] via-[#890229] to-[#91022f] px-4 pt-28 xs:pt-32 sm:px-6 md:pt-36">

        {/* Monograma de fundo */}
        <img
          aria-hidden="true"
          src="/images/monograma-hn.png"
          alt=""
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: "min(85vw, 680px)", height: "auto",
            opacity: 0.13, pointerEvents: "none", userSelect: "none", zIndex: 0,
          }}
        />
        <div className="absolute inset-0 bg-black/20 z-[1]" />
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/20 to-transparent z-[1]" />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-2 py-12 sm:px-4 sm:py-14 md:px-8 md:py-20">
          <div className="flex flex-col items-center gap-9 text-center md:gap-11">

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 sm:gap-3"
            >
              <div className="h-px w-4 bg-[#c69ba4] sm:w-8" />
              <span className="text-[#fffafb]/75 text-[10px] font-medium tracking-[0.2em] uppercase sm:text-xs sm:tracking-[0.3em]">
                Advocacia & Consultoria
              </span>
              <div className="h-px w-4 bg-[#c69ba4] sm:w-8" />
            </motion.div>

            {/* Foto circular */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-full bg-[#FFD700]/20 blur-xl" />
              <div
                className="relative rounded-full overflow-hidden"
                style={{
                  width: "clamp(180px, 38vw, 260px)",
                  height: "clamp(180px, 38vw, 260px)",
                  border: "4px solid #FFD700",
                  boxShadow: "0 0 40px rgba(212,175,55,0.5)",
                }}
              >
                {!profileImageError ? (
                  <img
                    src={currentImageSrc}
                    alt="Dra. Heloisa Nascimento"
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#790229] to-[#91022f]">
                    <FaUserTie className="text-6xl text-[#FFD700]" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Nome e cargo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col items-center gap-2"
            >
              <h1 className="px-2 text-2xl font-bold leading-tight text-white font-serif sm:px-4 sm:text-4xl md:text-5xl">
                Dra. Heloísa Nascimento
              </h1>
              <p className="text-[#c69ba4] text-sm xs:text-base sm:text-lg md:text-xl font-light tracking-wide">
                Advocacia Especializada
              </p>
              <div className="flex items-center gap-3 mt-1">
                <div className="w-8 h-px bg-[#c69ba4]/50" />
                <span className="text-[#fffafb]/55 text-xs tracking-[0.2em] uppercase">OAB/AL 23.428</span>
                <div className="w-8 h-px bg-[#c69ba4]/50" />
              </div>
            </motion.div>

            {/* Botões */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex w-full max-w-[22rem] flex-col gap-3 px-2 sm:w-auto sm:max-w-none sm:flex-row sm:px-0"
            >
              <Link
                href="/contato"
                className="group relative z-10 flex min-h-12 w-full min-w-0 items-center justify-center gap-2.5 rounded-xl border border-[#f5dfe4] bg-[#f7dce2] px-5 py-3 font-semibold font-serif text-sm text-[#530312] shadow-[0_10px_24px_rgba(25,0,8,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_30px_rgba(25,0,8,0.28)] sm:w-auto sm:min-w-[13rem] sm:px-6"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#790229] text-[#f7dce2] transition-colors duration-300 group-hover:bg-[#c69ba4] group-hover:text-[#530312]">
                  <FaGavel className="shrink-0 text-xs" />
                </span>
                <span className="sm:hidden">Consultoria</span>
                <span className="hidden sm:inline">Consultoria Especializada</span>
                <IoIosArrowForward className="text-base text-[#790229] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/sobre"
                className="group relative z-10 flex min-h-12 w-full min-w-0 items-center justify-center gap-2.5 rounded-xl border border-[#e7b9c3]/80 bg-[#530312]/20 px-5 py-3 font-semibold font-serif text-sm text-white shadow-[0_8px_20px_rgba(25,0,8,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f7dce2] hover:bg-[#f7dce2] hover:text-[#530312] hover:shadow-[0_14px_30px_rgba(25,0,8,0.24)] sm:w-auto sm:min-w-[13rem] sm:px-6"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f7dce2]/50 text-[#f7dce2] transition-colors duration-300 group-hover:border-[#790229] group-hover:bg-[#790229] group-hover:text-white">
                  <FaUserTie className="text-xs" />
                </span>
                <span className="sm:hidden">Nossa História</span>
                <span className="hidden sm:inline">Conheça Nossa História</span>
                <IoIosArrowForward className="text-base text-[#f7dce2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#790229]" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-[#fffafb]/25 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2.5 bg-[#c69ba4]/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          SOBRE — resumo do escritório
      ══════════════════════════════════════════ */}
      <section className="py-12 xs:py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 xs:px-5 sm:px-6 md:px-10 lg:px-14 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Texto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-3 mb-5">
                <div className="w-6 h-px bg-[#c69ba4]" />
                <span className="text-[#530312]/55 text-xs font-medium tracking-[0.3em] uppercase">O Escritório</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#530312] font-serif mb-5 leading-tight">
                HN Advocacia &<br />
                <span className="text-[#c69ba4]">Consultoria Jurídica</span>
              </h2>
              <div className="w-14 h-0.5 bg-[#c69ba4] mb-6" />
              <p className="text-[#530312]/70 text-base leading-relaxed mb-4">
                Um escritório comprometido com a excelência técnica, a ética e a entrega de
                soluções jurídicas inteligentes. Combinamos a agilidade do atendimento digital
                com a proximidade e o acolhimento do presencial.
              </p>
              <p className="text-[#530312]/70 text-base leading-relaxed mb-8">
                Cada demanda é tratada com rigor técnico para assegurar a proteção de direitos
                e o equilíbrio nas relações jurídicas — seja em reuniões presenciais ou através
                de nossas plataformas virtuais.
              </p>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 text-center">
                {[
                  { num: "6", label: "Áreas de atuação" },
                  { num: "AL", label: "OAB 23.428" },
                  { num: "100%", label: "Dedicação ao cliente" },
                ].map(({ num, label }) => (
                  <div key={label} className="bg-[#f8f9fc] rounded-xl p-4 border border-[#e5e9f0]">
                    <p className="text-2xl font-bold text-[#790229] font-serif">{num}</p>
                    <p className="text-[#530312]/55 text-xs mt-1 leading-snug">{label}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#790229] hover:bg-[#5c0120] text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg"
              >
                Conheça mais sobre nós
                <IoIosArrowForward className="text-xs" />
              </Link>
            </motion.div>

            {/* Cards de diferenciais */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[
                { icon: FaCheckCircle, title: "Atendimento Personalizado", desc: "Cada caso é único e tratado com atenção individual." },
                { icon: FaLaptop, title: "Digital + Presencial", desc: "Maceió-AL e online para todo o Brasil." },
                { icon: FaBalanceScale, title: "Rigor Técnico", desc: "Excelência e ética em cada demanda." },
                { icon: FaGavel, title: "Consulta Gratuita", desc: "Primeira análise sem custo para você." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-[#f8f9fc] rounded-2xl p-5 border border-[#e5e9f0] hover:border-[#c69ba4]/30 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-[#e5e9f0] mb-3">
                    <item.icon className="text-[#790229] text-base" />
                  </div>
                  <h3 className="text-[#530312] font-bold text-sm font-serif mb-1">{item.title}</h3>
                  <p className="text-[#530312]/55 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          ÁREAS DE ATUAÇÃO
      ══════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f8f9fc] to-white relative overflow-hidden">
        {/* Decorações */}
        <div className="absolute top-0 inset-x-[8%] h-px bg-gradient-to-r from-transparent via-[#c69ba4]/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-[8%] h-px bg-gradient-to-r from-transparent via-[#c69ba4]/30 to-transparent" />
        <div className="absolute top-8 left-[8%] w-14 h-14 border-l-2 border-t-2 border-[#c69ba4]/20 hidden sm:block" />
        <div className="absolute bottom-8 right-[8%] w-14 h-14 border-r-2 border-b-2 border-[#c69ba4]/20 hidden sm:block" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14 md:mb-16"
          >
            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="w-12 h-px bg-[#c69ba4]/50" />
              <span className="text-[#530312]/55 font-medium tracking-[0.3em] text-xs uppercase">Prática Jurídica</span>
              <div className="w-12 h-px bg-[#c69ba4]/50" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#530312] font-serif leading-tight mt-2 mb-4">
              Áreas de <span className="text-[#c69ba4]">Atuação</span>
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c69ba4] to-[#b58a93] mx-auto mb-5" />
            <p className="text-[#530312]/60 text-base sm:text-lg font-light max-w-xl mx-auto leading-relaxed">
              Advocacia estratégica em Cível, Família, Previdenciário, Trabalhista, Digital e Saúde
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#790229] hover:bg-[#5c0120] text-white font-semibold rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg"
            >
              Ver todos os serviços
              <IoIosArrowForward className="text-xs" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CONTATO
      ══════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-[#e5e9f0] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #530312 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-14"
          >
            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="w-12 h-px bg-[#c69ba4]/50" />
              <span className="text-[#530312]/55 font-medium tracking-[0.3em] text-xs uppercase">Contato</span>
              <div className="w-12 h-px bg-[#c69ba4]/50" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#530312] font-serif mt-2">
              Fale com a Dra. Heloisa
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c69ba4] to-[#b58a93] mx-auto mt-5" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">

            {/* Formulário */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-[#cbd5e1]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#f8f9fc] rounded-xl flex items-center justify-center border border-[#e5e9f0]">
                    <FaUserTie className="text-[#c69ba4] text-lg" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#530312] font-serif">Envie sua mensagem</h3>
                    <p className="text-[#530312]/50 text-xs mt-0.5">Respondemos em até 24 horas úteis</p>
                  </div>
                </div>

                {formEnviado && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm"
                  >
                    ✓ Mensagem enviada! Entraremos em contato em breve.
                  </motion.div>
                )}

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setFormEnviado(true); setTimeout(() => setFormEnviado(false), 4000); }}>
                  <input type="text" placeholder="Nome completo" required
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all bg-white" />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="email" placeholder="E-mail" required
                      className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all bg-white" />
                    <input type="tel" placeholder="WhatsApp (com DDD)"
                      className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all bg-white" />
                  </div>
                  <select required defaultValue=""
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312]/70 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all bg-white">
                    <option value="" disabled>Selecione a área *</option>
                    <option value="civel">Direito Cível</option>
                    <option value="familia">Direito de Família e Sucessões</option>
                    <option value="previdenciario">Direito Previdenciário</option>
                    <option value="trabalhista">Direito Trabalhista</option>
                    <option value="digital">Direito Digital</option>
                    <option value="saude">Direito à Saúde</option>
                    <option value="outros">Outros</option>
                  </select>
                  <textarea rows={4} placeholder="Descreva brevemente sua situação" required
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-xl text-sm text-[#530312] placeholder:text-[#530312]/40 focus:ring-2 focus:ring-[#c69ba4] focus:border-transparent outline-none transition-all resize-none bg-white" />
                  <motion.button
                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#790229] hover:bg-[#5c0120] text-white font-bold rounded-xl transition-all text-base shadow-md hover:shadow-lg"
                  >
                    <FaGavel /> Solicitar Análise Gratuita <IoIosArrowForward />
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
              {/* WhatsApp destaque */}
              <a
                href="https://wa.me/558296351427"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-[#25D366] hover:bg-[#1ebe5c] rounded-2xl shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <FaWhatsapp className="text-white text-2xl" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg font-serif">Chamar no WhatsApp</p>
                  <p className="text-white/80 text-sm">(82) 9 9635-1427 · Atendimento rápido</p>
                </div>
                <IoIosArrowForward className="text-white ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Localização */}
              <div className="bg-white p-6 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h4 className="text-base font-bold text-[#530312] font-serif mb-3 flex items-center gap-2">
                  <span className="text-[#c69ba4]">📍</span> Localização
                </h4>
                <p className="text-[#530312]/65 text-sm leading-relaxed">
                  Av. Dr. Fábio Wanderley, nº 2 — 1º andar<br />
                  Maceió — AL · CEP: 57072-760
                </p>
                <p className="text-xs text-[#530312]/45 mt-2">Atendimento também online para todo o Brasil</p>
              </div>

              {/* Horário */}
              <div className="bg-white p-6 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h4 className="text-base font-bold text-[#530312] font-serif mb-3 flex items-center gap-2">
                  <span className="text-[#c69ba4]">🕒</span> Horário
                </h4>
                <div className="flex justify-between items-center py-2 border-b border-[#e5e9f0]">
                  <span className="text-[#530312]/70 text-sm">Segunda a Sexta</span>
                  <span className="text-[#530312] font-semibold text-sm">8h às 18h</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#530312]/70 text-sm">Sábado e Domingo</span>
                  <span className="text-[#530312]/35 font-semibold text-sm">Fechado</span>
                </div>
              </div>

              {/* Redes Sociais */}
              <div className="bg-white p-6 rounded-2xl shadow-md border border-[#cbd5e1]">
                <h4 className="text-base font-bold text-[#530312] font-serif mb-4 flex items-center gap-2">
                  <span className="text-[#c69ba4]">✦</span> Redes Sociais
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social) => (
                    <SocialCard key={social.name} social={social} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer className="bg-[#790229] text-[#fffafb] pt-16 pb-8 relative overflow-hidden">
        <img
          aria-hidden="true"
          src="/images/monograma-hn.png"
          alt=""
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: "min(65%, 420px)", height: "auto",
            opacity: 0.12, pointerEvents: "none", userSelect: "none", zIndex: 0,
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 xl:px-16" style={{ zIndex: 1 }}>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c69ba4]/30 to-transparent mb-12" />

          <div className="grid md:grid-cols-12 gap-10 mb-12">
            <div className="md:col-span-5">
              <h3 className="text-xl font-bold text-[#c69ba4] mb-3 font-serif tracking-wide">
                HN Advocacia & Consultoria
              </h3>
              <div className="w-10 h-0.5 bg-[#c69ba4]/50 mb-4" />
              <p className="text-[#fffafb]/65 text-sm leading-relaxed max-w-sm">
                Combinamos a agilidade do atendimento digital com a proximidade do presencial,
                oferecendo consultoria personalizada com excelência técnica, ética e estratégia.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-semibold text-[#c69ba4] mb-4 text-sm uppercase tracking-wider font-serif">
                Áreas de Atuação
              </h4>
              <ul className="space-y-2.5 text-sm text-[#fffafb]/65">
                {["Direito Cível", "Direito de Família e Sucessões", "Direito Previdenciário", "Direito Trabalhista", "Direito Digital", "Direito à Saúde"].map((area) => (
                  <li key={area} className="hover:text-[#c69ba4] transition-colors cursor-pointer flex items-center gap-2">
                    <span className="text-[#c69ba4]/50 text-xs">›</span> {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-semibold text-[#c69ba4] mb-4 text-sm uppercase tracking-wider font-serif">
                Contato
              </h4>
              <ul className="space-y-3 text-sm text-[#fffafb]/65">
                <li>
                  <a href="tel:+5582996351427" className="flex items-center gap-2.5 hover:text-[#c69ba4] transition-colors">
                    <GiPhone className="text-[#c69ba4] shrink-0" /> (82) 9 9635-1427
                  </a>
                </li>
                <li>
                  <a href="mailto:heloisanascimentto.adv@gmail.com" className="flex items-start gap-2.5 hover:text-[#c69ba4] transition-colors break-all">
                    <GiEnvelope className="text-[#c69ba4] shrink-0 mt-0.5" /> heloisanascimentto.adv@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/558296351427" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-[#c69ba4] transition-colors">
                    <span className="text-green-400 shrink-0">✓</span> WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-[#fffafb]/45 text-xs">
                  📍 Av. Dr. Fábio Wanderley, nº 2, 1º andar — Maceió/AL
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#fffafb]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-[#fffafb]/40">
              © 2025 HN Advocacia & Consultoria Jurídica. Todos os direitos reservados.
            </p>
            <p className="text-xs text-[#fffafb]/40">OAB/AL 23.428</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        h1,h2,h3,h4,h5,h6,.font-serif { font-family: 'Cormorant Garamond', serif; }
      `}</style>
    </main>
  );
}
