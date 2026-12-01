import { useState } from "react";
import { ArrowUpRight, Calculator, RotateCcw } from "lucide-react";
import LeadForm from "@/components/site/LeadForm";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";

type FormState = {
  renda: string;
  custos: string;
  horasSemana: string;
  semanasMes: string;
  horasNaoRemuneradas: string;
};

const initialForm: FormState = {
  renda: "",
  custos: "",
  horasSemana: "60",
  semanasMes: "4",
  horasNaoRemuneradas: "10",
};

function parseNumber(value: string): number {
  const normalized = value.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Calculadora() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [result, setResult] = useState<null | {
    horaReal: number;
    horaPercebida: number;
    horasPagasMes: number;
    lucro: number;
    diferenca: number;
    percentual: number;
  }>(null);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setResult(null);
  };

  const calculate = () => {
    const renda = parseNumber(form.renda);
    const custos = parseNumber(form.custos);
    const horasSemana = parseNumber(form.horasSemana);
    const semanasMes = parseNumber(form.semanasMes);
    const horasNaoRemuneradas = parseNumber(form.horasNaoRemuneradas);

    if (renda <= 0 || horasSemana <= 0 || semanasMes <= 0) {
      setError("Preencha a renda mensal, as horas por semana e as semanas por mês para calcular.");
      return;
    }
    if (horasNaoRemuneradas >= horasSemana) {
      setError("As horas não remuneradas precisam ser menores que o total de horas trabalhadas.");
      return;
    }

    setError(null);
    const horasPagasMes = Math.max((horasSemana - horasNaoRemuneradas) * semanasMes, 1);
    const lucro = Math.max(renda - custos, 0);
    const horaReal = lucro / horasPagasMes;
    const horaPercebida = renda / (horasSemana * semanasMes);
    const diferenca = horaReal - horaPercebida;
    const percentual = horaPercebida > 0 ? (diferenca / horaPercebida) * 100 : 0;

    setResult({ horaReal, horaPercebida, horasPagasMes, lucro, diferenca, percentual });
  };

  const reset = () => {
    setForm(initialForm);
    setResult(null);
    setError(null);
  };

  return (
    <>
      <Seo
        title="Calculadora da Hora Real — Quanto vale, de fato, a sua hora?"
        description="Descubra quanto vale a sua hora como médico quando você desconta custos, horas não remuneradas e trabalho invisível. Uma ferramenta gratuita da Comunidade Guardiões."
        path="/calculadora"
      />

      <PageHero
        eyebrow="Calculadora da Hora Real"
        title={
          <>
            Você sabe quanto
            <br />
            cobra por consulta.
            <br />
            <span className="text-gold italic">Sabe quanto vale a sua hora?</span>
          </>
        }
        intro={
          <p>
            A maioria dos médicos calcula o valor da hora dividindo a receita pelas horas de
            consultório. O problema é que a vida real inclui custos, gestão, deslocamento, estudo e
            tudo o que não aparece na agenda. Esta calculadora mostra o número verdadeiro.
          </p>
        }
        compact
      >
        <div className="flex items-center gap-3">
          <Calculator size={18} className="text-gold" />
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-cream/45">
            Gratuito · resultado imediato
          </span>
        </div>
      </PageHero>

      <section className="bg-ink-2 py-16 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <Reveal>
            <div className="paper-panel p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="eyebrow">Seus números</span>
              </div>
              <h2 className="display-heading mt-5 text-3xl text-cream md:text-4xl">
                Coloque os números reais.
              </h2>
              <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/45">
                Não use a renda ideal. Use a que entrou no mês passado. A honestidade aqui é o que
                torna o resultado útil.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="input-label" htmlFor="renda">
                    Renda mensal bruta (R$)
                  </label>
                  <input
                    id="renda"
                    className="input-field"
                    inputMode="decimal"
                    value={form.renda}
                    onChange={event => update("renda", event.target.value)}
                    placeholder="Ex.: 45.000"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="input-label" htmlFor="custos">
                    Custos fixos mensais da atividade (R$)
                  </label>
                  <input
                    id="custos"
                    className="input-field"
                    inputMode="decimal"
                    value={form.custos}
                    onChange={event => update("custos", event.target.value)}
                    placeholder="Aluguel, equipe, impostos, materiais…"
                  />
                </div>
                <div>
                  <label className="input-label" htmlFor="horasSemana">
                    Horas trabalhadas por semana
                  </label>
                  <input
                    id="horasSemana"
                    className="input-field"
                    inputMode="decimal"
                    value={form.horasSemana}
                    onChange={event => update("horasSemana", event.target.value)}
                    placeholder="Ex.: 60"
                  />
                </div>
                <div>
                  <label className="input-label" htmlFor="semanasMes">
                    Semanas trabalhadas por mês
                  </label>
                  <input
                    id="semanasMes"
                    className="input-field"
                    inputMode="decimal"
                    value={form.semanasMes}
                    onChange={event => update("semanasMes", event.target.value)}
                    placeholder="Ex.: 4"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="input-label" htmlFor="horasNaoRemuneradas">
                    Horas não remuneradas por semana
                  </label>
                  <input
                    id="horasNaoRemuneradas"
                    className="input-field"
                    inputMode="decimal"
                    value={form.horasNaoRemuneradas}
                    onChange={event => update("horasNaoRemuneradas", event.target.value)}
                    placeholder="Gestão, estudo, deslocamento, mensagens…"
                  />
                  <p className="mt-2 font-sans text-[0.72rem] font-light leading-relaxed text-cream/35">
                    Inclua tudo o que consome tempo de trabalho mas não gera receita direta.
                  </p>
                </div>
              </div>

              {error && (
                <p className="mt-4 border-l border-wine bg-wine/10 px-3 py-2 font-sans text-[0.78rem] text-[#e0a3a3]" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={calculate} className="btn btn-gold flex-1">
                  Calcular minha hora real
                  <ArrowUpRight size={15} />
                </button>
                <button type="button" onClick={reset} className="btn btn-ghost">
                  <RotateCcw size={13} /> Limpar
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {!result ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center border border-gold/20 bg-ink p-8 text-center">
                <Shield size={64} className="text-gold/45" strokeWidth={0.7} />
                <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-cream/65">
                  O resultado aparece aqui quando você preencher os números.
                </p>
                <p className="mt-3 max-w-sm font-sans text-xs font-light leading-relaxed text-cream/35">
                  Nenhum dado é enviado para calcular. O cálculo acontece no seu navegador.
                </p>
              </div>
            ) : (
              <div className="paper-panel-strong p-7 md:p-9">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-gold/70">
                  Sua hora real
                </p>
                <div className="mt-4 flex flex-wrap items-end gap-3">
                  <span className="font-display text-6xl leading-none text-gold md:text-7xl">
                    {formatMoney(result.horaReal)}
                  </span>
                  <span className="pb-1 font-sans text-sm font-light text-cream/45">por hora remunerada</span>
                </div>
                <p className="mt-4 font-sans text-sm font-light leading-[1.85] text-cream/60">
                  Você calculava {formatMoney(result.horaPercebida)} por hora. A diferença é de{" "}
                  <strong className="text-cream">{formatMoney(Math.abs(result.diferenca))}</strong> por hora
                  {result.diferenca < 0 ? " a menos" : " a mais"} do que imaginava.
                </p>

                <div className="mt-7 grid gap-px bg-gold/20 sm:grid-cols-3">
                  <div className="bg-ink p-4">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/35">Horas pagas/mês</p>
                    <p className="mt-2 font-display text-2xl text-cream">{Math.round(result.horasPagasMes)}h</p>
                  </div>
                  <div className="bg-ink p-4">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/35">Lucro após custos</p>
                    <p className="mt-2 font-display text-2xl text-cream">{formatMoney(result.lucro)}</p>
                  </div>
                  <div className="bg-ink p-4">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cream/35">Diferença</p>
                    <p className="mt-2 font-display text-2xl text-gold">{result.percentual.toFixed(0)}%</p>
                  </div>
                </div>

                <div className="mt-7 border-t border-gold/20 pt-5">
                  <p className="font-sans text-sm font-light leading-[1.9] text-cream/55">
                    Esse número não é sobre ganhar mais. É sobre ver o custo real de cada hora e
                    decidir onde ela está sendo gasta. Médicos com uma hora real baixa não precisam
                    necessariamente de mais pacientes — precisam de mais estrutura, delegação e
                    clareza sobre o que só eles podem fazer.
                  </p>
                  <p className="mt-3 font-sans text-xs font-light leading-relaxed text-cream/35">
                    O cálculo considera a renda bruta menos os custos fixos, dividida pelas horas
                    efetivamente remuneradas. Não inclui impostos variáveis, férias ou benefícios.
                  </p>
                </div>

                <div className="mt-7">
                  <LeadForm
                    source="calculadora"
                    title="Registrar meu cálculo"
                    description="Deixe seus dados para compartilhar o cálculo com a equipe Guardiões."
                    submitLabel="Registrar cálculo"
                    successTitle="Número recebido."
                    successMessage="Seu cálculo foi registrado. Você pode continuar pelo diagnóstico dos cinco territórios."
                    requirePhone
                    showSpecialty
                    compact
                    extraData={{
                      calculatorData: {
                        renda: parseNumber(form.renda),
                        custos: parseNumber(form.custos),
                        horasSemana: parseNumber(form.horasSemana),
                        semanasMes: parseNumber(form.semanasMes),
                        horasNaoRemuneradas: parseNumber(form.horasNaoRemuneradas),
                        horasPagasMes: Math.round(result.horasPagasMes),
                        lucro: Math.round(result.lucro),
                      },
                      calculatorResult: result.horaReal.toFixed(2),
                    }}
                  />
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
