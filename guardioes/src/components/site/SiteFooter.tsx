import { Link } from "wouter";
import { ArrowUpRight, Instagram, Linkedin, Youtube } from "lucide-react";
import { EAST_COAST, SITE } from "@/content/site";
import Shield from "./Shield";

const socialLinks = [
  { label: "Instagram", href: SITE.socials.instagram, icon: Instagram },
  { label: "YouTube", href: SITE.socials.youtube, icon: Youtube },
  { label: "LinkedIn", href: SITE.socials.linkedin, icon: Linkedin },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink-2">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="flex items-center gap-3 text-gold">
              <Shield size={42} />
              <div>
                <p className="font-display text-2xl tracking-[0.14em] text-cream">GUARDIÕES</p>
                <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.3em] text-gold/70">
                  Comunidade médica
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md font-display text-2xl leading-snug text-cream/80">
              “O maior legado que deixaremos não está em nenhum currículo: está em quem nos tornamos
              diante de quem nos observa todos os dias.”
            </p>
            <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-smoke">
              {SITE.location}
            </p>
          </div>

          <div>
            <p className="eyebrow">Navegar</p>
            <nav className="mt-5 flex flex-col gap-3" aria-label="Navegação do rodapé">
              {SITE.nav.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover-gold flex items-center gap-2 font-sans text-sm font-light text-cream/55"
                >
                  {item.label}
                  <ArrowUpRight size={12} className="text-gold/40" />
                </Link>
              ))}
              <a href="/" className="hover-gold font-sans text-sm font-light text-cream/55">
                Site do Dr. Santiago
              </a>
              <Link href="/calculadora" className="hover-gold font-sans text-sm font-light text-cream/55">
                Calculadora da Hora Real
              </Link>
            </nav>
          </div>

          <div>
            <p className="eyebrow">Acompanhar</p>
            <div className="mt-5 flex flex-col gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-gold flex items-center gap-3 font-sans text-sm font-light text-cream/55"
                >
                  <Icon size={15} className="text-gold/60" />
                  {label}
                </a>
              ))}
              <a
                href={EAST_COAST.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-gold flex items-center gap-3 font-sans text-sm font-light text-cream/55"
              >
                <ArrowUpRight size={15} className="text-gold/60" />
                East Coast Medical Experience
              </a>
            </div>
            <Link href="/ebook" className="btn btn-ghost mt-7 !min-h-[44px] !px-4 !py-2 !text-[0.58rem]">
              Receber o ebook
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-gold/12 pt-7">
          <p className="max-w-4xl font-sans text-[0.72rem] font-light leading-relaxed text-smoke/85">
            Conteúdo educacional e de desenvolvimento pessoal. Não constitui diagnóstico, prescrição
            ou tratamento médico. O Diagnóstico do Guardião é uma ferramenta de autopercepção e não
            substitui avaliação profissional. Se você está em sofrimento intenso, procure apoio
            médico ou psicológico.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-smoke/70">
              © {new Date().getFullYear()} Comunidade Guardiões. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/manifesto"
                className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-smoke/70 transition-colors hover:text-gold"
              >
                Manifesto
              </Link>
              <Link
                href="/admin"
                className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-smoke/40 transition-colors hover:text-gold"
              >
                Acesso da equipe
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
