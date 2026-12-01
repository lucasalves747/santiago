import { Link, useSearch } from "wouter";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { SITE } from "@/content/site";

const contentByType: Record<string, { title: string; message: string; next: string }> = {
  ebook: {
    title: "O ebook é seu.",
    message:
      "O link de download está disponível abaixo. Comece pela auditoria da agenda para encontrar as suas 10 horas.",
    next: "Baixar o ebook agora",
  },
  diagnostico: {
    title: "Seu diagnóstico foi registrado.",
    message:
      "Seu resultado foi compartilhado com a equipe. Se o diagnóstico apontou um território em colapso, comece por ele.",
    next: "Conhecer o Desafio 21 Dias",
  },
  comunidade: {
    title: "Você está na lista.",
    message:
      "A equipe vai revisar o seu cadastro e entrar em contato com o convite e as condições de fundador. Enquanto isso, faça o diagnóstico para chegar na conversa com um retrato claro do seu momento.",
    next: "Fazer o diagnóstico",
  },
  desafio: {
    title: "Pedido de vaga recebido.",
    message:
      "A equipe vai confirmar a disponibilidade da próxima turma e enviar o link de inscrição.",
    next: "Ler o manifesto",
  },
  calculadora: {
    title: "Seu cálculo foi registrado.",
    message:
      "Seu cálculo foi compartilhado com a equipe. Faça o diagnóstico dos cinco territórios para decidir por onde começar.",
    next: "Fazer o diagnóstico",
  },
  default: {
    title: "Recebido.",
    message:
      "Seu cadastro chegou. A equipe vai processar os seus dados e entrar em contato com o próximo passo. Enquanto isso, explore o manifesto e o diagnóstico.",
    next: "Fazer o diagnóstico",
  },
};

export default function Obrigado() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const type = params.get("tipo") ?? "default";
  const content = Object.hasOwn(contentByType, type) ? contentByType[type] : contentByType.default;
  const nextHref = type === "diagnostico" ? "/desafio" : type === "desafio" ? "/manifesto" : "/diagnostico";

  return (
    <>
      <Seo
        title="Obrigado — Comunidade Guardiões"
        description="Seu cadastro foi recebido. Confira os próximos passos da Comunidade Guardiões."
        path="/obrigado"
        noindex
      />

      <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-28 pb-16">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, rgba(198,161,91,0.22), transparent 66%)" }}
        />
        <div className="container-editorial relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex justify-center text-gold">
              <Shield size={64} strokeWidth={0.8} />
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="eyebrow">Cadastro confirmado</span>
              <span className="h-px w-8 bg-gold" />
            </div>
            <h1 className="display-heading mt-5 text-4xl text-cream md:text-6xl">{content.title}</h1>
            <p className="mx-auto mt-6 max-w-xl font-sans text-base font-light leading-[1.9] text-cream/60">
              {content.message}
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              {type === "ebook" ? (
                <a href={SITE.ebookPath} download className="btn btn-gold">
                  <ArrowDownToLine size={15} />
                  Baixar o ebook
                </a>
              ) : (
                <Link href={nextHref} className="btn btn-gold">
                  {content.next}
                  <ArrowUpRight size={15} />
                </Link>
              )}
              <Link href="/" className="btn btn-ghost">
                Voltar ao início
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
