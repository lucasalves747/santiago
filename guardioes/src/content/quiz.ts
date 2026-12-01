export type TerritoryId = "tempo" | "corpo" | "familia" | "negocio" | "proposito";

export type QuizOption = {
  label: string;
  score: number;
};

export type QuizQuestion = {
  id: string;
  territory: TerritoryId;
  prompt: string;
  hint?: string;
  options: QuizOption[];
};

export const TERRITORY_LABELS: Record<TerritoryId, string> = {
  tempo: "Tempo",
  corpo: "Corpo",
  familia: "Família",
  negocio: "Negócio",
  proposito: "Propósito",
};

export const TERRITORY_ORDER: TerritoryId[] = ["tempo", "corpo", "familia", "negocio", "proposito"];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "tempo-1",
    territory: "tempo",
    prompt: "Quantas horas você trabalha por semana, incluindo plantões, consultório, gestão e estudo?",
    options: [
      { label: "Menos de 40 horas", score: 10 },
      { label: "Entre 40 e 55 horas", score: 7 },
      { label: "Entre 55 e 70 horas", score: 4 },
      { label: "Mais de 70 horas", score: 0 },
    ],
  },
  {
    id: "tempo-2",
    territory: "tempo",
    prompt: "Você consegue tirar pelo menos 10 dias consecutivos de férias por ano sem sentir que tudo vai desmoronar?",
    options: [
      { label: "Sim, regularmente", score: 10 },
      { label: "Sim, mas com muita dificuldade", score: 6 },
      { label: "Não, mas estou trabalhando nisso", score: 2 },
      { label: "Não. Minha clínica depende 100% de mim", score: 0 },
    ],
  },
  {
    id: "tempo-3",
    territory: "tempo",
    prompt: "Você tem blocos de tempo protegidos na agenda — horários que não podem ser invadidos por trabalho ou emergências não urgentes?",
    options: [
      { label: "Sim, tenho e respeito", score: 10 },
      { label: "Tenho, mas frequentemente são invadidos", score: 5 },
      { label: "Não tenho, mas quero criar", score: 2 },
      { label: "Não tenho e nem sei como criar", score: 0 },
    ],
  },
  {
    id: "corpo-1",
    territory: "corpo",
    prompt: "Com que frequência você pratica atividade física estruturada, não apenas caminhar ou subir escadas?",
    options: [
      { label: "4 ou mais vezes por semana", score: 10 },
      { label: "2 a 3 vezes por semana", score: 7 },
      { label: "1 vez por semana ou menos", score: 3 },
      { label: "Não pratico há mais de 3 meses", score: 0 },
    ],
  },
  {
    id: "corpo-2",
    territory: "corpo",
    prompt: "Como você avalia a qualidade do seu sono na maioria das noites?",
    options: [
      { label: "Durmo 7–8h e acordo descansado", score: 10 },
      { label: "Durmo 6–7h e acordo razoavelmente bem", score: 6 },
      { label: "Durmo menos de 6h ou acordo cansado", score: 2 },
      { label: "Tenho insônia ou sono fragmentado crônico", score: 0 },
    ],
  },
  {
    id: "corpo-3",
    territory: "corpo",
    prompt: "Quando foi a última vez que você fez um check-up completo para si mesmo?",
    options: [
      { label: "Nos últimos 6 meses", score: 10 },
      { label: "Entre 6 meses e 1 ano", score: 6 },
      { label: "Entre 1 e 2 anos", score: 2 },
      { label: "Há mais de 2 anos ou nunca fiz", score: 0 },
    ],
  },
  {
    id: "familia-1",
    territory: "familia",
    prompt: "Nas últimas 4 semanas, quantas refeições você fez completamente presente com a sua família, sem celular e sem trabalho na cabeça?",
    options: [
      { label: "A maioria das refeições", score: 10 },
      { label: "Algumas vezes por semana", score: 6 },
      { label: "Uma ou duas vezes", score: 2 },
      { label: "Praticamente nenhuma", score: 0 },
    ],
  },
  {
    id: "familia-2",
    territory: "familia",
    prompt: "Seu cônjuge ou parceiro(a) já disse — ou já sentiu — que você está presente fisicamente, mas ausente emocionalmente?",
    options: [
      { label: "Nunca", score: 10 },
      { label: "Raramente", score: 6 },
      { label: "Às vezes", score: 2 },
      { label: "Com frequência", score: 0 },
    ],
  },
  {
    id: "familia-3",
    territory: "familia",
    prompt: "Você tem rituais fixos com seus filhos ou família próxima que acontecem independentemente da sua agenda de trabalho?",
    options: [
      { label: "Sim, tenho e são sagrados", score: 10 },
      { label: "Tenho, mas são frequentemente cancelados", score: 5 },
      { label: "Não tenho rituais fixos", score: 1 },
      { label: "Não tenho filhos / não se aplica", score: 5 },
    ],
  },
  {
    id: "negocio-1",
    territory: "negocio",
    prompt: "Se você ficasse 30 dias sem trabalhar por doença, viagem ou emergência, o que aconteceria com a sua renda?",
    options: [
      { label: "Continuaria normalmente — tenho sistemas e equipe", score: 10 },
      { label: "Reduziria, mas não pararia", score: 5 },
      { label: "Pararia quase completamente", score: 1 },
      { label: "Pararia completamente e eu teria dívidas", score: 0 },
    ],
  },
  {
    id: "negocio-2",
    territory: "negocio",
    prompt: "Você tem clareza sobre quanto precisa para manter seu padrão de vida e quanto está efetivamente poupando ou investindo?",
    options: [
      { label: "Sim, tenho controle total", score: 10 },
      { label: "Tenho uma noção geral", score: 5 },
      { label: "Sei aproximadamente, mas não controlo", score: 2 },
      { label: "Não tenho ideia — só sei que trabalho muito e sobra pouco", score: 0 },
    ],
  },
  {
    id: "negocio-3",
    territory: "negocio",
    prompt: "Você tem pelo menos uma fonte de renda que não depende da sua presença física?",
    options: [
      { label: "Sim, mais de uma", score: 10 },
      { label: "Sim, uma", score: 7 },
      { label: "Não, mas estou construindo", score: 2 },
      { label: "Não e nunca pensei nisso", score: 0 },
    ],
  },
  {
    id: "proposito-1",
    territory: "proposito",
    prompt: "Quando você pensa no motivo pelo qual escolheu medicina, como se sente?",
    options: [
      { label: "Ainda me conecta profundamente", score: 10 },
      { label: "Me conecta, mas está mais distante", score: 5 },
      { label: "Já não sei exatamente por que escolhi", score: 2 },
      { label: "Foi uma escolha que eu não faria novamente", score: 0 },
    ],
  },
  {
    id: "proposito-2",
    territory: "proposito",
    prompt: "Você tem uma visão clara de como quer que a sua vida seja daqui a 10 anos — não apenas profissionalmente?",
    options: [
      { label: "Sim, muito clara e escrita", score: 10 },
      { label: "Tenho uma ideia geral", score: 5 },
      { label: "Penso nisso às vezes, mas não tenho clareza", score: 2 },
      { label: "Não penso nisso — estou sobrevivendo o dia a dia", score: 0 },
    ],
  },
  {
    id: "proposito-3",
    territory: "proposito",
    prompt: "Você sente que a sua vida atual está alinhada com os seus valores mais profundos — família, saúde, liberdade, impacto?",
    options: [
      { label: "Sim, estou vivendo de acordo com o que acredito", score: 10 },
      { label: "Em parte — algumas áreas sim, outras não", score: 5 },
      { label: "Pouco — sinto que estou vivendo a vida que os outros esperam", score: 2 },
      { label: "Não — existe uma grande distância entre quem sou e como vivo", score: 0 },
    ],
  },
];

