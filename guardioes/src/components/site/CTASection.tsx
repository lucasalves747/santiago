import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import Shield from "./Shield";

type CTASectionProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
};

export default function CTASection({
  eyebrow = "O próximo passo",
  title,
  intro,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  note,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden border-y border-gold/18 bg-ink-2 py-20 md:py-28">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, rgba(198,161,91,0.18), transparent 68%)" }}
      />
      <div className="container-editorial relative z-10 grid gap-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h2 className="display-heading mt-6 max-w-3xl text-cream" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.2rem)" }}>
            {title}
          </h2>
          {intro && (
            <div className="mt-6 max-w-2xl font-sans text-base font-light leading-[1.85] text-cream/60">
              {intro}
            </div>
          )}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryHref} className="btn btn-gold">
              {primaryLabel}
              <ArrowUpRight size={14} />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link href={secondaryHref} className="btn btn-ghost">
                {secondaryLabel}
              </Link>
            )}
          </div>
          {note && (
            <p className="mt-5 max-w-xl font-sans text-[0.78rem] font-light leading-relaxed text-smoke">
              {note}
            </p>
          )}
        </div>

        <div className="hidden justify-end text-gold/70 lg:flex">
          <Shield size={150} strokeWidth={0.7} />
        </div>
      </div>
    </section>
  );
}
