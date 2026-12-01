import { Link } from "wouter";
import { ArrowUpRight, Check, X } from "lucide-react";
import Faq from "@/components/site/Faq";
import LeadForm from "@/components/site/LeadForm";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { COMMUNITY, COMMUNITY_FAQ, formatBRL } from "@/content/offers";
import { EAST_COAST } from "@/content/site";

const COMMUNITY_IMAGE = `${import.meta.env.BASE_URL}assets/image-2.webp`;

export default function Comunidade() {
  return (
    <>
      <Seo
        title="Comunidade Guardiões — A irmandade dos médicos que cuidam de si"
        description="Sala Secreta 2x por mês, acesso à comunidade, conteúdos sobre os 5 pilares, biblioteca e protocolo dos 5 Territórios. As 20 primeiras entradas têm condição de fundador: R$ 997 ou 12x R$ 97. Depois, R$ 2.997."
        path="/comunidade"
        image={COMMUNITY_IMAGE}
      />

      <PageHero
        eyebrow="A Comunidade Guardiões"
        title={
          <>
            Você não precisa
            <br />
            cuidar de tudo
            <br />
            <span className="text-gold italic">sozinho.</span>
          </>
        }
        intro={
          <p>
            {COMMUNITY.description} Um ambiente para médicos que já entenderam que a mudança não
            acontece no isolamento — e que o próximo nível exige pares, método e presença. Aqui você
            tem Sala Secreta 2x por mês, acesso à comunidade e conteúdos sobre os 5 pilares.
          </p>
        }
        image={COMMUNITY_IMAGE}
        imageAlt="Biblioteca privada com mesa longa, velas e cadeiras de couro"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#lista" className="btn btn-gold">
            Garantir uma das 20 vagas
            <ArrowUpRight size={15} />
          </a>
          <Link href="/diagnostico" className="btn btn-ghost">
            Fazer o diagnóstico primeiro
          </Link>
        </div>
        <div className="mt-7 flex flex-col gap-3 border border-gold/30 bg-ink/55 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold">
            Condição de fundador · 20 primeiras entradas
          </p>
          <p className="font-sans text-sm font-light text-cream/65">
            R$ 997 à vista ou 12x R$ 97 <span className="text-cream/35">· menos que 1 plantão · depois, R$ 2.997</span>
          </p>
        </div>
      </PageHero>

      {/* O QUE É / NÃO É */}
      <section className="border-b border-gold/12 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O que é</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)" }}>
              Estrutura, método
              <br />
              <span className="text-gold italic">e tribo.</span>
            </h2>
            <p className="body-copy mt-6">{COMMUNITY.tagline}</p>
            <ul className="mt-8 space-y-4">
              {COMMUNITY.forWhom.map(item => (
                <li key={item} className="flex gap-3">
                  <Check size={16} className="mt-1 flex-shrink-0 text-gold" />
                  <span className="font-sans text-sm font-light leading-[1.8] text-cream/60">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="paper-panel p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="eyebrow">O que não é</span>
              </div>
              <h2 className="display-heading mt-5 text-3xl text-cream md:text-4xl">
                Para não haver dúvida.
              </h2>
              <ul className="mt-7 space-y-5">
                {COMMUNITY.notForWhom.map(item => (
                  <li key={item} className="flex gap-3 border-t border-gold/15 pt-4">
                    <X size={16} className="mt-1 flex-shrink-0 text-gold/55" />
                    <span className="font-sans text-sm font-light leading-[1.8] text-cream/55">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 font-sans text-xs font-light leading-relaxed text-cream/35">
                A Comunidade não substitui terapia, acompanhamento médico ou tratamento psiquiátrico.
                É um programa educacional de organização de vida, liderança e performance.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENTREGÁVEIS */}
      <section className="bg-ink-2 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="eyebrow">O que você recebe</span>
                </div>
                <h2 className="display-heading mt-5 max-w-2xl text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
                  Um ecossistema para
                  <span className="text-gold italic"> sustentar a mudança.</span>
                </h2>
              </div>
              <p className="max-w-sm font-sans text-sm font-light leading-relaxed text-cream/45">
                Não é conteúdo para acumular. É estrutura para usar na segunda-feira de manhã, no
                plantão da quarta e no jantar de domingo.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px bg-gold/20 md:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY.inclusions.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="h-full bg-ink-2 p-7 md:p-8">
                  <span className="font-mono text-[0.58rem] tracking-[0.2em] text-gold/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-2xl leading-tight text-cream md:text-3xl">{item.title}</h3>
                  <p className="mt-4 font-sans text-sm font-light leading-[1.8] text-cream/50">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTO */}
      <section className="border-y border-gold/15 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O encontro presencial</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}>
              East Coast
              <br />
              <span className="text-gold italic">Medical Experience.</span>
            </h2>
            <p className="body-copy mt-6 max-w-xl">
              {EAST_COAST.description} A edição de fundadores é para médicos que querem construir o
              próximo nível com pares, método e presença — em Miami, longe do piloto automático.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={EAST_COAST.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Conhecer o East Coast
                <ArrowUpRight size={15} />
              </a>
              <a
                href={EAST_COAST.fairUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Conhecer a VIVA
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="paper-panel p-7 md:p-9">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/70">
                {EAST_COAST.edition}
              </p>
              <p className="mt-5 font-display text-3xl leading-tight text-cream md:text-4xl">
                O próximo nível tem uma sala. E uma cidade.
              </p>
              <p className="mt-5 font-sans text-sm font-light leading-[1.85] text-cream/55">
                O East Coast Medical Experience é o encontro presencial da Comunidade. A feira
                pública do mesmo fim de semana é a VIVA Health and Wellness — um espaço para
                encontrar pares, parceiros e novas possibilidades de negócio.
              </p>
              <div className="mt-7 border-t border-gold/20 pt-5">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream/35">
                  Miami · 2027 · Edição Fundadores
                </p>
                <a
                  href={EAST_COAST.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-gold transition-colors hover:text-cream"
                >
                  Ver o site do evento
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Como funciona</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.9rem)" }}>
              Uma entrada
              <br />
              <span className="text-gold italic">por alinhamento.</span>
            </h2>
            <p className="body-copy mt-6">
              A lista de fundadores existe para garantir que a entrada seja uma conversa de
              alinhamento — não uma compra por impulso. Sem cobrança neste site.
            </p>
            <div className="mt-9 text-gold/50">
              <Shield size={80} strokeWidth={0.7} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-gold/25">
              {[
                {
                  n: "01",
                  title: "Você entra na lista",
                  text: "Conte um pouco sobre a sua rotina e o território que mais dói hoje. Leva menos de dois minutos.",
                },
                {
                  n: "02",
                  title: "A equipe confirma o alinhamento",
                  text: "Verificamos se a Comunidade é o ambiente certo para o seu momento — e se não for, dizemos com honestidade.",
                },
                {
                  n: "03",
                  title: "Você recebe o convite",
                  text: "Com as condições de fundador, o calendário da primeira Sala Secreta e o acesso ao grupo privado. A vaga é confirmada após o pagamento.",
                },
              ].map(item => (
                <div key={item.n} className="grid grid-cols-[auto_1fr] gap-5 border-b border-gold/25 py-7">
                  <span className="font-display text-3xl text-gold/55">{item.n}</span>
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

      {/* OFERTA FUNDADOR */}
      <section id="lista" className="scroll-mt-24 border-t border-gold/15 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Condição de fundador</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}>
              As 20 primeiras
              <br />
              <span className="text-gold italic">entram antes.</span>
            </h2>
            <p className="body-copy mt-6 max-w-xl">
              A Comunidade está abrindo com {COMMUNITY.founderSeats} vagas de fundador. Quem entra
              nesse primeiro ciclo participa da construção do ambiente, tem prioridade nas Salas
              Secretas e garante a condição especial de lançamento. Depois das 20 vagas, o investimento
              passa a R$ 2.997.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5" aria-hidden="true">
              {Array.from({ length: COMMUNITY.founderSeats }).map((_, index) => (
                <span key={index} className="h-2.5 w-6 border border-gold/55" />
              ))}
            </div>
            <p className="mt-3 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/60">
              {COMMUNITY.founderSeats} vagas de fundador
            </p>

            <div className="mt-8 border border-gold/35 p-7 md:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/70">
                  Condição de fundador
                </p>
                <span className="border border-gold/40 px-3 py-1 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-gold">
                  20 primeiras entradas
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-2">
                <span className="font-display text-6xl leading-none text-gold md:text-7xl">
                  {formatBRL(COMMUNITY.price)}
                </span>
                <span className="pb-1 font-sans text-sm font-light text-cream/45">à vista</span>
              </div>
              <p className="mt-3 font-sans text-base font-light text-cream/60">
                ou {COMMUNITY.installmentCount}x de {formatBRL(COMMUNITY.installmentPrice)}
              </p>
              <p className="mt-4 flex items-start gap-2 border-t border-gold/20 pt-4 font-sans text-sm font-light leading-relaxed text-cream/60">
                <Check size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                Menos que 1 plantão.
              </p>
              <p className="mt-2 font-sans text-sm font-light text-cream/35">
                <span className="line-through">{formatBRL(COMMUNITY.regularPrice)}</span> depois das 20 vagas
              </p>
              <div className="mt-6 grid gap-3 border-t border-gold/20 pt-5 sm:grid-cols-2">
                {[
                  "Sala Secreta 2x por mês",
                  "Acesso à Comunidade",
                  "Conteúdos sobre os 5 pilares",
                  "Biblioteca dos Guardiões",
                  "Condição no East Coast Medical Experience",
                  "Rede Brasil · EUA · Europa",
                ].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <Check size={13} className="flex-shrink-0 text-gold" />
                    <span className="font-sans text-xs font-light text-cream/60">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-sans text-[0.72rem] font-light leading-relaxed text-cream/35">
                A condição de fundador é limitada às 20 primeiras entradas. Quando as vagas forem
                preenchidas, o investimento passa a R$ 2.997. A lista prioriza a conversa, mas não
                reserva a vaga: a entrada é confirmada por ordem de cadastro e alinhamento.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <LeadForm
              source="comunidade"
              title="Garantir uma das 20 vagas"
              description="Sem cobrança agora. A equipe confirma o alinhamento e envia o convite. A vaga é reservada após a confirmação e o pagamento."
              submitLabel="Quero garantir minha vaga"
              successTitle="Seu interesse está registrado."
              successMessage="A equipe vai revisar o seu cadastro e entrar em contato com o próximo passo. As 20 primeiras entradas mantêm a condição de fundador."
              requirePhone
              showSpecialty
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gold/15 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Perguntas frequentes</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)" }}>
              Antes de
              <br />
              <span className="text-gold italic">decidir.</span>
            </h2>
            <p className="body-copy mt-6 max-w-sm">
              Se a sua pergunta não estiver aqui, entre na lista e escreva para a equipe no formulário.
              Respondemos com honestidade, inclusive quando a resposta é “ainda não é o seu momento”.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Faq items={COMMUNITY_FAQ} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
