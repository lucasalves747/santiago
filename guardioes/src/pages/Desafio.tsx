import { Link } from "wouter";
import { ArrowUpRight, Check, Clock3, ShieldCheck, X } from "lucide-react";
import Faq from "@/components/site/Faq";
import LeadForm from "@/components/site/LeadForm";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { CHALLENGE, formatBRL } from "@/content/offers";

const METHOD_IMAGE = `${import.meta.env.BASE_URL}assets/image-3.webp`;

export default function Desafio() {
  return (
    <>
      <Seo
        title="Desafio Guardião 21 Dias — O reset da vida do médico"
        description="Em 21 dias, reorganize tempo, corpo, família, negócio e propósito com um método criado por um médico para a rotina real de plantão. Menos que 1 hora de plantão e menos que 1 consulta no consultório. Garantia de 7 dias."
        path="/desafio"
        image={METHOD_IMAGE}
      />

      <PageHero
        eyebrow="Desafio Guardião · 21 dias"
        title={
          <>
            O reset
            <br />
            da vida
            <br />
            <span className="text-gold italic">do médico.</span>
          </>
        }
        intro={
          <p>
            {CHALLENGE.description} Vinte e um dias. Vinte e cinco minutos por dia. Um sistema para
            sair do modo sobrevivência e voltar a governar a própria vida.
          </p>
        }
        image={METHOD_IMAGE}
        imageAlt="Mãos de médico escrevendo em um caderno de couro"
        imagePosition="center 40%"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#inscricao" className="btn btn-gold">
            Quero garantir minha vaga
            <ArrowUpRight size={15} />
          </a>
          <Link href="/diagnostico" className="btn btn-ghost">
            Fazer o diagnóstico antes
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
          {[
            ["21", "aulas curtas"],
            ["20–25", "minutos por dia"],
            ["1", "Live mensal"],
            ["7", "dias de garantia"],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-gold">{value}</span>
              <span className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-cream/40">{label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* DOR */}
      <section className="border-b border-gold/12 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="eyebrow">A conta que ninguém faz</span>
                </div>
                <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.1rem)" }}>
                  Você não está
                  <br />
                  cansado.
                  <br />
                  <span className="text-gold italic">Está em déficit.</span>
                </h2>
              </div>
              <div className="grid gap-px bg-gold/20 sm:grid-cols-3">
                {[
                  {
                    title: "Tempo",
                    text: "Você trabalha mais de 55 horas e ainda sente que não fez o suficiente. A agenda não é sua — você é dela.",
                  },
                  {
                    title: "Corpo",
                    text: "Sono fragmentado, exames adiados, treino cancelado. O corpo manda sinais e você responde com mais café.",
                  },
                  {
                    title: "Casa",
                    text: "A família aprendeu a não esperar. Você está presente, mas a cabeça ficou no hospital — de novo.",
                  },
                ].map(item => (
                  <div key={item.title} className="bg-ink p-6 md:p-7">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold/60">{item.title}</p>
                    <p className="mt-4 font-sans text-sm font-light leading-[1.8] text-cream/55">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-14 border-l border-gold/50 pl-6 md:pl-8">
              <p className="display-italic max-w-3xl text-2xl leading-relaxed text-cream/75 md:text-3xl">
                “O problema não é falta de disciplina. É que você está tentando resolver um problema
                sistêmico com força de vontade individual.”
              </p>
              <p className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/55">
                Dr. Santiago Vecina
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MÉTODO */}
      <section className="bg-ink-2 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O programa</span>
            </div>
            <h2 className="display-heading mt-5 max-w-3xl text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}>
              Três semanas.
              <br />
              <span className="text-gold italic">Uma ordem que funciona.</span>
            </h2>
            <p className="body-copy mt-6 max-w-2xl">
              O Desafio não tenta consertar tudo ao mesmo tempo. Ele segue a ordem em que a vida
              desmorona — e a ordem em que ela se reconstrói.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {CHALLENGE.weeks.map((week, index) => (
              <Reveal key={week.roman} delay={index * 90}>
                <div className="flex h-full flex-col border border-gold/25 bg-ink p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-5xl text-gold/55">{week.roman}</span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-cream/35">
                      {week.territory}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl leading-tight text-cream">{week.title}</h3>
                  <p className="mt-4 flex-1 font-sans text-sm font-light leading-[1.8] text-cream/55">
                    {week.description}
                  </p>
                  <div className="mt-6 border-t border-gold/20 pt-4">
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-gold/60">Resultado</p>
                    <p className="mt-2 font-sans text-xs font-light leading-relaxed text-cream/45">{week.outcome}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ENTREGÁVEIS */}
      <section className="border-y border-gold/15 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O que está incluído</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.8rem)" }}>
              Tudo o que você
              <br />
              <span className="text-gold italic">precisa para começar.</span>
            </h2>
            <p className="body-copy mt-6">
              Nada de 80 horas de aula para assistir depois. Cada peça foi desenhada para ser usada na
              mesma semana — no plantão, no consultório e em casa.
            </p>
            <div className="mt-9 flex items-center gap-3 border border-gold/25 p-5">
              <Clock3 size={22} className="text-gold" />
              <div>
                <p className="font-display text-xl text-cream">{CHALLENGE.dailyMinutes}</p>
                <p className="mt-1 font-sans text-xs font-light text-cream/45">Compatível com plantão e rotina de consultório.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-px bg-gold/20 sm:grid-cols-2">
              {CHALLENGE.inclusions.map((item, index) => (
                <div
                  key={item.title}
                  className={`bg-ink p-6 ${
                    CHALLENGE.inclusions.length % 2 === 1 && index === CHALLENGE.inclusions.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <Check size={16} className="text-gold" />
                  <h3 className="mt-4 font-display text-xl text-cream">{item.title}</h3>
                  <p className="mt-2 font-sans text-xs font-light leading-[1.75] text-cream/50">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* OFERTA */}
      <section id="inscricao" className="scroll-mt-24 bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Investimento</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}>
              Menos que
              <br />
              um plantão.
              <br />
              <span className="text-gold italic">Mais que um recomeço.</span>
            </h2>
            <div className="mt-9 border border-gold/35 p-7 md:p-9">
              <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                <span className="font-display text-6xl leading-none text-gold md:text-7xl">
                  {formatBRL(CHALLENGE.price)}
                </span>
                <span className="pb-1 font-sans text-sm font-light text-cream/45">à vista</span>
              </div>
              <p className="mt-3 font-sans text-base font-light text-cream/60">
                ou {CHALLENGE.installmentCount}x de {formatBRL(CHALLENGE.installmentPrice)}
              </p>
              <div className="mt-4 grid gap-2 border-t border-gold/20 pt-4 sm:grid-cols-2">
                <p className="flex items-start gap-2 font-sans text-sm font-light leading-relaxed text-cream/60">
                  <Check size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                  Menos que 1 hora de plantão.
                </p>
                <p className="flex items-start gap-2 font-sans text-sm font-light leading-relaxed text-cream/60">
                  <Check size={14} className="mt-0.5 flex-shrink-0 text-gold" />
                  Menos que 1 consulta no seu consultório.
                </p>
              </div>
              <div className="mt-6 space-y-3 border-t border-gold/20 pt-5">
                {[
                  "21 aulas gravadas + Guardian Journal",
                  "Grupo de WhatsApp da turma",
                  "Live no último dia do mês",
                  "Calculadora da Hora Real + templates",
                  "Convite prioritário para as 20 vagas da Comunidade",
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <Check size={14} className="flex-shrink-0 text-gold" />
                    <span className="font-sans text-sm font-light text-cream/60">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-4 border border-gold/20 p-5">
              <ShieldCheck size={24} className="mt-0.5 flex-shrink-0 text-gold" />
              <div>
                <p className="font-display text-xl text-cream">Garantia de {CHALLENGE.guaranteeDays} dias</p>
                <p className="mt-1 font-sans text-xs font-light leading-relaxed text-cream/45">
                  Faça o programa. Se não sentir que valeu, solicite o reembolso dentro do prazo. A
                  única condição é fazer — não apenas assistir.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <X size={15} className="mt-0.5 flex-shrink-0 text-gold/45" />
              <p className="font-sans text-[0.72rem] font-light leading-relaxed text-cream/35">
                Este formulário não realiza cobrança. A equipe confirma a disponibilidade da turma e
                envia o link seguro de inscrição.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <LeadForm
              source="desafio"
              title="Quero garantir minha vaga"
              description="Deixe seus dados para receber o link de inscrição e as condições da próxima turma."
              submitLabel="Quero entrar no Desafio"
              successTitle="Pedido recebido."
              successMessage="A equipe vai confirmar a disponibilidade da turma e enviar o link de inscrição. Nenhuma cobrança foi feita agora."
              requirePhone
              showSpecialty
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Dúvidas reais</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)" }}>
              Antes de
              <br />
              <span className="text-gold italic">começar.</span>
            </h2>
            <div className="mt-8 text-gold/50">
              <Shield size={72} strokeWidth={0.7} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Faq items={CHALLENGE.faq} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
