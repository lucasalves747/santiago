import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  children?: ReactNode;
  compact?: boolean;
};

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  imagePosition = "center",
  children,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-gold/12 ${compact ? "pt-28 pb-14 md:pt-36 md:pb-20" : "pt-32 pb-20 md:pt-44 md:pb-28"}`}
    >
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt={imageAlt} className="h-full w-full object-cover opacity-45" style={{ objectPosition: imagePosition }} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.98)_0%,rgba(8,8,8,0.86)_42%,rgba(8,8,8,0.38)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,8,8,1)_0%,rgba(8,8,8,0)_45%)]" />
        </div>
      )}

      <div className="container-editorial relative z-10">
        <div className="max-w-4xl">
          <div className="animate-rise flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h1
            className="display-heading animate-rise delay-100 mt-7 text-cream"
            style={{ fontSize: compact ? "clamp(2.8rem, 6vw, 5.1rem)" : "clamp(3.1rem, 7vw, 6.4rem)" }}
          >
            {title}
          </h1>
          {intro && (
            <div
              className="animate-rise delay-200 mt-8 max-w-2xl font-sans text-base font-light leading-[1.85] text-cream/62 md:text-lg"
            >
              {intro}
            </div>
          )}
          {children && <div className="animate-rise delay-300 mt-9">{children}</div>}
        </div>
      </div>
    </section>
  );
}
