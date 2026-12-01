export const SITE = {
  name: "Comunidade Guardiões",
  shortName: "Guardiões MD",
  founder: "Dr. Santiago Vecina",
  founderRole: "Médico · Autor · Ultraman finisher · Fundador da Comunidade Guardiões",
  promise: "Você guardou a vida de milhares. Chegou a sua vez.",
  positioning:
    "Ensino médicos a fazerem por si mesmos o que juraram fazer pelos outros: cuidar. Tempo, corpo, família, negócio e propósito — com método, não com motivação.",
  location: "Brasil · EUA",
  ebookPath: `${import.meta.env.BASE_URL}assets/as-10-horas-escondidas.pdf`,
  /**
   * Preencha com o número internacional, apenas dígitos (ex.: 5511999999999).
   * Enquanto estiver vazio, os CTAs de WhatsApp levam ao formulário da página.
   */
  whatsappNumber: "",
  socials: {
    instagram: "https://www.instagram.com/drsantiagovecina/",
    youtube: "https://www.youtube.com/@drsantiagovecina",
    linkedin: "https://www.linkedin.com/in/drsantiagovecina/",
  },
  nav: [
    { label: "Manifesto", href: "/manifesto" },
    { label: "Sobre", href: "/sobre" },
    { label: "Comunidade", href: "/comunidade" },
    { label: "Desafio 21 Dias", href: "/desafio" },
    { label: "Diagnóstico", href: "/diagnostico" },
    { label: "Ebook", href: "/ebook" },
  ],
} as const;

export const EAST_COAST = {
  name: "East Coast Medical Experience",
  edition: "Edição Miami · Fundadores",
  url: "https://metadoc-sfyxrgsj.manus.space/founders",
  fairName: "VIVA Health and Wellness",
  fairUrl: "https://metadoc-sfyxrgsj.manus.space/viva",
  description:
    "O encontro presencial da Comunidade Guardiões em Miami. Uma experiência para médicos que querem construir o próximo nível com pares, método e presença.",
} as const;

export function whatsappLink(message: string): string | null {
  if (!SITE.whatsappNumber) return null;
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TERRITORIES = [
  {
    id: "tempo",
    roman: "I",
    name: "Tempo",
    question: "A sua agenda pertence a quem?",
    pain: "Plantões, consultório, gestão e mensagens. O dia termina e você não sabe onde as horas foram parar.",
    promise: "Soberania de agenda: blocos protegidos, delegação mínima e um não estratégico.",
  },
  {
    id: "corpo",
    roman: "II",
    name: "Corpo",
    question: "Você prescreve o que não faz por si?",
    pain: "Sono fragmentado, exames adiados, energia em queda. O curador que trata todos, menos a si mesmo.",
    promise: "Uma armadura física compatível com plantão: sono, treino mínimo eficaz e exames de base.",
  },
  {
    id: "familia",
    roman: "III",
    name: "Família",
    question: "Você está presente — mas está aqui?",
    pain: "A casa aprendeu a não esperar. A presença física chegou, mas a cabeça ficou no hospital.",
    promise: "Rituais inegociáveis de presença, sem culpa e sem prometer o que a rotina não sustenta.",
  },
  {
    id: "negocio",
    roman: "IV",
    name: "Negócio",
    question: "Sua clínica é um ativo ou uma prisão dourada?",
    pain: "Se você para, tudo para. A receita depende da sua presença e o negócio virou um emprego de 14 horas.",
    promise: "Arquitetura antifrágil: processos, equipe e fontes de renda que não passam por você.",
  },
  {
    id: "proposito",
    roman: "V",
    name: "Propósito",
    question: "Você ainda se lembra por que escolheu medicina?",
    pain: "A vocação virou esteira. Você atende por obrigação, identidade e medo — não mais por chamado.",
    promise: "Clareza de direção: uma vida que caiba nos seus valores, não apenas na sua agenda.",
  },
] as const;

export const CREDENTIALS = [
  { value: "5", label: "livros publicados" },
  { value: "2×", label: "burnout superado" },
  { value: "Ultraman", label: "finisher" },
  { value: "BR · US", label: "atuação internacional" },
] as const;
