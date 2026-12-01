import { Link } from "wouter";
import {
  ArrowUpRight,
  BookOpen,
  HeartPulse,
  Instagram,
  Linkedin,
  MapPin,
  Mic2,
  Users,
  Youtube,
} from "lucide-react";
import CTASection from "@/components/site/CTASection";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { EAST_COAST, SITE } from "@/content/site";

const FOUNDER_HERO = `${import.meta.env.BASE_URL}assets/santiago-hero.webp`;
const FOUNDER_PORTRAIT = `${import.meta.env.BASE_URL}assets/santiago-portrait.webp`;

const socialLinks = [
  {
    label: "Instagram",
    handle: "@drsantiagovecina",
    href: SITE.socials.instagram,
    icon: Instagram,
    description: "A rotina, os bastidores e os conteúdos sobre os 5 Territórios.",
  },
  {
    label: "YouTube",
    handle: "@drsantiagovecina",
    href: SITE.socials.youtube,
    icon: Youtube,
    description: "Aulas longas, entrevistas e conversas sobre a vida do médico.",
  },
  {
    label: "LinkedIn",
    handle: "Dr. Santiago Vecina",
    href: SITE.socials.linkedin,
    icon: Linkedin,
    description: "Liderança, carreira, negócios e a interseção entre medicina e gestão.",
  },
];

