-- Team Vecina and the legacy lead forms use different schemas.
begin;

create table if not exists public.team_vecina_leads (
  id bigint generated always as identity primary key,
  name varchar(160) not null,
  email varchar(320) not null,
  phone varchar(40),
  locale varchar(8) not null default 'pt',
  source varchar(120) not null,
  interest varchar(32) not null default 'general'
    check (interest in ('athlete', 'weight_loss', 'executive', 'general')),
  quiz_result varchar(180),
  quiz_answers jsonb,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

-- An installation with the original Team Vecina schema may already have leads.
-- The legacy production table uses whatsapp instead of phone and is left intact.
do $$
declare
  last_id bigint;
begin
  if exists (
    select 1 from pg_attribute
    where attrelid = to_regclass('public.leads') and not attisdropped
      and attname = 'quiz_answers'
  ) and not exists (
    select 1 from pg_attribute
    where attrelid = to_regclass('public.leads') and not attisdropped
      and attname = 'whatsapp'
  ) then
    insert into public.team_vecina_leads (
      id, name, email, phone, locale, source, interest, quiz_result, quiz_answers, consent, created_at
    ) overriding system value
    select id, name, email, phone, locale, source, interest, quiz_result, quiz_answers, consent, created_at
    from public.leads
    on conflict (id) do nothing;

    select max(id) into last_id from public.team_vecina_leads;
    if last_id is not null then
      perform setval(pg_get_serial_sequence('public.team_vecina_leads', 'id'), last_id);
    end if;
  end if;
end
$$;

create index if not exists team_vecina_leads_created_idx on public.team_vecina_leads (created_at desc);

create table if not exists public.lead_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.team_vecina_leads enable row level security;
alter table public.lead_admins enable row level security;

revoke all on public.team_vecina_leads from public, anon, authenticated;
grant insert (name, email, phone, locale, source, interest, quiz_result, quiz_answers, consent)
  on public.team_vecina_leads to anon, authenticated;
grant select on public.team_vecina_leads to authenticated;
grant select on public.lead_admins to authenticated;

drop policy if exists lead_admins_select_self on public.lead_admins;
create policy lead_admins_select_self on public.lead_admins
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists team_vecina_leads_insert_with_consent on public.team_vecina_leads;
create policy team_vecina_leads_insert_with_consent on public.team_vecina_leads
  for insert to anon, authenticated with check (consent is true);

drop policy if exists team_vecina_leads_select_admin on public.team_vecina_leads;
create policy team_vecina_leads_select_admin on public.team_vecina_leads
  for select to authenticated
  using (exists (select 1 from public.lead_admins where user_id = (select auth.uid())));

notify pgrst, 'reload schema';
commit;
