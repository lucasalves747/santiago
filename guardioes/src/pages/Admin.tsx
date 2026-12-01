import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { Link } from "wouter";
import { ArrowDownToLine, Filter, Loader2, LogOut, Search, ShieldAlert } from "lucide-react";
import Seo from "@/components/site/Seo";
import Shield from "@/components/site/Shield";
import { exportLeads, listLeads, loadLeadStats, supabase, type LeadStats } from "@/lib/leads";

const PAGE_SIZE = 50;

function formatDate(value: string | Date | null | undefined) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" }).format(date);
}

export default function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [access, setAccess] = useState<{ userId: string; allowed: boolean } | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [accessError, setAccessError] = useState(false);
  const [stats, setStats] = useState<LeadStats | null>(null);
  const [list, setList] = useState<Awaited<ReturnType<typeof listLeads>> | null>(null);
  const [dataError, setDataError] = useState("");
  const [listError, setListError] = useState(false);
  const [exportError, setExportError] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [search, setSearch] = useState("");
  const [source, setSource] = useState("");
  const [level, setLevel] = useState("");
  const [page, setPage] = useState(0);

  const userId = session?.user.id;
  const isAdmin = !!userId && access?.userId === userId && access.allowed;
  const loading = session === undefined || (!!userId && access?.userId !== userId && !accessError);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setAccess(null);
    setAccessError(false);
    setStats(null);
    setList(null);
    setDataError("");
    setPage(0);
    if (!userId) return;

    const controller = new AbortController();
    void supabase.from("lead_admins").select("user_id").eq("user_id", userId)
      .abortSignal(controller.signal).maybeSingle().then(({ data, error }) => {
        if (controller.signal.aborted) return;
        if (error) setAccessError(true);
        else setAccess({ userId, allowed: !!data });
      });
    return () => controller.abort();
  }, [userId]);

  useEffect(() => {
    if (!isAdmin) return;
    const controller = new AbortController();
    void loadLeadStats(controller.signal).then(result => {
      if (!controller.signal.aborted) setStats(result);
    }).catch(() => {
      if (!controller.signal.aborted) setDataError("Não foi possível carregar os totais.");
    });
    return () => controller.abort();
  }, [isAdmin, userId]);

  useEffect(() => {
    if (!isAdmin) return;
    setList(null);
    setListError(false);
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void listLeads({ search, source, level }, page * PAGE_SIZE, PAGE_SIZE, controller.signal)
        .then(result => { if (!controller.signal.aborted) setList(result); })
        .catch(() => {
          if (!controller.signal.aborted) setListError(true);
        });
    }, 200);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [isAdmin, userId, search, source, level, page]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSigningIn(true);
    setLoginError(false);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    setSigningIn(false);
    if (error) setLoginError(true);
    else setLoginPassword("");
  };

  const handleLogout = () => supabase.auth.signOut();

  const handleExport = async () => {
    setExporting(true);
    setExportError(false);
    try {
      await exportLeads({ search, source, level });
    } catch {
      setExportError(true);
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <Seo title="Painel da equipe — Comunidade Guardiões" description="Acesso restrito à equipe." path="/admin" noindex />

      <section className="min-h-screen pt-28 pb-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 border-b border-gold/20 pb-7 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                <span className="eyebrow">Acesso restrito</span>
              </div>
              <h1 className="display-heading mt-4 text-4xl text-cream md:text-5xl">Painel da equipe</h1>
              <p className="mt-3 font-sans text-sm font-light text-cream/45">
                Leads, diagnósticos e cálculos em um só lugar.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/" className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.56rem]">
                Ver site
              </Link>
              {isAdmin && (
                <button type="button" onClick={handleLogout} className="btn btn-ghost !min-h-[42px] !px-4 !py-2 !text-[0.56rem]">
                  <LogOut size={13} /> Sair
                </button>
              )}
            </div>
          </div>

          {loading && (
            <div className="flex min-h-[40vh] items-center justify-center">
              <Loader2 size={24} className="animate-spin text-gold" />
            </div>
          )}

          {!loading && !session && (
            <div className="mx-auto mt-16 max-w-md paper-panel p-8 text-center">
              <div className="mx-auto flex justify-center text-gold">
                <Shield size={52} strokeWidth={0.8} />
              </div>
              <h2 className="display-heading mt-6 text-3xl text-cream">Entre para continuar.</h2>
              <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/50">
                Use a conta autorizada no painel de leads do site do Dr. Santiago.
              </p>
              <form onSubmit={handleLogin} className="mt-6 grid gap-4 text-left">
                <label>
                  <span className="input-label">E-mail</span>
                  <input className="input-field" type="email" autoComplete="email" value={loginEmail} onChange={event => setLoginEmail(event.target.value)} required />
                </label>
                <label>
                  <span className="input-label">Senha</span>
                  <input className="input-field" type="password" autoComplete="current-password" value={loginPassword} onChange={event => setLoginPassword(event.target.value)} required />
                </label>
                {loginError && <p role="alert" className="text-sm text-[#e0a3a3]">Não foi possível entrar. Confira seus dados e tente de novo.</p>}
                <button type="submit" disabled={signingIn} className="btn btn-gold w-full">
                  {signingIn ? "Entrando…" : "Entrar"}
                </button>
              </form>
            </div>
          )}

          {!loading && session && !isAdmin && (
            <div className="mx-auto mt-16 max-w-md paper-panel p-8 text-center">
              <div className="mx-auto flex justify-center text-gold">
                <ShieldAlert size={52} strokeWidth={0.8} />
              </div>
              <h2 className="display-heading mt-6 text-3xl text-cream">
                {accessError ? "Não foi possível verificar o acesso." : "Acesso não autorizado."}
              </h2>
              <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/50">
                {accessError ? "Recarregue a página e tente novamente." : "Entre com uma conta autorizada a acessar os leads."}
              </p>
              <button type="button" onClick={handleLogout} className="btn btn-ghost mt-6 w-full">
                Sair e trocar de conta
              </button>
            </div>
          )}

          {isAdmin && (
            <>
              <div className="mt-8 grid gap-px bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Total de leads", value: stats?.total ?? "—" },
                  { label: "Últimos 7 dias", value: stats?.last7Days ?? "—" },
                  { label: "Com diagnóstico", value: stats?.withQuiz ?? "—" },
                  { label: "Com cálculo da hora", value: stats?.withCalculator ?? "—" },
                ].map(card => (
                  <div key={card.label} className="bg-ink-2 p-6">
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-cream/40">{card.label}</p>
                    <p className="mt-3 font-display text-4xl text-gold">{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 border border-gold/20 bg-ink-2 p-4 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" />
                  <input
                    className="input-field !min-h-[44px] !pl-9"
                    placeholder="Buscar nome, e-mail, telefone ou especialidade"
                    aria-label="Buscar leads"
                    value={search}
                    onChange={event => { setSearch(event.target.value); setPage(0); }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter size={14} className="text-gold/50" />
                  <select className="input-field !min-h-[44px] !w-auto !py-2 text-xs" aria-label="Filtrar por origem" value={source} onChange={event => { setSource(event.target.value); setPage(0); }}>
                    <option value="">Todas as origens</option>
                    {(stats?.bySource ?? []).map(item => (
                      <option key={item.source} value={item.source}>
                        {item.source} ({item.count})
                      </option>
                    ))}
                  </select>
                  <select className="input-field !min-h-[44px] !w-auto !py-2 text-xs" aria-label="Filtrar por faixa" value={level} onChange={event => { setLevel(event.target.value); setPage(0); }}>
                    <option value="">Todas as faixas</option>
                    {(stats?.byLevel ?? []).map(item => (
                      <option key={item.level} value={item.level}>
                        {item.level} ({item.count})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleExport}
                  disabled={exporting || !list?.total}
                  className="btn btn-gold !min-h-[44px] !px-4 !py-2 !text-[0.56rem] disabled:opacity-50"
                >
                  {exporting ? <Loader2 size={13} className="animate-spin" /> : <ArrowDownToLine size={13} />}
                  Exportar CSV
                </button>
              </div>
              {dataError && <p role="alert" className="mt-3 text-sm text-[#e0a3a3]">{dataError}</p>}
              {listError && <p role="alert" className="mt-3 text-sm text-[#e0a3a3]">Não foi possível carregar os leads. Recarregue a página para tentar novamente.</p>}
              {exportError && <p role="alert" className="mt-3 text-sm text-[#e0a3a3]">Não foi possível exportar os leads.</p>}

              <div className="mt-5 overflow-x-auto border border-gold/20">
                <table className="w-full min-w-[980px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-gold/20 bg-ink-2">
                      {["Lead", "Contato", "Origem", "Diagnóstico", "Hora real", "Consentimento", "Entrada"].map(header => (
                        <th key={header} className="px-4 py-3 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-cream/40">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(list?.rows ?? []).map(lead => (
                      <tr key={lead.id} className="border-b border-gold/10 align-top transition-colors hover:bg-gold/[0.03]">
                        <td className="px-4 py-4">
                          <p className="font-sans text-sm font-light text-cream/80">{lead.name}</p>
                          <p className="mt-1 font-mono text-[0.52rem] text-cream/30">#{lead.id}</p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-sans text-xs font-light text-cream/60">{lead.email}</p>
                          <p className="mt-1 font-sans text-xs font-light text-cream/40">{lead.phone || "—"}</p>
                          <p className="mt-1 font-sans text-[0.68rem] font-light text-cream/30">{lead.specialty || "—"}</p>
                        </td>
                        <td className="px-4 py-4">
                          <span className="border border-gold/25 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-gold/70">
                            {lead.source}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          {lead.quiz_score !== null ? (
                            <>
                              <p className="font-sans text-xs font-light text-cream/70">{lead.quiz_score}/100</p>
                              <p className="mt-1 font-sans text-[0.68rem] font-light text-cream/40">{lead.quiz_level}</p>
                            </>
                          ) : (
                            <span className="font-sans text-xs font-light text-cream/25">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-sans text-xs font-light text-cream/60">
                            {lead.calculator_result ? `R$ ${Number(lead.calculator_result).toFixed(2)}` : "—"}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`font-mono text-[0.5rem] uppercase tracking-[0.12em] ${lead.consent ? "text-gold/70" : "text-cream/25"}`}>
                            {lead.consent ? "Sim" : "Não"}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="font-mono text-[0.56rem] text-cream/35">{formatDate(lead.created_at)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {list && list.rows.length === 0 && (
                  <div className="py-16 text-center">
                    <p className="font-display text-2xl text-cream/50">Nenhum lead encontrado.</p>
                    <p className="mt-2 font-sans text-xs font-light text-cream/30">Ajuste os filtros ou aguarde as primeiras capturas.</p>
                  </div>
                )}
                {!list && !listError && (
                  <div className="flex justify-center py-16">
                    <Loader2 size={22} className="animate-spin text-gold" />
                  </div>
                )}
              </div>

              {list && list.total > 0 && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-cream/60">
                    {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + list.rows.length} de {list.total} leads
                  </p>
                  <div className="flex gap-2">
                    <button type="button" className="btn btn-ghost disabled:opacity-40" disabled={page === 0} onClick={() => setPage(page - 1)}>Anterior</button>
                    <button type="button" className="btn btn-ghost disabled:opacity-40" disabled={(page + 1) * PAGE_SIZE >= list.total} onClick={() => setPage(page + 1)}>Próxima</button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
