import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw, ShieldCheck } from "lucide-react";
import LeadForm from "@/components/site/LeadForm";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import {
  QUIZ_QUESTIONS,
  TERRITORY_LABELS,
  TERRITORY_ORDER,
  calculateQuizResult,
  territoryStatus,
} from "@/content/quiz";

export default function Diagnostico() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const question = QUIZ_QUESTIONS[current];
  const selected = answers[question?.id ?? ""];
  const progress = ((current + 1) / QUIZ_QUESTIONS.length) * 100;
  const result = calculateQuizResult(answers);

  const choose = (score: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: score }));
  };

  const next = () => {
    if (selected === undefined) return;
    if (current === QUIZ_QUESTIONS.length - 1) {
      setFinished(true);
      return;
    }
    setCurrent(value => value + 1);
  };

  const restart = () => {
    setStarted(false);
    setFinished(false);
    setCurrent(0);
    setAnswers({});
  };

  return (
    <>
      <Seo
        title="Diagnóstico do Guardião — Onde a sua vida está sangrando primeiro?"
        description="Quinze perguntas sobre tempo, corpo, família, negócio e propósito. Descubra o seu nível de esgotamento e o território que precisa de atenção primeiro."
        path="/diagnostico"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Quiz",
          name: "Diagnóstico do Guardião",
          about: "Autopercepção dos cinco territórios da vida do médico",
          educationalLevel: "Profissional de saúde",
        }}
      />

      <PageHero
        eyebrow="Diagnóstico do Guardião"
        title={
          <>
            Onde a sua vida
            <br />
            está sangrando
            <br />
            <span className="text-gold italic">primeiro?</span>
          </>
        }
        intro={
          <p>
            Quinze perguntas. Cinco territórios. Nenhuma resposta certa. O objetivo não é te julgar —
            é mostrar, com honestidade, qual área está sustentando as outras e qual está pedindo
            socorro em silêncio.
          </p>
        }
        compact
      >
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {[
            ["15", "perguntas"],
            ["5", "territórios"],
            ["5 min", "de tempo"],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-gold">{value}</span>
              <span className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-cream/40">{label}</span>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-ink-2 py-16 md:py-24">
        <div className="container-editorial">
          {!started && (
            <Reveal>
              <div className="mx-auto max-w-3xl">
                <div className="paper-panel p-7 md:p-10">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-gold" />
                    <span className="eyebrow">Antes de começar</span>
                  </div>
                  <h2 className="display-heading mt-5 text-3xl text-cream md:text-4xl">
                    Responda como você está — não como gostaria de estar.
                  </h2>
                  <div className="mt-6 space-y-4 font-sans text-sm font-light leading-[1.85] text-cream/55">
                    <p>
                      O Diagnóstico do Guardião é uma ferramenta de autopercepção. Ele não é um
                      diagnóstico clínico, não substitui avaliação médica ou psicológica e não mede
                      doença.
                    </p>
                    <p>
                      Leva cerca de cinco minutos. Não há resposta certa. O resultado é um retrato do
                      seu momento atual — e um convite para olhar para ele com método, não com culpa.
                    </p>
                  </div>
                  <div className="mt-8 grid gap-3 border-t border-gold/20 pt-6 sm:grid-cols-5">
                    {TERRITORY_ORDER.map((territory, index) => (
                      <div key={territory} className="flex items-center gap-2">
                        <span className="font-display text-xl text-gold/60">0{index + 1}</span>
                        <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-cream/50">
                          {TERRITORY_LABELS[territory]}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={() => setStarted(true)} className="btn btn-gold mt-8 w-full sm:w-auto">
                    Começar o diagnóstico
                    <ArrowRight size={15} />
                  </button>
                  <p className="mt-4 font-sans text-[0.72rem] font-light text-cream/35">
                    Suas respostas são usadas para gerar o resultado e, se você quiser, para receber os
                    próximos passos. Você pode fazer o quiz sem se cadastrar.
                  </p>
                </div>
              </div>
            </Reveal>
          )}

          {started && !finished && question && (
            <Reveal>
              <div className="mx-auto max-w-3xl">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/65">
                      {TERRITORY_LABELS[question.territory]}
                    </p>
                    <p className="mt-1 font-sans text-xs font-light text-cream/40">
                      Pergunta {current + 1} de {QUIZ_QUESTIONS.length}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={restart}
                    className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-cream/35 transition-colors hover:text-gold"
                  >
                    Recomeçar
                  </button>
                </div>

                <div className="h-px w-full bg-gold/15">
                  <div className="h-px bg-gold transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>

                <div className="paper-panel mt-7 p-7 md:p-10">
                  <h2 className="font-display text-3xl leading-tight text-cream md:text-4xl">{question.prompt}</h2>
                  <div className="mt-7 space-y-3" role="group" aria-label="Opções de resposta">
                    {question.options.map((option, index) => {
                      const active = selected === option.score;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => choose(option.score)}
                          aria-pressed={active}
                          className="flex w-full items-start gap-4 border p-4 text-left transition-all duration-200 md:p-5"
                          style={{
                            borderColor: active ? "#C6A15B" : "rgba(198,161,91,0.18)",
                            background: active ? "rgba(198,161,91,0.09)" : "rgba(8,8,8,0.35)",
                          }}
                        >
                          <span
                            className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center border font-mono text-[0.55rem]"
                            style={{
                              borderColor: active ? "#C6A15B" : "rgba(198,161,91,0.3)",
                              color: active ? "#080808" : "#C6A15B",
                              background: active ? "#C6A15B" : "transparent",
                            }}
                          >
                            {active ? <Check size={13} /> : String.fromCharCode(65 + index)}
                          </span>
                          <span className="font-sans text-sm font-light leading-relaxed text-cream/75">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setCurrent(value => Math.max(0, value - 1))}
                      disabled={current === 0}
                      className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-cream/40 transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowLeft size={13} /> Anterior
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      disabled={selected === undefined}
                      className="btn btn-gold !min-h-[46px] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {current === QUIZ_QUESTIONS.length - 1 ? "Ver meu resultado" : "Continuar"}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {finished && (
            <Reveal>
              <div className="mx-auto max-w-4xl">
                <div className="text-center">
                  <div className="mx-auto flex justify-center text-gold">
                    <Shield size={58} strokeWidth={0.9} />
                  </div>
                  <p className="mt-6 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/65">
                    Seu resultado
                  </p>
                  <h2 className="display-heading mt-3 text-4xl text-cream md:text-5xl">{result.level.label}</h2>
                  <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cream/35">
                    {result.level.range} · {result.score}/100
                  </p>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                  <div className="paper-panel p-7 text-center">
                    <div className="relative mx-auto h-44 w-44">
                      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(198,161,91,0.15)" strokeWidth="5" />
                        <circle
                          cx="60"
                          cy="60"
                          r="52"
                          fill="none"
                          stroke="#C6A15B"
                          strokeWidth="5"
                          strokeLinecap="butt"
                          strokeDasharray={`${(result.score / 100) * 327} 327`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-display text-5xl text-cream">{result.score}</span>
                        <span className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-gold/60">de 100</span>
                      </div>
                    </div>
                    <p className="mt-5 font-sans text-xs font-light leading-relaxed text-cream/45">
                      Quanto maior a pontuação, mais estrutura você já tem em funcionamento. O número
                      não é uma nota — é um ponto de partida.
                    </p>
                    <div className="mt-6 flex flex-col gap-2">
                      <Link href={result.level.ctaHref} className="btn btn-gold w-full">
                        {result.level.ctaLabel}
                        <ArrowUpRight size={14} />
                      </Link>
                      <button type="button" onClick={restart} className="btn btn-ghost w-full !min-h-[44px] !py-2 !text-[0.58rem]">
                        <RotateCcw size={13} /> Refazer o diagnóstico
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="border-t border-gold/25">
                      {TERRITORY_ORDER.map(territory => {
                        const value = result.territoryScores[territory];
                        return (
                          <div key={territory} className="border-b border-gold/25 py-4">
                            <div className="flex items-center justify-between gap-4">
                              <span className="font-display text-xl text-cream">{TERRITORY_LABELS[territory]}</span>
                              <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-gold/65">
                                {value}/100 · {territoryStatus(value)}
                              </span>
                            </div>
                            <div className="mt-3 h-px w-full bg-gold/15">
                              <div className="h-px bg-gold/70 transition-all duration-700" style={{ width: `${value}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-7">
                      <p className="font-sans text-sm font-light leading-[1.9] text-cream/65">{result.level.summary}</p>
                      <p className="mt-4 font-sans text-sm font-light leading-[1.9] text-cream/50">{result.level.meaning}</p>
                      <p className="mt-4 border-l border-gold/45 pl-4 font-sans text-sm font-light leading-[1.9] text-gold/80">
                        {result.level.nextStep}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-gold" />
                      <span className="eyebrow">Quer receber o resultado?</span>
                    </div>
                    <h3 className="display-heading mt-4 text-3xl text-cream md:text-4xl">
                      Guarde este retrato.
                      <br />
                      <span className="text-gold italic">E receba o próximo passo.</span>
                    </h3>
                    <p className="body-copy mt-5">
                      Deixe seus dados para compartilhar seu resultado com a equipe Guardiões.
                    </p>
                    <div className="mt-6 flex items-start gap-3">
                      <ShieldCheck size={17} className="mt-0.5 flex-shrink-0 text-gold/60" />
                      <p className="font-sans text-xs font-light leading-relaxed text-cream/35">
                        O resultado é uma ferramenta educacional de autopercepção. Não substitui
                        avaliação médica ou psicológica.
                      </p>
                    </div>
                  </div>
                  <LeadForm
                    source="diagnostico"
                    title="Registrar meu resultado"
                    submitLabel="Registrar diagnóstico"
                    successTitle="Diagnóstico registrado."
                    successMessage="Seu diagnóstico dos cinco territórios foi registrado."
                    requirePhone
                    showSpecialty
                    compact
                    extraData={{
                      quizAnswers: answers,
                      quizScore: result.score,
                      quizLevel: result.level.label,
                      territoryScores: result.territoryScores,
                    }}
                  />
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
