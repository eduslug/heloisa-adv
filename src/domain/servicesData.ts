import { GiFamilyHouse, GiHistogram } from "react-icons/gi";
import { FaBalanceScale, FaFileSignature, FaLaptop, FaHospital, FaHome } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import type { Service, SocialLink } from "./types";

export const services: Service[] = [
  {
    title: "Direito Cível",
    description: "Atuação estratégica e responsável na defesa de interesses individuais e patrimoniais, com foco na segurança de bens, negócios e relações contratuais.",
    icon: "🏛️",
    icon2: FaHome,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Direito Imobiliário e Possessório",
      "Elaboração e análise de contratos",
      "Responsabilidade Civil",
      "Reintegração de posse",
    ],
  },
  {
    title: "Direito de Família e Sucessões",
    description: "Abordagem humanizada para a resolução de conflitos familiares, priorizando a discrição e o respeito aos laços afetivos.",
    icon: "👪",
    icon2: GiFamilyHouse,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Divórcio consensual e litigioso",
      "Guarda, visitas e pensão alimentícia",
      "Inventários, partilhas",
      "Planejamento sucessório",
    ],
  },
  {
    title: "Direito Previdenciário",
    description: "Atuação estratégica na busca pelos seus direitos junto ao INSS, com foco na segurança do seu futuro.",
    icon: "📋",
    icon2: FaFileSignature,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Aposentadorias e auxílio-doença",
      "Salário-maternidade (MEI e desempregadas)",
      "BPC/LOAS",
      "Revisão de benefícios negados",
    ],
  },
  {
    title: "Direito Trabalhista",
    description: "Atuação combativa na defesa dos direitos do trabalhador, garantindo a justa reparação de irregularidades.",
    icon: "⚖️",
    icon2: FaBalanceScale,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Verbas rescisórias e horas extras",
      "Reconhecimento de vínculo empregatício",
      "Rescisão indireta",
      "Assédio moral e acidentes de trabalho",
    ],
  },
  {
    title: "Direito Digital",
    description: "Proteção jurídica e defesa de direitos diante de conflitos e violações ocorridas no ambiente virtual.",
    icon: "💻",
    icon2: FaLaptop,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Remoção de conteúdo indevido",
      "Danos morais por ofensas online",
      "Vazamento de dados e fraudes virtuais",
      "Proteção de privacidade",
    ],
  },
  {
    title: "Direito à Saúde",
    description: "Defesa jurídica especializada diante de negativas de cobertura e reajustes abusivos por parte dos planos de saúde.",
    icon: "🏥",
    icon2: FaHospital,
    color: "from-bordo-800 to-bordo-900",
    benefits: [
      "Negativas de cobertura de planos",
      "Urgências e liminares",
      "Cancelamentos indevidos",
      "Medicamentos e cirurgias negadas",
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "Instagram",
    icon: GiHistogram,
    url: "https://instagram.com/heloisanacimentoadv",
    username: "@heloisanacimentoadv",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    url: "https://wa.me/558296351427",
    username: "(82) 9 9635-1427",
  },
];
