import { Link } from "wouter";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calculator,
  Compass,
  HeartPulse,
  Home as HomeIcon,
  Instagram,
  Linkedin,
  Quote,
  ShieldCheck,
  Youtube,
} from "lucide-react";
import Seo from "@/components/site/Seo";
import Reveal from "@/components/site/Reveal";
import Shield from "@/components/site/Shield";
import { CREDENTIALS, EAST_COAST, SITE, TERRITORIES } from "@/content/site";
import { COMMUNITY } from "@/content/offers";

const HERO_IMAGE = `${import.meta.env.BASE_URL}assets/image-1.webp`;
const COMMUNITY_IMAGE = `${import.meta.env.BASE_URL}assets/image-2.webp`;
const METHOD_IMAGE = `${import.meta.env.BASE_URL}assets/image-3.webp`;

const territoryIcons = {
  tempo: ClockIcon,
  corpo: HeartPulse,
  familia: HomeIcon,
  negocio: Briefcase,
  proposito: Compass,
} as const;

function ClockIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 7v5l3.2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

const tools = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Diagnóstico do Guardião",
    time: "5 minutos",
    description:
      "Quinze perguntas honestas sobre os cinco territórios. O resultado mostra onde a sua vida está sangrando primeiro.",
    href: "/diagnostico",
    cta: "Fazer o diagnóstico",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Calculadora da Hora Real",
    time: "2 minutos",
    description:
      "Você sabe quanto cobra por consulta. Descubra quanto vale, de fato, a sua hora — incluindo tudo o que não é remunerado.",
    href: "/calculadora",
    cta: "Calcular minha hora",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "As 10 Horas Escondidas",
    time: "Leitura guiada",
    description:
      "O ebook que mostra onde estão as horas que você jura não ter. Sem produtividade de palco. Com método para a rotina real.",
    href: "/ebook",
    cta: "Receber o ebook",
  },
] as const;

