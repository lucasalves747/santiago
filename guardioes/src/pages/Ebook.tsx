import { useState } from "react";
import { Link } from "wouter";
import { ArrowDownToLine, ArrowUpRight, BookOpen, Check } from "lucide-react";
import BookCover from "@/components/site/BookCover";
import LeadForm from "@/components/site/LeadForm";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { SITE } from "@/content/site";

const chapters = [
  {
    n: "01",
    title: "A auditoria da agenda",
    text: "Por que você não sabe para onde o tempo vai — e o exercício de 30 minutos que revela os 7 ladrões de tempo específicos do médico.",
  },
  {
    n: "02",
    title: "Os 3 Blocos Inegociáveis",
    text: "Armadura, Silêncio e Legado: os três compromissos que sustentam uma vida estruturada, mesmo em semana de plantão.",
  },
  {
    n: "03",
    title: "A delegação mínima",
    text: "O que só você pode fazer, o Princípio da Hora Médica e as 5 primeiras delegações que todo médico deveria fazer.",
  },
  {
    n: "04",
    title: "Os rituais de transição",
    text: "Como sair do modo médico e entrar em casa sem levar o hospital na cabeça. Três rituais de 5 a 10 minutos.",
  },
  {
    n: "05",
    title: "O mapa é seu",
    text: "Como integrar os quatro sistemas e transformar as 10 horas recuperadas em presença, saúde e direção.",
  },
];

export default function Ebook() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <>
      <Seo
        title="As 10 Horas Escondidas — Ebook gratuito para médicos"
        description="O sistema para recuperar 10 horas por semana da sua rotina médica sem trabalhar menos e sem abrir mão de pacientes. Ebook gratuito do Dr. Santiago Vecina."
        path="/ebook"
      />

      <PageHero
        eyebrow="Ebook gratuito"
        title={
          <>
            As 10 horas
            <br />
            <span className="text-gold italic">escondidas.</span>
          </>
        }
        intro={
          <p>
            O tempo que você jura não ter está escondido em lugares que nenhum aplicativo de
            produtividade mostra. Este ebook é o mapa para encontrá-lo — sem trabalhar menos, sem
            abrir mão de pacientes e sem virar a noite estudando produtividade.
          </p>
        }
        compact
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#baixar" className="btn btn-gold">
            Receber o ebook gratuito
            <ArrowUpRight size={15} />
          </a>
          <Link href="/diagnostico" className="btn btn-ghost">
            Fazer o diagnóstico primeiro
          </Link>
        </div>
      </PageHero>

      <section className="border-b border-gold/12 py-16 md:py-24">
        <div className="container-editorial grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <Reveal>
            <BookCover />
          </Reveal>
          <Reveal delay={120}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">O que você vai encontrar</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.3rem, 4.4vw, 3.8rem)" }}>
              Não é mais um
              <br />
              <span className="text-gold italic">manual de produtividade.</span>
            </h2>
            <p className="body-copy mt-6">
              É um sistema criado por um médico para a rotina impossível de quem vive entre plantão,
              consultório, gestão e família. Cada capítulo termina com um exercício prático — não com
              uma frase motivacional.
            </p>
            <div className="mt-8 space-y-4">
              {chapters.map(chapter => (
                <div key={chapter.n} className="grid grid-cols-[auto_1fr] gap-4 border-t border-gold/15 pt-4">
                  <span className="font-mono text-[0.58rem] tracking-[0.18em] text-gold/55">{chapter.n}</span>
                  <div>
                    <p className="font-display text-xl text-cream">{chapter.title}</p>
                    <p className="mt-1 font-sans text-sm font-light leading-[1.75] text-cream/50">{chapter.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="baixar" className="scroll-mt-24 bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Download imediato</span>
            </div>
            <h2 className="display-heading mt-5 text-cream" style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.2rem)" }}>
              Comece pelas
              <br />
              <span className="text-gold italic">próximas 10 horas.</span>
            </h2>
            <p className="body-copy mt-6">
              Preencha o formulário para liberar o PDF. O download é imediato e o arquivo fica
              disponível nesta página.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "PDF completo, leitura em 45–60 minutos",
                "Exercícios práticos ao fim de cada capítulo",
                "Linguagem direta, sem jargão de produtividade",
                "Gratuito — sem cartão, sem pegadinha",
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <Check size={14} className="flex-shrink-0 text-gold" />
                  <span className="font-sans text-sm font-light text-cream/55">{item}</span>
                </div>
              ))}
            </div>

            {unlocked && (
              <div className="mt-9 border border-gold/40 bg-ink p-6" aria-live="polite">
                <div className="flex items-start gap-4">
                  <ArrowDownToLine size={24} className="mt-0.5 flex-shrink-0 text-gold" />
                  <div>
                    <p className="font-display text-2xl text-cream">Seu ebook está liberado.</p>
                    <p className="mt-2 font-sans text-sm font-light leading-relaxed text-cream/50">
                      Baixe o PDF e comece pela auditoria da agenda. Reserve 30 minutos — é o único
                      investimento que o livro pede antes de devolver as suas horas.
                    </p>
                    <a
                      href={SITE.ebookPath}
                      download
                      className="btn btn-gold mt-5 !min-h-[44px] !px-4 !py-2 !text-[0.58rem]"
                    >
                      <ArrowDownToLine size={14} />
                      Baixar As 10 Horas Escondidas
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex items-start gap-3">
              <Shield size={18} className="mt-0.5 flex-shrink-0 text-gold/50" />
              <p className="font-sans text-xs font-light leading-relaxed text-cream/35">
                Seus dados são usados para entregar o material e comunicações da Comunidade Guardiões.
                Você pode solicitar a exclusão a qualquer momento.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <LeadForm
              source="ebook"
              title="Liberar o ebook"
              description="O download é imediato após o cadastro."
              submitLabel="Baixar o ebook agora"
              successTitle="Pronto. O ebook é seu."
              successMessage="O link de download está liberado nesta página."
              requirePhone={false}
              showPhone
              showSpecialty
              onSuccess={() => setUnlocked(true)}
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold/15 py-16 md:py-20">
        <div className="container-editorial grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center border border-gold/35 text-gold">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-gold/60">Quem escreveu</p>
              <p className="mt-2 font-display text-2xl text-cream">Dr. Santiago Vecina</p>
              <p className="mt-2 max-w-2xl font-sans text-sm font-light leading-relaxed text-cream/50">
                Médico, nutrólogo, autor de cinco livros e Ultraman finisher. Depois de dois burnouts e
                da reconstrução da própria vida, criou o sistema que hoje sustenta a Comunidade
                Guardiões.
              </p>
            </div>
          </div>
          <Link href="/manifesto" className="btn btn-ghost">
            Ler o manifesto
          </Link>
        </div>
      </section>
    </>
  );
}
