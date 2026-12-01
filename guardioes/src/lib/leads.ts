import { z } from "zod";
import { supabase } from "../../../shared/supabase";

export { supabase };

export type LeadExtraData = {
  quizAnswers?: Record<string, unknown>;
  quizScore?: number | null;
  quizLevel?: string | null;
  territoryScores?: Record<string, number>;
  calculatorData?: Record<string, unknown>;
  calculatorResult?: string | null;
};

type LeadInput = LeadExtraData & {
  name: string;
  email: string;
  phone: string | null;
  specialty: string | null;
  source: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  consent: boolean;
};

export async function createLead(lead: LeadInput) {
  const { error } = await supabase.from("guardioes_submissions").insert({
    name: z.string().trim().min(2).max(160).parse(lead.name),
    email: z.string().trim().email().max(320).parse(lead.email).toLowerCase(),
    phone: lead.phone || null,
    specialty: lead.specialty,
    source: lead.source.trim().slice(0, 80) || "site",
    utm_source: lead.utmSource?.trim().slice(0, 120) || null,
    utm_medium: lead.utmMedium?.trim().slice(0, 120) || null,
    utm_campaign: lead.utmCampaign?.trim().slice(0, 120) || null,
    consent: lead.consent,
    quiz_answers: lead.quizAnswers,
    quiz_score: lead.quizScore,
    quiz_level: lead.quizLevel,
    territory_scores: lead.territoryScores,
    calculator_data: lead.calculatorData,
    calculator_result: lead.calculatorResult,
  });
  if (error) throw error;
}

type Lead = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  specialty: string | null;
  source: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  consent: boolean;
  quiz_score: number | null;
  quiz_level: string | null;
  territory_scores: Record<string, number> | null;
  calculator_result: string | null;
  created_at: string;
  updated_at: string;
};

type Filters = { search: string; source: string; level: string };

export type LeadStats = {
  total: number;
  last7Days: number;
  withQuiz: number;
  withCalculator: number;
  bySource: { source: string; count: number }[];
  byLevel: { level: string; count: number }[];
};

export async function loadLeadStats(signal: AbortSignal) {
  const { data, error } = await supabase.rpc("guardioes_lead_stats").abortSignal(signal);
  if (error) throw error;
  return data as LeadStats;
}

export async function listLeads(filters: Filters, offset: number, limit: number, signal?: AbortSignal) {
  let request = supabase
    .from("guardioes_leads")
    .select("id,name,email,phone,specialty,source,utm_source,utm_medium,utm_campaign,consent,quiz_score,quiz_level,territory_scores,calculator_result,created_at,updated_at", { count: "exact" });
  const term = filters.search.trim().slice(0, 160);
  if (term) {
    const literal = term.replace(/[\\%_*]/g, "\\$&");
    const pattern = `"%${literal.replace(/[\\"]/g, "\\$&")}%"`;
    request = request.or(["name", "email", "phone", "specialty"].map(column => `${column}.ilike.${pattern}`).join(","));
  }
  if (filters.source) request = request.eq("source", filters.source);
  if (filters.level) request = request.eq("quiz_level", filters.level);

  request = request.order("created_at", { ascending: false }).order("id", { ascending: false });
  if (signal) request = request.abortSignal(signal);
  const { data, count, error } = await request.range(offset, offset + limit - 1);
  if (error) throw error;
  return { rows: data as Lead[], total: count ?? 0 };
}

function csvCell(value: unknown) {
  if (value == null) return "";
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  const safeText = /^[\s]*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
  return `"${safeText.replaceAll('"', '""')}"`;
}

export async function exportLeads(filters: Filters) {
  const rows: Lead[] = [];
  const batchSize = 500;
  for (let offset = 0; offset < 5000; offset += batchSize) {
    const batch = await listLeads(filters, offset, batchSize);
    rows.push(...batch.rows);
    if (batch.rows.length < batchSize || rows.length >= batch.total) break;
  }
  const headers = "id,nome,email,whatsapp,especialidade,origem,utm_source,utm_medium,utm_campaign,consentimento,quiz_score,quiz_faixa,territorios,calculadora,criado_em,atualizado_em";
  const lines = rows.map(row => [
    row.id, row.name, row.email, row.phone, row.specialty, row.source,
    row.utm_source, row.utm_medium, row.utm_campaign, row.consent ? "sim" : "não",
    row.quiz_score, row.quiz_level, row.territory_scores, row.calculator_result,
    row.created_at, row.updated_at,
  ].map(csvCell).join(","));
  const blob = new Blob(["\uFEFF", [headers, ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `leads-guardioes-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
