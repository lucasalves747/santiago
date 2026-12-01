import { Link } from "wouter";
import { ArrowUpRight, Quote } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import CTASection from "@/components/site/CTASection";
import { EAST_COAST, TERRITORIES } from "@/content/site";

const COMMUNITY_IMAGE = `${import.meta.env.BASE_URL}assets/image-2.webp`;

export default function Manifesto() {
  return (
    <>
      <Seo
        title="Manifesto Guardiões — Quem cuida de você?"
        description="O manifesto da Comunidade Guardiões: o médico que passou a vida cuidando dos outros e esqueceu de cuidar de si. Tempo, corpo, família, negócio e propósito — com método, não com motivação."
        path="/manifesto"
        image={COMMUNITY_IMAGE}
      />

      <PageHero
        eyebrow="O manifesto"
        title={
          <>
            Você guardou a vida
            <br />
            de milhares.
            <br />
            <span className="text-gold italic">Chegou a sua vez.</span>
          </>
        }
        intro={
          <p>
            Este não é um texto de autoajuda. É o registro de uma pergunta que a medicina nunca fez
            ao médico: quem cuida de você?
          </p>
        }
        image={COMMUNITY_IMAGE}
        imageAlt="Biblioteca privada com mesa longa, velas e cadeiras de couro"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/diagnostico" className="btn btn-gold">
            Fazer o diagnóstico
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/comunidade" className="btn btn-ghost">
            Conhecer a Comunidade
          </Link>
        </div>
      </PageHero>

      {/* MANIFESTO NA ÍNTEGRA */}
      <section className="border-b border-gold/15 bg-ink-2 py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/65">
              O manifesto, na íntegra
            </p>
            <div className="mt-5 h-px w-12 bg-gold/40" />
            <p className="mt-6 max-w-xs font-sans text-sm font-light leading-[1.85] text-cream/45">
              O texto que abriu a Comunidade. Leia devagar. Depois, escolha o seu primeiro passo.
            </p>
            <div className="mt-10 text-gold/50">
              <Shield size={72} strokeWidth={0.7} />
            </div>
          </aside>
          <div className="max-w-3xl">
            <Reveal>
              <p className="eyebrow">Quem cuida de você?</p>
              <div className="prose-editorial mt-8 space-y-6 text-lg md:text-xl">
                <p>
                  Você jurou cuidar. Fez isso por anos: madrugadas em claro, feriados no plantão, o
                  telefone que nunca desliga. Você segurou a mão de estranhos nos piores dias das
                  vidas deles. Você adiou o seu almoço, o seu treino, o seu sono, o seu casamento, o
                  seu filho — porque alguém precisava de você.
                </p>
                <p>
                  E ninguém nunca perguntou: <strong>quem cuida de você?</strong>
                </p>
                <p>
                  Nós sabemos a resposta. A gente vê no espelho o que você vê no seu: o corpo que
                  ficou para depois, a agenda que virou dona da casa, a família que aprendeu a não
                  esperar, a pergunta que aparece no silêncio do carro — <em>“eu estudei quinze anos
                  para viver assim?”</em>
                </p>
                <p>
                  Eu fiz essa pergunta duas vezes, nos meus dois burnouts. Perdi meu casamento para a
                  esteira. E descobri, do jeito difícil, o que nenhuma faculdade ensina:
                  <strong> a sua vida também é um paciente.</strong> E está esperando há anos que você
                  a examine.
                </p>
                <p>
                  Guardiões é a resposta que eu não tive. Uma irmandade de médicos que decidiram que
                  cuidar de si não é egoísmo — é mordomia. Que energia não é sorte — é sistema. Que
                  presença não é sobra — é prioridade. Que um negócio que aprisiona o dono não é
                  sucesso — é uma jaula cara. E que o maior legado que deixaremos não está em nenhum
                  currículo: está em quem nos tornamos diante de quem nos observa todos os dias.
                </p>
                <p className="font-display text-2xl leading-snug text-gold md:text-3xl">
                  Você guardou a vida de milhares.
                  <br />
                  Chegou a sua vez.
                </p>
              </div>
              <div className="mt-9 flex flex-col gap-4 border-t border-gold/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-2xl text-cream">Dr. Santiago Vecina</p>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold/55">
                    Fundador da Comunidade Guardiões
                  </p>
                </div>
                <Link href="/comunidade" className="btn btn-ghost">
                  Conhecer a Comunidade
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <article className="py-20 md:py-28">
        <div className="container-editorial grid gap-14 lg:grid-cols-[0.32fr_1fr] lg:gap-24">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/65">Índice</p>
            <div className="mt-5 space-y-3 border-l border-gold/25 pl-5">
              {[
                ["I", "O juramento"],
                ["II", "A esteira"],
                ["III", "A pergunta"],
                ["IV", "A segunda formatura"],
                ["V", "Os cinco territórios"],
                ["VI", "A irmandade"],
              ].map(([roman, title]) => (
                <a key={roman} href={`#capitulo-${roman}`} className="block font-sans text-sm font-light text-cream/45 transition-colors hover:text-gold">
                  <span className="mr-3 font-mono text-[0.55rem] text-gold/45">{roman}</span>
                  {title}
                </a>
              ))}
            </div>
            <div className="mt-10 text-gold/50">
              <Shield size={72} strokeWidth={0.7} />
            </div>
          </aside>

          <div className="max-w-3xl">
            <Reveal>
              <section id="capitulo-I" className="scroll-mt-28">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo I</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">O juramento</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    Você jurou cuidar. Fez isso por anos: madrugadas em claro, feriados no plantão, o
                    telefone que segurou a mão de estranhos nos piores dias das vidas deles. Você adiou
                    o seu almoço, o seu treino, o seu sono, o seu casamento, o seu filho — porque alguém
                    precisava de você.
                  </p>
                  <p>
                    E ninguém nunca perguntou: <strong>quem cuida de você?</strong>
                  </p>
                  <p>
                    Nós sabemos a resposta. A gente vê no espelho o que você vê no seu: o corpo que
                    ficou para depois, a agenda que virou dona da casa, a família que aprendeu a não
                    esperar, a pergunta que aparece no silêncio do carro — <em>“eu estudei quinze anos
                    para viver assim?”</em>
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="capitulo-II" className="mt-16 scroll-mt-28 border-t border-gold/15 pt-16">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo II</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">A esteira</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    O inimigo não é a medicina. Não é um concorrente. Não é uma pessoa. O inimigo é
                    <strong> a esteira</strong>: a cultura que ensinou o médico a se anular, a tratar
                    cansaço como honra, a adiar a própria vida para depois do próximo título, concurso
                    ou plantão.
                  </p>
                  <p>
                    A faculdade de medicina é uma das poucas formações do mundo que ensina o aluno a se
                    anular como pré-requisito para a excelência. Você aprendeu que o paciente vem
                    primeiro. Que descanso é fraqueza. Que pedir ajuda é incompetência. Você não está
                    quebrado. Você foi treinado para se quebrar.
                  </p>
                  <p>
                    A esteira não parece uma prisão. Ela parece virtude. Parece dedicação. Parece o
                    preço do sucesso. Só que o preço é alto demais: a saúde, o casamento, os filhos, a
                    alegria de viver e, no fim, a própria vocação.
                  </p>
                </div>
                <blockquote className="mt-9 border-l border-gold/50 pl-6">
                  <Quote size={22} className="text-gold/70" />
                  <p className="display-italic mt-3 text-2xl leading-relaxed text-cream/75 md:text-3xl">
                    “Você está presente, mas você não está aqui.”
                  </p>
                  <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold/55">
                    A frase que o Dr. Santiago ouviu da esposa
                  </p>
                </blockquote>
              </section>
            </Reveal>

            <Reveal>
              <section id="capitulo-III" className="mt-16 scroll-mt-28 border-t border-gold/15 pt-16">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo III</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">A pergunta</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    Eu fiz essa pergunta duas vezes, nos meus dois burnouts. Perdi meu casamento para a
                    esteira. E descobri, do jeito difícil, o que nenhuma faculdade ensina:
                    <strong> a sua vida também é um paciente.</strong> E está esperando há anos que você
                    a examine.
                  </p>
                  <p>
                    O primeiro sinal foi a irritabilidade. O segundo foi o corpo. O terceiro foi o
                    casamento. Quando percebi, tinha construído uma carreira brilhante para uma família
                    que não me conhecia de verdade.
                  </p>
                  <p>
                    O ponto de virada não foi um curso. Foi a constatação: se eu fosse meu próprio
                    paciente, eu me internaria. A partir dali, comecei a procurar o que realmente
                    funcionava para a rotina impossível de um médico — não para a rotina ideal de um
                    livro de produtividade.
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="capitulo-IV" className="mt-16 scroll-mt-28 border-t border-gold/15 pt-16">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo IV</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">A segunda formatura</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    Todo médico teve uma primeira formatura, com juramento de cuidar dos outros. Existe
                    uma segunda formatura que nenhuma faculdade oferece: o dia em que o médico se forma
                    no cuidado de si e no governo da própria vida.
                  </p>
                  <p>
                    Não é uma formatura com diploma. É uma decisão. É o dia em que você para de tratar a
                    sua vida como sobra e começa a tratá-la como prioridade. É o dia em que você aceita
                    que cuidar de si não é egoísmo — é a forma mais alta de cuidar de todos os que
                    dependem de você.
                  </p>
                  <p>
                    O East Coast Medical Experience é o palco simbólico dessa segunda formatura. Mas
                    ela começa antes, no primeiro diagnóstico honesto, na primeira delegação, no
                    primeiro jantar sem celular.{" "}
                    <a
                      href={EAST_COAST.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-cream"
                    >
                      Conhecer o evento em Miami
                    </a>
                    .
                  </p>
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="capitulo-V" className="mt-16 scroll-mt-28 border-t border-gold/15 pt-16">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo V</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">Os cinco territórios</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    A vida do médico não desmorona de uma vez. Ela é invadida território por território.
                    Primeiro cai o tempo. Depois o corpo. Depois a casa, o negócio e, por fim, o
                    propósito.
                  </p>
                  <p>
                    O método reorganiza os cinco na ordem certa, com sistema e tribo. Não são cinco
                    projetos separados. São um único sistema: energia gera paciência, paciência gera
                    presença, processos geram tempo, tempo gera vida.
                  </p>
                </div>

                <div className="mt-9 border-t border-gold/20">
                  {TERRITORIES.map(territory => (
                    <div key={territory.id} className="grid gap-4 border-b border-gold/20 py-6 md:grid-cols-[auto_0.7fr_1.3fr] md:gap-7">
                      <span className="font-display text-3xl text-gold/55">{territory.roman}</span>
                      <div>
                        <p className="font-display text-2xl text-cream">{territory.name}</p>
                        <p className="mt-1 font-sans text-xs font-light italic text-cream/40">{territory.question}</p>
                      </div>
                      <p className="font-sans text-sm font-light leading-[1.8] text-cream/55">{territory.promise}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="capitulo-VI" className="mt-16 scroll-mt-28 border-t border-gold/15 pt-16">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/60">Capítulo VI</p>
                <h2 className="display-heading mt-4 text-4xl text-cream md:text-5xl">A irmandade</h2>
                <div className="prose-editorial mt-7">
                  <p>
                    Guardiões é a irmandade de médicos que decidiram que cuidar de si não é egoísmo — é
                    mordomia. Que energia não é sorte — é sistema. Que presença não é sobra — é
                    prioridade. Que um negócio que aprisiona o dono não é sucesso — é uma jaula cara.
                  </p>
                  <p>
                    E que o maior legado que deixaremos não está em nenhum currículo: está em quem nos
                    tornamos diante de quem nos observa todos os dias.
                  </p>
                  <p>
                    Para o médico que também carrega a fé, cuidar de si é mordomia. Guardar o coração,
                    porque dele procedem as saídas da vida. A fé é fundação visível nos valores e no
                    testemunho — nunca um requisito para pertencer, nem um púlpito disfarçado de aula.
                  </p>
                </div>
                <div className="mt-9 border border-gold/30 p-7 md:p-9">
                  <p className="font-display text-3xl leading-tight text-cream md:text-4xl">
                    Você guardou a vida de milhares.
                    <br />
                    <span className="text-gold italic">Chegou a sua vez.</span>
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link href="/diagnostico" className="btn btn-gold">
                      Fazer o diagnóstico
                      <ArrowUpRight size={15} />
                    </Link>
                    <a href={import.meta.env.BASE_URL + "comunidade#lista"} className="btn btn-ghost">
                      Garantir uma das 20 vagas
                    </a>
                  </div>
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </article>

      <CTASection
        eyebrow="A segunda formatura começa agora"
        title={
          <>
            Você não precisa de mais motivação.
            <span className="text-gold italic"> Precisa de estrutura.</span>
          </>
        }
        intro="O próximo passo é um diagnóstico honesto dos cinco territórios. Cinco minutos. Sem julgamento. Sem resposta certa."
        primaryLabel="Descobrir meu nível de esgotamento"
        primaryHref="/diagnostico"
        secondaryLabel="Conhecer a Comunidade"
        secondaryHref="/comunidade"
      />
    </>
  );
}
