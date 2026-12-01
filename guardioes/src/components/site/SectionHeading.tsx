import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
          <span className="h-px w-7 bg-gold/70" />
          <span className="eyebrow">{eyebrow}</span>
          {centered && <span className="h-px w-7 bg-gold/70" />}
        </div>
      )}
      <h2
        className={`display-heading mt-5 text-cream ${titleClassName}`}
        style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.65rem)" }}
      >
        {title}
      </h2>
      {intro && (
        <div
          className={`body-copy mt-6 max-w-2xl ${centered ? "mx-auto" : ""}`}
          style={{ color: "rgba(243,237,225,0.58)" }}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
