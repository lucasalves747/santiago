import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { createLead, type LeadExtraData } from "@/lib/leads";
import { getSource, getUtm, normalizePhone } from "@/lib/tracking";
import Shield from "./Shield";

type LeadFormProps = {
  source: string;
  title?: string;
  description?: string;
  submitLabel?: string;
  successTitle?: string;
  successMessage?: string;
  requirePhone?: boolean;
  showSpecialty?: boolean;
  showPhone?: boolean;
  compact?: boolean;
  className?: string;
  extraData?: LeadExtraData;
  onSuccess?: () => void;
  id?: string;
};

const SPECIALTIES = [
  "Clínica médica",
  "Cirurgia",
  "Pediatria",
  "Ginecologia e obstetrícia",
  "Psiquiatria",
  "Cardiologia",
  "Dermatologia",
  "Ortopedia",
  "Oftalmologia",
  "Otorrinolaringologia",
  "Neurologia",
  "Endocrinologia",
  "Gastroenterologia",
  "Medicina de família",
  "Medicina do trabalho",
  "Gestão / direção clínica",
  "Outra",
];

export default function LeadForm({
  source,
  title,
  description,
  submitLabel = "Quero receber",
  successTitle = "Recebido.",
  successMessage = "Seu cadastro está na lista.",
  requirePhone = true,
  showSpecialty = true,
  showPhone = true,
  compact = false,
  className = "",
  extraData,
  onSuccess,
  id,
}: LeadFormProps) {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setError(null);

    if (honeypot) {
      setSuccess(true);
      return;
    }
    if (name.trim().length < 2) {
      setError("Informe seu nome completo.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (showPhone && requirePhone && normalizePhone(phone).replace(/\D/g, "").length < 8) {
      setError("Informe um WhatsApp válido com DDD ou código do país.");
      return;
    }
    if (!consent) {
      setError("Para receber o material, você precisa concordar com o uso dos seus dados.");
      return;
    }

    const utm = getUtm();
    setPending(true);
    try {
      await createLead({
        name: name.trim(),
        email: email.trim(),
        phone: showPhone ? normalizePhone(phone) : null,
        specialty: showSpecialty ? specialty || null : null,
        source: getSource(source),
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
        consent,
        ...extraData,
      });
    } catch {
      setError("Não foi possível concluir o cadastro agora. Tente novamente em instantes.");
      return;
    } finally {
      setPending(false);
    }
    setSuccess(true);
    onSuccess?.();
  };

  if (success) {
    return (
      <div id={id} className={`paper-panel-strong p-7 md:p-9 ${className}`} aria-live="polite">
        <div className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold">
          <Check size={20} />
        </div>
        <h3 className="display-heading mt-6 text-3xl text-cream">{successTitle}</h3>
        <p className="mt-3 max-w-md font-sans text-sm font-light leading-relaxed text-cream/60">{successMessage}</p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className={`paper-panel p-6 md:p-8 ${className}`}
      aria-label={title ?? "Formulário de cadastro"}
      noValidate
    >
      {(title || description) && (
        <div className="mb-7">
          {title && <h3 className="display-heading text-2xl text-cream md:text-3xl">{title}</h3>}
          {description && (
            <p className="mt-2 font-sans text-[0.82rem] font-light leading-relaxed text-cream/50">{description}</p>
          )}
        </div>
      )}

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label className="input-label" htmlFor={`${formId}-name`}>
            Nome completo *
          </label>
          <input
            id={`${formId}-name`}
            className="input-field"
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="Como você quer ser chamado(a)"
            autoComplete="name"
            maxLength={160}
            required
          />
        </div>
        <div>
          <label className="input-label" htmlFor={`${formId}-email`}>
            E-mail *
          </label>
          <input
            id={`${formId}-email`}
            className="input-field"
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            placeholder="seu@email.com"
            autoComplete="email"
            maxLength={320}
            required
          />
        </div>
        {showPhone && (
          <div>
            <label className="input-label" htmlFor={`${formId}-phone`}>
              WhatsApp {requirePhone ? "*" : ""}
            </label>
            <input
              id={`${formId}-phone`}
              className="input-field"
              type="tel"
              value={phone}
              onChange={event => setPhone(event.target.value)}
              placeholder="+55 (11) 99999-9999"
              autoComplete="tel"
              required={requirePhone}
            />
          </div>
        )}
        {showSpecialty && (
          <div className="sm:col-span-2">
            <label className="input-label" htmlFor={`${formId}-specialty`}>
              Especialidade
            </label>
            <select
              id={`${formId}-specialty`}
              className="input-field"
              value={specialty}
              onChange={event => setSpecialty(event.target.value)}
            >
              <option value="">Selecione (opcional)</option>
              {SPECIALTIES.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mt-5 hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={event => setHoneypot(event.target.value)}
        />
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 flex-shrink-0 appearance-none border border-gold/40 bg-transparent checked:bg-gold"
          checked={consent}
          onChange={event => setConsent(event.target.checked)}
          required
        />
        <span className="font-sans text-[0.74rem] font-light leading-relaxed text-cream/48">
          Concordo em receber o material e comunicações da Comunidade Guardiões. Meus dados serão
          tratados conforme a LGPD e poderei solicitar a exclusão a qualquer momento.
        </span>
      </label>

      {error && (
        <p className="mt-4 border-l border-wine bg-wine/10 px-3 py-2 font-sans text-[0.78rem] text-[#e0a3a3]" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-gold mt-6 w-full" disabled={pending}>
        {pending ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Enviando
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowUpRight size={15} />
          </>
        )}
      </button>

      <div className="mt-4 flex items-center gap-2">
        <Shield size={13} className="text-gold/50" />
        <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-smoke/65">
          Dados protegidos · sem spam · cancele quando quiser
        </p>
      </div>
    </form>
  );
}
