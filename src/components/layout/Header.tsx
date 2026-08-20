"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FaInstagram, FaWhatsapp, FaGavel, FaPhone } from "react-icons/fa";
import { GiEnvelope } from "react-icons/gi";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Início",       href: "/",            icon: "🏛️", desc: "Página principal" },
  { name: "Sobre",        href: "/sobre",        icon: "⚖️",  desc: "Conheça a Dra. Heloisa" },
  { name: "Serviços",     href: "/servicos",     icon: "📋", desc: "Áreas de atuação" },
  { name: "Informativos", href: "/informativos", icon: "📰", desc: "Artigos jurídicos" },
  { name: "Contato",      href: "/contato",      icon: "✉️",  desc: "Fale conosco" },
];

const HamburgerIcon = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 5, width: 22, alignItems: "center" }}>
    <span style={{ display: "block", height: 3, width: 22, backgroundColor: "#530312", borderRadius: 2 }} />
    <span style={{ display: "block", height: 3, width: 22, backgroundColor: "#530312", borderRadius: 2 }} />
    <span style={{ display: "block", height: 3, width: 22, backgroundColor: "#530312", borderRadius: 2 }} />
  </div>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* ══════════ HEADER ══════════ */}
      <header
        className="sticky inset-x-0 top-0 z-[100] w-full border-b border-white/15 bg-[#c69ba4]/95 backdrop-blur-md"
        style={{
          margin: 0,
          padding: 0,
          boxShadow: scrolled ? "0 6px 24px rgba(83,3,18,0.22)" : "0 3px 14px rgba(83,3,18,0.12)",
          transition: "box-shadow 0.3s, background-color 0.3s",
        }}
      >
        {/* Faixa vinho no topo */}
        <div style={{ height: 2, background: "linear-gradient(to right, #790229, #c69ba4, #790229)" }} />

        <div className="mx-auto max-w-7xl px-1 xs:px-2 sm:px-4 md:px-6 lg:px-8">
          <div className="flex min-w-0 items-center justify-between gap-2 py-2 sm:gap-3 sm:py-2.5 lg:min-h-[72px]">

            {/* Logo + nome */}
            <Link href="/" onClick={closeMenu} className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden sm:gap-3 lg:mr-1">
              <div className="flex min-w-0 max-w-[8.5rem] flex-1 flex-col sm:max-w-none">
                <span className="text-white font-serif font-bold leading-tight text-xs xs:text-sm sm:text-base lg:text-lg truncate">
                  Heloisa Nascimento
                </span>
                <span className="text-white/65 text-[8px] xs:text-[9px] sm:text-[10px] uppercase tracking-[0.12em] xs:tracking-[0.15em] sm:tracking-[0.2em] truncate">
                  Advocacia
                </span>
              </div>
            </Link>

            {/* Nav desktop */}
            <nav className="hidden lg:flex items-center gap-1 rounded-2xl border border-white/15 bg-white/10 p-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative px-4 py-2.5 text-sm font-medium rounded-xl tracking-wide transition-all duration-200 ${
                      isActive
                        ? "bg-white text-[#790229] shadow-sm"
                        : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-white rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA desktop */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3">
              <a
                href="https://wa.me/558296351427"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-white/85 transition-colors hover:bg-white/10 hover:text-white xl:text-sm"
              >
                <FaPhone className="text-xs" />
                <span className="hidden xl:inline">(82) 9 9635-1427</span>
              </a>
              <Link
                href="/contato"
                className="flex items-center gap-2 rounded-xl bg-[#790229] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#5c0120] hover:-translate-y-0.5 hover:shadow-lg xl:px-5 xl:text-sm whitespace-nowrap"
              >
                <FaGavel className="text-xs" />
                <span className="hidden sm:inline">Agendar</span>
              </Link>
            </div>

            {/* Botão hambúrguer — visível até a largura desktop */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              className="flex shrink-0 items-center justify-center rounded-xl border border-[#790229]/20 bg-white p-0 shadow-md transition-colors duration-200 hover:bg-[#f8eef0] focus-visible:ring-2 focus-visible:ring-[#790229] lg:hidden"
              style={{
                width: 44,
                height: 44,
                minWidth: 44,
                maxWidth: 44,
                minHeight: 44,
                maxHeight: 44,
                lineHeight: 0,
              }}
            >
              {isMenuOpen ? <IoClose size={22} color="#530312" /> : <HamburgerIcon />}
            </button>
          </div>
        </div>

        {/* Linha base */}
        <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.1)" }} />
      </header>

      {/* ══════════ MENU MOBILE ══════════ */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/55 z-[55]"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Painel branco com estilo das páginas internas */}
            <motion.aside
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed inset-y-0 right-0 z-[60] flex max-w-[100vw] flex-col overflow-hidden shadow-2xl"
              style={{
                width: "min(320px, 100vw)",
                height: "100svh",
                maxHeight: "100svh",
                minHeight: 0,
                backgroundColor: "#ffffff",
              }}
            >

              {/* Cabeçalho branco */}
              <div
                className="flex items-center justify-between px-3 xs:px-4 py-3 flex-shrink-0"
                style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #f0e8ea" }}
              >
                {/* Monograma pequeno + nome */}
                <div className="flex items-center gap-2 xs:gap-3 min-w-0 flex-1">
                  <div className="min-w-0">
                    <p className="text-[#530312] font-serif font-bold text-xs xs:text-sm leading-tight truncate">
                      Heloisa Nascimento
                    </p>
                    <p className="text-[#790229] text-[9px] xs:text-[10px] uppercase tracking-wider truncate">
                      OAB/AL 23.428
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="flex items-center justify-center rounded-lg transition-all duration-200 flex-shrink-0"
                  style={{ width: 32, height: 32, minWidth: 32, backgroundColor: "#f7eef0", color: "#790229" }}
                >
                  <IoClose size={18} />
                </button>
              </div>

              {/* Conteúdo scrollável */}
              <div className="min-h-0 flex-1 overflow-y-auto scroll-smooth">

                {/* Links de navegação */}
                <div className="px-3 xs:px-4 pt-4 pb-2">
                  <p className="text-[#530312]/40 text-[10px] font-semibold uppercase tracking-[0.25em] px-2 mb-3">
                    Navegação
                  </p>
                  <div className="space-y-1">
                    {menuItems.map((item, i) => {
                      const isActive = pathname === item.href;
                      return (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.25 }}
                        >
                            <Link
                            href={item.href}
                              onClick={closeMenu}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                              isActive
                                ? "bg-[#f8f9fc] border border-[#c69ba4]/40"
                                : "hover:bg-[#f8f9fc] border border-transparent hover:border-[#e5e9f0]"
                            }`}
                          >
                            {/* Ícone quadrado */}
                            <div
                              className={`flex items-center justify-center rounded-xl text-xl flex-shrink-0 ${
                                isActive ? "bg-[#790229]" : "bg-[#f0e8ea]"
                              }`}
                              style={{ width: 42, height: 42 }}
                            >
                              <span role="img" aria-hidden="true" className={isActive ? "grayscale brightness-[5]" : ""}>
                                {item.icon}
                              </span>
                            </div>

                            {/* Texto */}
                            <div className="flex-1 min-w-0">
                              <p className={`font-serif font-bold text-base leading-tight ${
                                isActive ? "text-[#790229]" : "text-[#530312]"
                              }`}>
                                {item.name}
                              </p>
                              <p className="text-[#530312]/45 text-xs mt-0.5 truncate">
                                {item.desc}
                              </p>
                            </div>

                            {/* Seta */}
                            <svg
                              className={`flex-shrink-0 transition-all duration-200 ${
                                isActive
                                  ? "text-[#790229]"
                                  : "text-[#530312]/20 group-hover:text-[#c69ba4] group-hover:translate-x-0.5"
                              }`}
                              width="16" height="16" viewBox="0 0 24 24" fill="none"
                              stroke="currentColor" strokeWidth="2.5"
                            >
                              <path d="M9 18l6-6-6-6" />
                            </svg>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* CTA Agendar */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="px-4 pt-2 pb-4"
                >
                  <Link
                    href="/contato"
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#790229] hover:bg-[#5c0120] text-white font-bold rounded-xl text-sm transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <FaGavel className="text-xs" />
                    Agendar Consulta Gratuita
                  </Link>
                </motion.div>

                {/* Divisor */}
                <div className="mx-4 h-px bg-[#e5e9f0]" />

                {/* Contato rápido */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="px-4 pt-4 pb-2"
                >
                  <p className="text-[#530312]/40 text-[10px] font-semibold uppercase tracking-[0.25em] px-2 mb-3">
                    Contato Rápido
                  </p>
                  <div className="space-y-2">
                    <a
                      href="tel:+5582996351427"
                      className="flex items-center gap-3 px-3 py-3 rounded-xl bg-[#f8f9fc] hover:bg-[#e5e9f0] border border-[#e5e9f0] transition-colors duration-200"
                    >
                      <div className="w-9 h-9 bg-[#790229] rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaPhone className="text-white text-sm" />
                      </div>
                      <div>
                        <p className="text-[#530312] font-semibold text-sm">(82) 9 9635-1427</p>
                        <p className="text-[#530312]/45 text-xs">Toque para ligar</p>
                      </div>
                    </a>

                    <a
                      href="https://wa.me/558296351427"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-3 py-3 rounded-xl bg-[#f0fdf4] hover:bg-[#dcfce7] border border-green-100 transition-colors duration-200"
                    >
                      <div className="w-9 h-9 bg-[#25D366] rounded-lg flex items-center justify-center flex-shrink-0">
                        <FaWhatsapp className="text-white text-sm" />
                      </div>
                      <div>
                        <p className="text-[#166534] font-semibold text-sm">WhatsApp</p>
                        <p className="text-[#166534]/60 text-xs">Atendimento rápido</p>
                      </div>
                    </a>

                    <a
                      href="mailto:heloisanascimentto.adv@gmail.com"
                      className="flex items-center gap-3 px-3 py-3 rounded-xl bg-[#f8f9fc] hover:bg-[#e5e9f0] border border-[#e5e9f0] transition-colors duration-200"
                    >
                      <div className="w-9 h-9 bg-[#c69ba4] rounded-lg flex items-center justify-center flex-shrink-0">
                        <GiEnvelope className="text-white text-sm" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[#530312] font-semibold text-sm">E-mail</p>
                        <p className="text-[#530312]/45 text-xs truncate">heloisanascimentto.adv@gmail.com</p>
                      </div>
                    </a>
                  </div>
                </motion.div>

                {/* Redes sociais */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="px-4 pt-4 pb-6"
                >
                  <p className="text-[#530312]/40 text-[10px] font-semibold uppercase tracking-[0.25em] px-2 mb-3">
                    Redes Sociais
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { href: "https://instagram.com/heloisanacimentoadv", Icon: FaInstagram, label: "Instagram", user: "@heloisanacimentoadv", color: "#E4405F" },
                      { href: "https://wa.me/558296351427", Icon: FaWhatsapp, label: "WhatsApp", user: "(82) 9 9635-1427", color: "#25D366" },
                    ].map(({ href, Icon, label, user, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-2 p-4 bg-[#f8f9fc] hover:bg-[#e5e9f0] rounded-xl border border-[#e5e9f0] hover:border-[#c69ba4]/30 transition-all duration-200"
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: color }}
                        >
                          <Icon className="text-white text-lg" />
                        </div>
                        <p className="text-[#530312] font-semibold text-xs">{label}</p>
                        <p className="text-[#530312]/40 text-[10px] text-center leading-tight">{user}</p>
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Rodapé */}
              <div className="px-3 xs:px-4 py-2 xs:py-3 bg-[#f8f9fc] border-t border-[#e5e9f0] flex-shrink-0">
                <p className="text-[#530312]/35 text-[8px] xs:text-[9px] text-center tracking-wide leading-tight">
                  OAB/AL 23.428 · HN Advocacia
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