export type QuizResultLevel = {
  id: string;
  label: string;
  range: string;
  summary: string;
  meaning: string;
  nextStep: string;
  ctaLabel: string;
  ctaHref: string;
};

export const QUIZ_LEVELS: QuizResultLevel[] = [
  {
    id: "colapso",
    label: "Colapso do Guardião",
    range: "0–30 pontos",
    summary:
      "Você está operando em falência sistêmica. Não é fraqueza — é o resultado previsível de anos sem estrutura em vários territórios ao mesmo tempo.",
    meaning:
      "O seu corpo, os seus relacionamentos e o seu negócio já estão dando sinais. O primeiro passo não é motivação. É reconhecer o padrão e começar um reset com acompanhamento e método.",
    nextStep:
      "Comece pelo Diagnóstico completo e conheça o Desafio Guardião 21 Dias — o reset desenhado para a rotina de quem não pode parar.",
    ctaLabel: "Conhecer o Desafio 21 Dias",
    ctaHref: "/desafio",
  },
  {
    id: "alerta",
    label: "Guardião em Alerta",
    range: "31–55 pontos",
    summary:
      "Você ainda está de pé, mas está operando no limite. Existem dois ou três territórios em colapso silencioso que vão cobrar a conta se continuarem ignorados.",
    meaning:
      "Você já sabe que algo precisa mudar. O problema não é reconhecimento — é estrutura. Você precisa de um sistema que funcione dentro da sua rotina real, não de uma rotina ideal.",
    nextStep:
      "O Desafio Guardião 21 Dias organiza os territórios mais críticos em três semanas, com 20 a 25 minutos por dia.",
    ctaLabel: "Ver o Desafio 21 Dias",
    ctaHref: "/desafio",
  },
  {
    id: "transicao",
    label: "Guardião em Transição",
    range: "56–75 pontos",
    summary:
      "Você já tem consciência e algumas estruturas funcionando. A inconsistência está em integrar o que já funciona com o que ainda está negligenciado.",
    meaning:
      "Você não precisa começar do zero. Precisa de integração: um método que conecte os cinco territórios e uma tribo que sustente o padrão quando a rotina apertar.",
    nextStep:
      "Conheça a Comunidade Guardiões: Sala Secreta 2x por mês, conteúdos dos 5 pilares e uma rede de médicos que jogam no mesmo nível.",
    ctaLabel: "Conhecer a Comunidade",
    ctaHref: "/comunidade",
  },
  {
    id: "ativo",
    label: "Guardião Ativo",
    range: "76–100 pontos",
    summary:
      "Você está entre os médicos com estrutura real em boa parte dos territórios. Isso não aconteceu por acaso — foi resultado de decisões conscientes e consistentes.",
    meaning:
      "O próximo passo não é corrigir o que está quebrado. É elevar o que já funciona, com pares que também escolheram viver acima do piloto automático.",
    nextStep:
      "A Comunidade Guardiões é o ambiente para manter o padrão, trocar com pares e continuar crescendo sem sacrificar o que você construiu.",
    ctaLabel: "Garantir uma das 20 vagas",
    ctaHref: "/comunidade#lista",
  },
];

export function calculateQuizResult(answers: Record<string, number>) {
  const total = QUIZ_QUESTIONS.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0);
  const maxTotal = QUIZ_QUESTIONS.length * 10;
  const score = Math.round((total / maxTotal) * 100);

  const territoryScores = TERRITORY_ORDER.reduce<Record<TerritoryId, number>>((acc, territory) => {
    const questions = QUIZ_QUESTIONS.filter(question => question.territory === territory);
    const territoryTotal = questions.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0);
    acc[territory] = Math.round((territoryTotal / (questions.length * 10)) * 100);
    return acc;
  }, {} as Record<TerritoryId, number>);

  const level = QUIZ_LEVELS.find(item => score <= Number(item.range.split("–")[1].replace(/\D/g, ""))) ?? QUIZ_LEVELS[QUIZ_LEVELS.length - 1];

  return { score, territoryScores, level };
}

export function territoryStatus(value: number): string {
  if (value <= 30) return "Em colapso";
  if (value <= 55) return "Em alerta";
  if (value <= 75) return "Em transição";
  return "Ativo";
}
