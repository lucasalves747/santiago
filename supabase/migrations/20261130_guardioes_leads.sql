-- A lista de administradores é compartilhada com o Team Vecina. Crie-a
-- também quando esta migração for executada sozinha no SQL Editor.
create table if not exists public.lead_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.lead_admins enable row level security;
revoke all on public.lead_admins from public, anon, authenticated;
grant select on public.lead_admins to authenticated;

drop policy if exists lead_admins_select_self on public.lead_admins;
create policy lead_admins_select_self on public.lead_admins
  for select to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.guardioes_submissions (
  id bigint generated always as identity primary key,
  name varchar(160) not null check (char_length(btrim(name)) >= 2),
  email varchar(320) not null check (
    email = lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  phone varchar(32),
  specialty varchar(120),
  source varchar(80) not null check (btrim(source) <> ''),
  utm_source varchar(120),
  utm_medium varchar(120),
  utm_campaign varchar(120),
  consent boolean not null default false,
  quiz_answers jsonb check (jsonb_typeof(quiz_answers) = 'object' and pg_column_size(quiz_answers) <= 16384),
  quiz_score integer check (quiz_score between 0 and 100),
  quiz_level varchar(40),
  territory_scores jsonb check (jsonb_typeof(territory_scores) = 'object' and pg_column_size(territory_scores) <= 16384),
  calculator_data jsonb check (jsonb_typeof(calculator_data) = 'object' and pg_column_size(calculator_data) <= 16384),
  calculator_result varchar(64),
  created_at timestamptz not null default now()
);

create index if not exists guardioes_submissions_email_idx
  on public.guardioes_submissions (email, id desc);

alter table public.guardioes_submissions enable row level security;
revoke all on public.guardioes_submissions from public, anon, authenticated;
grant insert (
  name, email, phone, specialty, source, utm_source, utm_medium, utm_campaign,
  consent, quiz_answers, quiz_score, quiz_level, territory_scores, calculator_data, calculator_result
) on public.guardioes_submissions to anon, authenticated;
grant select on public.guardioes_submissions to authenticated;

drop policy if exists guardioes_submit_with_consent on public.guardioes_submissions;
create policy guardioes_submit_with_consent on public.guardioes_submissions
  for insert to anon, authenticated
  with check (
    consent
    and (quiz_answers is not null or (quiz_score is null and quiz_level is null and territory_scores is null))
    and (calculator_data is not null or calculator_result is null)
  );

drop policy if exists guardioes_read_as_admin on public.guardioes_submissions;
create policy guardioes_read_as_admin on public.guardioes_submissions
  for select to authenticated
  using (exists (select 1 from public.lead_admins where user_id = (select auth.uid())));

-- Cada envio é preservado. O painel mostra um contato por e-mail, com os
-- resultados mais recentes de cada ferramenta, mesmo após outro cadastro.
create or replace view public.guardioes_leads with (security_invoker = true) as
with first_submission as (
  select distinct on (email) email, id, created_at
  from public.guardioes_submissions order by email, id
), latest_submission as (
  select distinct on (email)
    email, name, phone, specialty, source, utm_source, utm_medium, utm_campaign, consent, created_at
  from public.guardioes_submissions order by email, id desc
), latest_quiz as (
  select distinct on (email) email, quiz_answers, quiz_score, quiz_level, territory_scores
  from public.guardioes_submissions where quiz_answers is not null order by email, id desc
), latest_calculator as (
  select distinct on (email) email, calculator_data, calculator_result
  from public.guardioes_submissions where calculator_data is not null order by email, id desc
)
select first_entry.id, latest.name, latest.email, latest.phone, latest.specialty, latest.source,
  latest.utm_source, latest.utm_medium, latest.utm_campaign, latest.consent,
  quiz.quiz_answers, quiz.quiz_score, quiz.quiz_level, quiz.territory_scores,
  calculator.calculator_data, calculator.calculator_result,
  first_entry.created_at, latest.created_at as updated_at
from latest_submission latest
join first_submission first_entry using (email)
left join latest_quiz quiz using (email)
left join latest_calculator calculator using (email);

revoke all on public.guardioes_leads from public, anon, authenticated;
grant select on public.guardioes_leads to authenticated;

create or replace function public.guardioes_lead_stats()
returns jsonb
language sql stable security invoker
set search_path = ''
as $$
  with leads as materialized (select * from public.guardioes_leads),
  sources as (select source, count(*) as count from leads group by source),
  levels as (
    select quiz_level as level, count(*) as count from leads
    where quiz_level is not null group by quiz_level
  )
  select jsonb_build_object(
    'total', count(*),
    'last7Days', count(*) filter (where created_at >= now() - interval '7 days'),
    'withQuiz', count(quiz_score),
    'withCalculator', count(calculator_result),
    'bySource', coalesce((select jsonb_agg(s order by s.count desc, s.source) from sources s), '[]'::jsonb),
    'byLevel', coalesce((select jsonb_agg(l order by l.count desc, l.level) from levels l), '[]'::jsonb)
  ) from leads;
$$;

revoke all on function public.guardioes_lead_stats() from public, anon, authenticated;
grant execute on function public.guardioes_lead_stats() to authenticated;
