import { useState } from "react";
import { Minus, Plus } from "lucide-react";

type FaqItem = { q: string; a: string };

type FaqProps = {
  items: readonly FaqItem[];
  className?: string;
};

export default function Faq({ items, className = "" }: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={`border-t border-gold/20 ${className}`}>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="border-b border-gold/20">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-6 py-6 text-left"
              onClick={() => setOpen(expanded ? null : index)}
              aria-expanded={expanded}
            >
              <span className="flex gap-4">
                <span className="mt-1 font-mono text-[0.6rem] tracking-[0.16em] text-gold/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl leading-snug text-cream md:text-2xl">{item.q}</span>
              </span>
              <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center border border-gold/30 text-gold">
                {expanded ? <Minus size={13} /> : <Plus size={13} />}
              </span>
            </button>
            <div
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pl-8 font-sans text-[0.94rem] font-light leading-[1.85] text-cream/60">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