export default function Home() {
  return (
    <>
      <Seo
        title="Comunidade Guardiões — O médico que cuida de si primeiro"
        description="Você guardou a vida de milhares. Chegou a sua vez. Um sistema para médicos recuperarem tempo, corpo, família, negócio e propósito — com método, não com motivação."
        path="/"
        image={HERO_IMAGE}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Comunidade Guardiões",
          description:
            "Comunidade e método para médicos que querem cuidar da própria vida com o mesmo rigor com que cuidam dos pacientes.",
          founder: { "@type": "Person", name: "Dr. Santiago Vecina" },
          sameAs: [SITE.socials.instagram, SITE.socials.youtube, SITE.socials.linkedin],
        }}
      />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-32 md:pb-20">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Mesa de estudo com escudo dourado, estetoscópio e caderno de couro"
            className="h-full w-full object-cover"
            style={{ objectPosition: "center 48%" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.97)_0%,rgba(8,8,8,0.9)_36%,rgba(8,8,8,0.45)_72%,rgba(8,8,8,0.72)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,8,8,1)_0%,rgba(8,8,8,0.1)_46%)]" />
        </div>

        <div className="container-editorial relative z-10 w-full">
          <div className="grid gap-14 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <div className="animate-rise flex items-center gap-3">
                <span className="h-px w-10 bg-gold" />
                <span className="eyebrow">Para médicos que chegaram longe demais para continuar sobrevivendo</span>
              </div>

              <h1
                className="display-heading animate-rise delay-100 mt-8 text-cream"
                style={{ fontSize: "clamp(3.35rem, 8.2vw, 7.6rem)" }}
              >
                Você guardou
                <br />
                a vida de milhares.
                <br />
                <span className="text-gold italic">Chegou a sua vez.</span>
              </h1>

              <p className="animate-rise delay-200 mt-8 max-w-2xl font-sans text-base font-light leading-[1.9] text-cream/65 md:text-lg">
                Um sistema para médicos que querem recuperar tempo, corpo, família, negócio e
                propósito — sem largar a medicina, sem depender de força de vontade e sem fórmula de
                coach.
              </p>

              <div className="animate-rise delay-300 mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/diagnostico" className="btn btn-gold">
                  Descobrir meu nível de esgotamento
                  <ArrowUpRight size={15} />
                </Link>
                <Link href="/manifesto" className="btn btn-ghost">
                  Ler o manifesto
                </Link>
              </div>

              <div className="animate-rise delay-500 mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-gold/15 pt-6">
                {CREDENTIALS.map(item => (
                  <div key={item.label} className="flex items-baseline gap-2">
                    <span className="font-display text-xl text-gold">{item.value}</span>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/40">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden items-end justify-end gap-5 lg:flex">
              <div className="writing-vertical font-mono text-[0.54rem] uppercase tracking-[0.3em] text-cream/30">
                Comunidade Guardiões · Brasil · EUA
              </div>
              <div className="text-gold/70">
                <Shield size={92} strokeWidth={0.8} />
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 text-cream/30">
            <ArrowDown size={14} className="animate-bounce text-gold/70" />
            <span className="font-mono text-[0.54rem] uppercase tracking-[0.24em]">Descer para o diagnóstico</span>
          </div>
        </div>
      </section>

      {/* PARADOXO */}
      <section className="relative overflow-hidden border-t border-gold/12 py-20 md:py-32">
        <div className="pointer-events-none absolute -left-10 top-10 font-display text-[18rem] leading-none text-gold/[0.035] md:text-[28rem]">
          I
        </div>
        <div className="container-editorial relative z-10 grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O paradoxo do Guardião</span>
            </div>
            <h2 className="display-heading mt-6 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.4rem)" }}>
              O médico que
              <br />
              <span className="text-gold italic">não se guarda</span>
              <br />
              não tem o que guardar.
            </h2>
            <div className="mt-8 border-l border-gold/45 pl-6">
              <Quote size={22} className="text-gold/70" />
              <p className="display-italic mt-3 text-xl leading-relaxed text-cream/70 md:text-2xl">
                “Você orienta seus pacientes sobre sono, mas dorme menos de seis horas. Prescreve
                exercício, mas está há meses sem treinar. Fala de estresse enquanto o seu próprio
                cortisol está nas alturas.”
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-7 body-copy">
              <p>
                Você passou de dez a quinze anos aprendendo a cuidar dos outros. Nenhuma aula,
                residência ou congresso ensinou a cuidar de si mesmo. O resultado é uma classe médica
                que sabe diagnosticar qualquer paciente — menos a própria vida.
              </p>
              <p>
                Isso não é hipocrisia. É uma falha estrutural. Você foi treinado para colocar o
                paciente primeiro, tratar cansaço como honra e adiar a própria vida para depois do
                próximo plantão, título ou concurso.
              </p>
              <div className="paper-panel p-7 md:p-9">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold/70">
                  A tese central
                </p>
                <p className="display-heading mt-4 text-3xl leading-tight text-cream md:text-4xl">
                  Não é falta de vontade.
                  <br />
                  <span className="text-gold">É falta de estrutura.</span>
                </p>
                <p className="mt-5 font-sans text-sm font-light leading-relaxed text-cream/55">
                  A faculdade ensinou você a se anular como pré-requisito para a excelência. A
                  Comunidade Guardiões existe para corrigir isso com método, processo e tribo — não
                  com mais uma dose de motivação.
                </p>
              </div>
              <p>
                Vida e carreira não são dois projetos concorrentes. São um único sistema. Um médico
                com energia, casa em ordem e negócio estruturado é um médico melhor. Cuidar de si não
                é egoísmo. É a forma mais alta de cuidar de todos os que dependem de você.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TERRITÓRIOS */}
      <section className="border-t border-gold/12 bg-ink-2 py-20 md:py-32">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="eyebrow">Os cinco territórios</span>
                </div>
                <h2
                  className="display-heading mt-6 text-cream"
                  style={{ fontSize: "clamp(2.5rem, 4.6vw, 4.2rem)" }}
                >
                  A vida do médico não desmorona de uma vez.
                  <span className="text-gold italic"> Ela é invadida território por território.</span>
                </h2>
                <p className="body-copy mt-7 max-w-md">
                  Primeiro cai o tempo. Depois o corpo. Depois a casa, o negócio e, por fim, o
                  propósito. O método reorganiza os cinco na ordem certa — com sistema e tribo.
                </p>
                <div className="mt-9 hidden text-gold/60 lg:block">
                  <Shield size={84} strokeWidth={0.7} />
                </div>
              </Reveal>
            </div>

            <div className="border-t border-gold/25">
              {TERRITORIES.map((territory, index) => {
                const Icon = territoryIcons[territory.id];
                return (
                  <Reveal key={territory.id} delay={index * 70}>
                    <div className="group grid gap-5 border-b border-gold/25 py-8 md:grid-cols-[auto_1fr_1.1fr] md:items-start md:gap-8">
                      <div className="flex items-center gap-4 md:block">
                        <span className="font-display text-4xl text-gold/50 transition-colors group-hover:text-gold md:text-5xl">
                          {territory.roman}
                        </span>
                        <Icon size={19} className="text-gold/45 md:mt-4 md:block" />
                      </div>
                      <div>
                        <h3 className="font-display text-3xl text-cream transition-colors group-hover:text-gold md:text-4xl">
                          {territory.name}
                        </h3>
                        <p className="mt-2 font-sans text-sm font-light italic leading-relaxed text-cream/45">
                          {territory.question}
                        </p>
                      </div>
                      <div>
                        <p className="font-sans text-sm font-light leading-[1.8] text-cream/55">{territory.pain}</p>
                        <p className="mt-3 font-sans text-[0.82rem] font-light leading-[1.75] text-gold/75">
                          {territory.promise}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO */}
      <section className="relative overflow-hidden border-t border-gold/12 py-20 md:py-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative">
              <img
                src={METHOD_IMAGE}
                alt="Mãos de médico escrevendo em um caderno de couro com caneta dourada"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 border border-gold/20" />
              <div className="absolute -bottom-5 -right-5 hidden max-w-[220px] border border-gold/30 bg-ink p-5 md:block">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold/70">Regra de ouro</p>
                <p className="mt-2 font-display text-xl leading-tight text-cream">
                  A vida também é um paciente. E está esperando há anos que você a examine.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O método</span>
            </div>
            <h2 className="display-heading mt-6 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.4rem)" }}>
              Um sistema.
              <br />
              <span className="text-gold italic">Não sete cursos.</span>
            </h2>
            <p className="body-copy mt-7">
              O erro de quem tenta mudar a vida é atacar cada área como um projeto separado: dieta,
              agenda, casamento, finanças, propósito. A vida não funciona em silos. Energia gera
              paciência. Paciência gera presença. Processos geram tempo. Tempo gera vida.
            </p>
            <div className="mt-9 space-y-6">
              {[
                {
                  n: "01",
                  title: "Diagnosticar",
                  text: "Antes de prescrever, examinar. Descobrir qual território está sustentando os outros — e qual está em falência silenciosa.",
                },
                {
                  n: "02",
                  title: "Reorganizar",
                  text: "Criar os blocos inegociáveis, a delegação mínima e os rituais de presença. Sistema antes de intensidade.",
                },
                {
                  n: "03",
                  title: "Sustentar",
                  text: "Transformar a mudança em rotina com uma tribo de pares, accountability e um plano para quando a vida apertar de novo.",
                },
              ].map(item => (
                <div key={item.n} className="grid grid-cols-[auto_1fr] gap-5 border-t border-gold/15 pt-5">
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-gold/60">{item.n}</span>
                  <div>
                    <h3 className="font-display text-2xl text-cream">{item.title}</h3>
                    <p className="mt-2 font-sans text-sm font-light leading-[1.8] text-cream/55">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTORIDADE */}
      <section className="relative overflow-hidden border-y border-gold/18 bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Quem guarda os guardiões</span>
            </div>
            <h2 className="display-heading mt-6 text-cream" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.1rem)" }}>
              Dr. Santiago
              <br />
              <span className="text-gold italic">Vecina</span>
            </h2>
            <p className="body-copy mt-7 max-w-xl">
              Médico, nutrólogo, autor de cinco livros e Ultraman finisher. Entrou em burnout duas
              vezes, perdeu o casamento para a esteira e reconstruiu a própria vida a partir daí.
            </p>
            <p className="body-copy mt-4 max-w-xl">
              Não ensina medicina para médicos. Ensina o que nenhuma faculdade, residência ou
              congresso entregou: um sistema para que o Guardião cuide de si com o mesmo rigor com que
              cuida dos pacientes.
            </p>
            <p className="body-copy mt-4 max-w-xl">
              Vive com a família. Treina, protege o sono e os rituais de presença, e transformou o
              endurance em metáfora de constância: uma vida não se constrói no sprint.
            </p>
            <div className="mt-8 border-l border-gold/45 pl-6">
              <p className="display-italic text-xl leading-relaxed text-cream/70 md:text-2xl">
                “Se eu fosse meu próprio paciente, eu me internaria.”
              </p>
              <p className="mt-3 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/60">
                A frase que começou o método
              </p>
            </div>
            <div className="mt-8 flex gap-3">
              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.58rem]"
              >
                <Instagram size={13} /> Instagram
              </a>
              <a
                href={SITE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.58rem]"
              >
                <Youtube size={13} /> YouTube
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.58rem]"
              >
                <Linkedin size={13} /> LinkedIn
              </a>
            </div>
            <Link
              href="/sobre"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold transition-colors hover:text-cream"
            >
              Conhecer a história completa
              <ArrowUpRight size={13} />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-px bg-gold/20">
              {[
                { value: "5", label: "livros publicados", note: "Saúde, liderança, família e propósito." },
                { value: "2×", label: "burnout superado", note: "A dor que virou método." },
                { value: "Ultraman", label: "finisher", note: "Disciplina testada no extremo." },
                { value: "BR · US", label: "atuação internacional", note: "Uma vida entre dois mundos." },
              ].map(item => (
                <div key={item.label} className="bg-ink-2 p-7 md:p-8">
                  <p className="font-display text-4xl text-gold md:text-5xl">{item.value}</p>
                  <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/55">
                    {item.label}
                  </p>
                  <p className="mt-4 font-sans text-xs font-light leading-relaxed text-cream/35">{item.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMUNIDADE */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0">
          <img
            src={COMMUNITY_IMAGE}
            alt="Biblioteca privada com mesa longa, velas e cadeiras de couro"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.98)_0%,rgba(8,8,8,0.82)_55%,rgba(8,8,8,0.52)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,8,8,1)_0%,rgba(8,8,8,0)_50%)]" />
        </div>
        <div className="container-editorial relative z-10 grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">A comunidade</span>
            </div>
            <h2 className="display-heading mt-6 text-cream" style={{ fontSize: "clamp(2.6rem, 5.4vw, 5rem)" }}>
              Uma irmandade
              <br />
              <span className="text-gold italic">de médicos que escolheram viver.</span>
            </h2>
            <p className="body-copy mt-7 max-w-2xl">
              {COMMUNITY.description} Duas vezes por mês, uma Sala Secreta ao vivo. Todos os dias, uma
              tribo que entende o que é carregar a vida dos outros sem deixar a sua para depois.
            </p>
            <p className="mt-5 max-w-2xl font-sans text-sm font-light leading-relaxed text-cream/45">
              Condição de fundador para as 20 primeiras entradas: R$ 997 ou 12x R$ 97 — menos que
              1 plantão. Depois, R$ 2.997. O encontro presencial é o{" "}
              <a
                href={EAST_COAST.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline decoration-gold/35 underline-offset-4 transition-colors hover:text-cream"
              >
                East Coast Medical Experience
              </a>
              .
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/comunidade" className="btn btn-gold">
                Conhecer a Comunidade
                <ArrowUpRight size={15} />
              </Link>
              <a href={import.meta.env.BASE_URL + "comunidade#lista"} className="btn btn-ghost">
                Garantir uma das 20 vagas
              </a>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="border-t border-gold/35">
              {[
                ["Sala Secreta 2x por mês", "60 minutos ao vivo com o Dr. Santiago."],
                ["Acesso à Comunidade", "Grupo privado de médicos no Brasil, EUA e Europa. Moderação ativa."],
                ["Conteúdos dos 5 pilares", "Tempo, Corpo, Família, Negócio e Propósito."],
              ].map(([title, text]) => (
                <div key={title} className="border-b border-gold/35 py-5">
                  <p className="font-display text-xl text-cream">{title}</p>
                  <p className="mt-1 font-sans text-sm font-light leading-relaxed text-cream/50">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FERRAMENTAS */}
      <section className="border-t border-gold/12 bg-ink-2 py-20 md:py-32">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="eyebrow">Comece pelo diagnóstico</span>
                </div>
                <h2 className="display-heading mt-6 max-w-2xl text-cream" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.1rem)" }}>
                  Antes de mudar tudo,
                  <span className="text-gold italic"> descubra o que está sangrando primeiro.</span>
                </h2>
              </div>
              <p className="max-w-sm font-sans text-sm font-light leading-relaxed text-cream/45">
                Três portas de entrada. Nenhuma exige que você tenha tempo. Todas foram desenhadas para
                a rotina de quem vive entre plantão, consultório e casa.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Reveal key={tool.title} delay={index * 90}>
                  <Link href={tool.href} className="group flex h-full flex-col border border-gold/20 bg-ink p-7 transition-colors hover:border-gold/55 md:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.58rem] tracking-[0.2em] text-gold/60">{tool.number}</span>
                      <Icon size={22} className="text-gold/60 transition-colors group-hover:text-gold" />
                    </div>
                    <p className="mt-8 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-cream/35">{tool.time}</p>
                    <h3 className="mt-3 font-display text-3xl leading-tight text-cream">{tool.title}</h3>
                    <p className="mt-4 flex-1 font-sans text-sm font-light leading-[1.8] text-cream/50">{tool.description}</p>
                    <span className="mt-8 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold">
                      {tool.cta}
                      <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MANIFESTO CREAM */}
      <section className="bg-paper py-20 text-ink md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-ink/45">Do manifesto</p>
                <div className="mt-5 h-px w-12 bg-ink/25" />
              </div>
              <div>
                <p className="font-display text-3xl leading-[1.15] text-ink md:text-5xl">
                  “Você jurou cuidar. Fez isso por anos: madrugadas em claro, feriados no plantão, o
                  telefone que segurou a mão de estranhos nos piores dias das vidas deles.
                </p>
                <p className="mt-6 font-display text-3xl leading-[1.15] text-ink md:text-5xl">
                  E ninguém nunca perguntou:
                  <span className="italic text-gold-deep"> quem cuida de você?”</span>
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/manifesto" className="btn bg-ink text-paper hover:bg-ink-3">
                    Ler o manifesto completo
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link href="/diagnostico" className="btn border-ink/30 text-ink hover:border-ink">
                    Fazer o diagnóstico
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container-editorial text-center">
          <Reveal>
            <div className="mx-auto flex justify-center text-gold/80">
              <Shield size={54} strokeWidth={0.9} />
            </div>
            <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-gold/70">
              A medicina pode esperar
            </p>
            <h2 className="display-heading mx-auto mt-4 max-w-4xl text-cream" style={{ fontSize: "clamp(2.7rem, 5.8vw, 5.4rem)" }}>
              A sua vida, não.
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-sans text-base font-light leading-[1.85] text-cream/55">
              Você passou anos sendo o primeiro a chegar e o último a se cuidar. O próximo passo não
              exige uma vida perfeita. Exige um diagnóstico honesto.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/diagnostico" className="btn btn-gold">
                Descobrir meu nível de esgotamento
                <ArrowUpRight size={15} />
              </Link>
              <a href={import.meta.env.BASE_URL + "comunidade#lista"} className="btn btn-ghost">
                Garantir uma das 20 vagas
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
