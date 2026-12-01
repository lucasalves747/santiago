import Shield from "./Shield";

type BookCoverProps = {
  className?: string;
};

export default function BookCover({ className = "" }: BookCoverProps) {
  return (
    <div className={`group relative ${className}`} style={{ perspective: "1400px" }}>
      <div
        className="relative mx-auto aspect-[2/3] w-full max-w-[360px] transition-transform duration-700 ease-out group-hover:[transform:rotateY(-6deg)_rotateX(2deg)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-y-0 left-0 w-[18px]"
          style={{
            background: "linear-gradient(90deg, #050505, #17130c 60%, #0b0907)",
            transform: "rotateY(-24deg) translateX(-8px)",
            transformOrigin: "left",
          }}
        />
        <div
          className="relative flex h-full flex-col justify-between overflow-hidden border border-gold/50 p-7 md:p-9"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(198,161,91,0.14), transparent 46%), linear-gradient(160deg, #11100c 0%, #080808 55%, #0d0b08 100%)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(198,161,91,0.12)",
          }}
        >
          <div className="flex items-start justify-between">
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.3em] text-gold/70">Guardiões</span>
            <Shield size={28} className="text-gold" />
          </div>

          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-cream/45">Ebook gratuito</p>
            <h3 className="display-heading mt-4 text-cream" style={{ fontSize: "clamp(2.4rem, 5vw, 3.3rem)" }}>
              As 10 horas
              <br />
              <span className="text-gold">escondidas</span>
            </h3>
            <p className="display-italic mt-4 text-lg text-cream/65">O tempo que você tem mas não vê</p>
            <div className="mt-7 h-px w-14 bg-gold/60" />
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-cream/80">Dr. Santiago Vecina</p>
              <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-gold/55">Comunidade Guardiões</p>
            </div>
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-cream/30">Edição 01</span>
          </div>
        </div>
      </div>
    </div>
  );
}
