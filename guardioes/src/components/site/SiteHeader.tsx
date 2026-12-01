import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/content/site";
import Shield from "./Shield";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          background: solid ? "rgba(8,8,8,0.96)" : "transparent",
          backdropFilter: solid ? "blur(18px)" : "none",
          borderBottom: solid ? "1px solid rgba(198,161,91,0.14)" : "1px solid transparent",
        }}
      >
        <div className="container flex items-center justify-between py-4 md:py-5">
          <Link href="/" className="group flex items-center gap-3" aria-label="Comunidade Guardiões — início">
            <span className="text-gold transition-transform duration-500 group-hover:rotate-[4deg]">
              <Shield size={34} />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className="font-display text-[1.22rem] tracking-[0.12em] text-cream md:text-[1.35rem]"
                style={{ fontWeight: 500 }}
              >
                GUARDIÕES
              </span>
              <span className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.34em] text-gold/75">
                Comunidade médica
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Navegação principal">
            {SITE.nav.map(item => {
              const active = location === item.href || location.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-underline font-mono text-[0.62rem] uppercase tracking-[0.2em] transition-colors duration-200"
                  style={{ color: active ? "#C6A15B" : "rgba(243,237,225,0.62)" }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <Link href="/diagnostico" className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.6rem]">
              Fazer o diagnóstico
            </Link>
            <a href={import.meta.env.BASE_URL + "comunidade#lista"} className="btn btn-gold !min-h-[42px] !px-4 !py-2 !text-[0.6rem]">
              Garantir vaga
              <ArrowUpRight size={13} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(value => !value)}
            className="flex h-11 w-11 items-center justify-center border border-gold/30 text-cream xl:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col bg-ink pt-24 xl:hidden">
          <div className="container flex flex-1 flex-col justify-between pb-10">
            <nav className="flex flex-col" aria-label="Navegação mobile">
              {SITE.nav.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between border-b border-gold/12 py-5"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.6rem] text-gold/55">0{index + 1}</span>
                    <span className="font-display text-4xl text-cream transition-colors group-hover:text-gold">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="text-gold/60" />
                </Link>
              ))}
            </nav>

            <div className="mt-10 space-y-3">
              <Link href="/diagnostico" className="btn btn-gold w-full">
                Descobrir meu nível de esgotamento
              </Link>
              <a href={import.meta.env.BASE_URL + "comunidade#lista"} className="btn btn-ghost w-full">
                Garantir uma das 20 vagas
              </a>
              <p className="pt-3 text-center font-mono text-[0.56rem] uppercase tracking-[0.2em] text-smoke">
                {SITE.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
