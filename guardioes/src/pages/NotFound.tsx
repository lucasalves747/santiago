import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Página não encontrada — Comunidade Guardiões"
        description="A página que você procura não existe ou foi movida."
        path="/404"
        noindex
      />
      <section className="flex min-h-[80vh] items-center pt-28 pb-16">
        <div className="container-editorial text-center">
          <div className="mx-auto flex justify-center text-gold/70">
            <Shield size={70} strokeWidth={0.8} />
          </div>
          <p className="mt-8 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-gold/60">Erro 404</p>
          <h1 className="display-heading mt-4 text-5xl text-cream md:text-7xl">Este caminho não existe.</h1>
          <p className="mx-auto mt-5 max-w-md font-sans text-sm font-light leading-[1.9] text-cream/50">
            Talvez a página tenha sido movida, ou o endereço esteja incompleto. O importante é não
            perder o próximo passo.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn btn-gold">
              Voltar ao início
              <ArrowUpRight size={14} />
            </Link>
            <Link href="/diagnostico" className="btn btn-ghost">
              Fazer o diagnóstico
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