export default function Sobre() {
  return (
    <>
      <Seo
        title="Dr. Santiago Vecina — Quem guarda os guardiões"
        description="Conheça o Dr. Santiago Vecina: médico, nutrólogo, autor de cinco livros e Ultraman finisher. Fundador da Comunidade Guardiões, ele ensina médicos a cuidarem da própria vida com método, não com motivação."
        path="/sobre"
        image={FOUNDER_HERO}
      />

      <PageHero
        eyebrow="Quem guarda os guardiões"
        title={
          <>
            Dr. Santiago
            <br />
            <span className="text-gold italic">Vecina.</span>
          </>
        }
        intro={
          <p>
            Médico, nutrólogo, autor de cinco livros e Ultraman finisher. Ele não ensina medicina
            para médicos. Ensina o que nenhuma faculdade, residência ou congresso entregou: como
            cuidar de si com o mesmo rigor com que se cuida dos outros.
          </p>
        }
        image={FOUNDER_HERO}
        imageAlt="Dr. Santiago Vecina em um escritório com vista para a cidade"
        imagePosition="center 40%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/comunidade" className="btn btn-gold">
            Conhecer a Comunidade
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/diagnostico" className="btn btn-ghost">
            Fazer o diagnóstico
          </Link>
        </div>
      </PageHero>

      {/* RETRATO EDITORIAL */}
      <section className="border-b border-gold/12 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-3 -top-3 h-full w-full border border-gold/30" aria-hidden="true" />
              <div className="relative overflow-hidden border border-gold/20 bg-ink-2">
                <img
                  src={FOUNDER_PORTRAIT}
                  alt="Retrato do Dr. Santiago Vecina"
                  className="aspect-[4/5] w-full object-cover"
                  style={{ objectPosition: "center 18%" }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,8,8,0.9)_0%,rgba(8,8,8,0.05)_55%)]" />
                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-gold/75">
                    Médico · Nutrólogo
                  </p>
                  <p className="mt-3 font-display text-3xl leading-tight text-cream md:text-4xl">
                    A vida que ele ensina
                    <br />
                    <span className="text-gold italic">é a que ele pratica.</span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Quem é</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4rem)" }}>
              Um médico que
              <br />
              <span className="text-gold italic">já foi o paciente.</span>
            </h2>
            <div className="body-copy mt-7 space-y-5">
              <p>
                Santiago Vecina construiu uma carreira respeitada na medicina, com mais de 5.000
                pacientes atendidos, atuação em terapia intensiva e gestão hospitalar. Também
                empreendeu, publicou cinco livros e levou o corpo ao limite para terminar uma das
                provas mais duras do mundo: o Ultraman.
              </p>
              <p>
                Mas a história que mais importa para os Guardiões não está nos troféus. Está no que
                aconteceu quando ele percebeu que tinha construído uma carreira brilhante para uma
                vida que não conseguia mais sustentar. Foram dois burnouts, o casamento perdido para
                a esteira e a pergunta que aparece no silêncio do carro: <em>“eu estudei quinze anos
                para viver assim?”</em>
              </p>
              <p>
                A resposta não foi mais produtividade. Foi um sistema. Ele reorganizou a própria vida
                em cinco territórios — tempo, corpo, família, negócio e propósito — e transformou o
                que aprendeu em um método para médicos que não querem esperar o próximo colapso para
                começar.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Médico", "Nutrólogo", "5 livros", "Ultraman finisher", "BR · US"].map(item => (
                <span key={item} className="border border-gold/30 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-gold/80">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* O QUE FAZ */}
      <section className="bg-ink-2 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="eyebrow">O que ele faz</span>
                </div>
                <h2 className="display-heading mt-5 max-w-2xl text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
                  Medicina, método
                  <span className="text-gold italic"> e uma nova conversa.</span>
                </h2>
              </div>
              <p className="max-w-sm font-sans text-sm font-light leading-relaxed text-cream/45">
                Quatro frentes, uma mesma tese: o médico não precisa escolher entre ser um grande
                profissional e ter uma grande vida.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px bg-gold/20 md:grid-cols-2">
            {[
              {
                icon: HeartPulse,
                n: "01",
                title: "Medicina e performance",
                text: "Acompanhamento médico para atletas amadores e triatletas, emagrecimento com saúde e executivos que precisam recuperar energia, foco e clareza para sustentar a rotina.",
              },
              {
                icon: Users,
                n: "02",
                title: "Comunidade Guardiões",
                text: "Uma irmandade de médicos que decidiram cuidar de si com o mesmo rigor com que cuidam dos pacientes. Sala Secreta 2x por mês, acesso à comunidade, conteúdos sobre os 5 pilares, biblioteca e protocolo dos 5 Territórios.",
              },
              {
                icon: BookOpen,
                n: "03",
                title: "Livros e conteúdo",
                text: "Cinco livros publicados e uma produção constante sobre saúde, liderança, família e propósito — no Instagram, no YouTube e no LinkedIn.",
              },
              {
                icon: Mic2,
                n: "04",
                title: "Eventos e experiências",
                text: "Encontros presenciais para médicos que querem sair do automático e construir o próximo nível com pares. O principal é o East Coast Medical Experience, em Miami.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.n} delay={index * 70}>
                  <div className="h-full bg-ink-2 p-7 md:p-9">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.58rem] tracking-[0.2em] text-gold/55">{item.n}</span>
                      <Icon size={22} className="text-gold/65" />
                    </div>
                    <h3 className="mt-8 font-display text-3xl leading-tight text-cream">{item.title}</h3>
                    <p className="mt-4 font-sans text-sm font-light leading-[1.85] text-cream/50">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO VIVE */}
      <section className="border-y border-gold/15 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Como ele vive</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
              A vida não é
              <br />
              <span className="text-gold italic">o que sobra.</span>
            </h2>
            <p className="body-copy mt-6">
              Santiago vive com a família. A rotina que ele ensina é a que ele pratica: treino, sono,
              presença em casa, trabalho com propósito e fé como fundação. Não é uma vida perfeita.
              É uma vida com blocos protegidos.
            </p>
            <div className="mt-8 border-l border-gold/45 pl-6">
              <p className="display-italic text-2xl leading-relaxed text-cream/75">
                “Se eu fosse meu próprio paciente, eu me internaria.”
              </p>
              <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold/55">
                A frase que começou o método
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-gold/25">
              {[
                {
                  title: "Treino como disciplina, não como punição",
                  text: "O endurance ensinou que constância vence intensidade. O corpo é a primeira ferramenta de quem cuida de pessoas — e precisa de manutenção, não de heroísmo.",
                },
                {
                  title: "Família como presença, não como promessa",
                  text: "A agenda pode esperar. O jantar, o filho e o casamento não. A casa não é o lugar para onde se volta quando sobra tempo; é o território que se protege primeiro.",
                },
                {
                  title: "Fé como fundação, não como púlpito",
                  text: "Para quem carrega a fé, cuidar de si é mordomia. A espiritualidade aparece nos valores e no testemunho — nunca como requisito para pertencer ou como discurso disfarçado de aula.",
                },
                {
                  title: "Negócio como liberdade, não como jaula",
                  text: "Um negócio que depende da presença do dono 24 horas por dia não é sucesso. É um emprego caro. A estrutura certa devolve tempo para o que realmente importa.",
                },
              ].map(item => (
                <div key={item.title} className="border-b border-gold/25 py-6">
                  <h3 className="font-display text-2xl text-cream">{item.title}</h3>
                  <p className="mt-2 font-sans text-sm font-light leading-[1.85] text-cream/55">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LINHA DO TEMPO */}
      <section className="bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">A história</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
              Do juramento
              <br />
              <span className="text-gold italic">à segunda formatura.</span>
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              Não é uma história de sucesso linear. É uma história de colapso, reconstrução e uma
              pergunta que virou método.
            </p>
            <div className="mt-9 text-gold/50">
              <Shield size={76} strokeWidth={0.7} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-gold/25">
              {[
                {
                  n: "01",
                  title: "A primeira formatura",
                  text: "O juramento de cuidar. A carreira construída com rigor, plantões, pacientes e a certeza de que o próximo título resolveria tudo.",
                },
                {
                  n: "02",
                  title: "Os dois burnouts",
                  text: "O corpo cobrou primeiro. Depois a cabeça. Depois a casa. A carreira continuou brilhante; a vida, não.",
                },
                {
                  n: "03",
                  title: "A pergunta",
                  text: "“Eu estudei quinze anos para viver assim?” A constatação de que a própria vida também é um paciente — e estava sem acompanhamento.",
                },
                {
                  n: "04",
                  title: "A reconstrução",
                  text: "Um sistema para os cinco territórios: tempo, corpo, família, negócio e propósito. Não mais motivação. Estrutura.",
                },
                {
                  n: "05",
                  title: "Guardiões",
                  text: "A resposta que ele não teve quando mais precisou. Uma irmandade para médicos que decidiram não esperar o próximo colapso para começar.",
                },
              ].map(item => (
                <div key={item.n} className="grid grid-cols-[auto_1fr] gap-5 border-b border-gold/25 py-7">
                  <span className="font-display text-3xl text-gold/55">{item.n}</span>
                  <div>
                    <h3 className="font-display text-2xl text-cream">{item.title}</h3>
                    <p className="mt-2 font-sans text-sm font-light leading-[1.85] text-cream/55">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* REDES SOCIAIS */}
      <section className="border-t border-gold/15 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Onde encontrar</span>
            </div>
            <h2 className="display-heading mt-5 max-w-3xl text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
              A conversa continua
              <span className="text-gold italic"> fora do consultório.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {socialLinks.map(({ label, handle, href, icon: Icon, description }, index) => (
              <Reveal key={label} delay={index * 80}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border border-gold/20 bg-ink-2 p-7 transition-colors hover:border-gold/55"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={22} className="text-gold/70 transition-colors group-hover:text-gold" />
                    <ArrowUpRight size={15} className="text-gold/45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <p className="mt-8 font-display text-2xl text-cream">{label}</p>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-gold/60">{handle}</p>
                  <p className="mt-4 flex-1 font-sans text-sm font-light leading-[1.8] text-cream/45">{description}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <a
              href={EAST_COAST.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex flex-col justify-between gap-6 border border-gold/30 bg-ink p-7 transition-colors hover:border-gold/60 md:flex-row md:items-center md:p-9"
            >
              <div>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/65">
                  O encontro presencial
                </p>
                <p className="mt-3 font-display text-3xl text-cream md:text-4xl">
                  {EAST_COAST.name}
                  <span className="text-gold italic"> · {EAST_COAST.edition}</span>
                </p>
                <p className="mt-2 flex items-center gap-2 font-sans text-sm font-light text-cream/45">
                  <MapPin size={14} className="text-gold/60" />
                  Miami · 2027
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold">
                Conhecer o evento
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="A segunda formatura começa agora"
        title={
          <>
            Você já cuidou de milhares.
            <span className="text-gold italic"> Agora, de você.</span>
          </>
        }
        intro="O próximo passo não exige uma vida perfeita. Exige um diagnóstico honesto e a decisão de não continuar sozinho."
        primaryLabel="Fazer o diagnóstico"
        primaryHref="/diagnostico"
        secondaryLabel="Conhecer a Comunidade"
        secondaryHref="/comunidade"
      />
    </>
  );
}
