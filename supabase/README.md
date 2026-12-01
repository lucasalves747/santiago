# Função `generate-pdf` — Relatório do Diagnóstico

Gera o PDF de 8 páginas enviado ao lead depois do quiz dos 5 Pilares.

| Página | Conteúdo |
| --- | --- |
| 1 | Capa: nome, data, score geral, perfil |
| 2 | Resumo executivo: radar, barras por pilar, "onde focar primeiro", "maior alavanca" |
| 3–7 | Uma página por pilar: as 5 respostas com nota, interpretação, 3 ações de 90 dias, custo de não agir × ganho em 90 dias |
| 8 | Plano de ação por prioridade, 4 passos e CTA da sessão estratégica |

## Onde está publicada

Projeto **Site santiago** (`fclzlgizmcrrxuinsttw`):

- Função: `https://fclzlgizmcrrxuinsttw.supabase.co/functions/v1/generate-pdf`
- Bucket público: `diagnosticos`

A URL e a chave publishable estão como padrão em `QuizSection.tsx` e podem ser
sobrescritas por `VITE_PDF_ENDPOINT` / `VITE_PDF_ANON_KEY` sem mexer no código.

Ao republicar pelo painel, confira que o **slug** da função é `generate-pdf` —
o dashboard gera um slug aleatório quando o campo não é preenchido antes do
deploy, e a URL usa o slug, não o nome exibido.

`SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` já existem por padrão no ambiente
das Edge Functions; não precisam ser configuradas.

## Testar local

```sh
deno run -A functions/generate-pdf/index.ts   # precisa das env vars do Supabase
```

Para testar só a geração do PDF, sem storage, substitua o `upload` por
`Deno.writeFile` e chame a função com o mesmo payload que o site envia
(veja `submitForm` em `client/src/components/QuizSection.tsx`).

## Cadastros dos Guardiões

`/guardioes` usa o mesmo projeto Supabase do Team Vecina. Confira se a
referência na URL do painel do Supabase corresponde a `fclzlgizmcrrxuinsttw`, o
projeto padrão do site. No SQL Editor desse projeto, aplique
[`20261130_guardioes_leads.sql`](migrations/20261130_guardioes_leads.sql).
A migração cria a tabela compartilhada `lead_admins` se ela ainda não existir
e pode ser executada novamente após uma falha parcial.

Os formulários registram cada envio com consentimento. O painel em
`/guardioes/admin` mostra um lead por e-mail e conserva o diagnóstico e o cálculo
mais recentes. O acesso usa Supabase Auth com e-mail e senha e a mesma lista
`lead_admins` do painel principal.
Se a tabela acabou de ser criada, associe a conta da equipe já cadastrada
no Supabase Auth pelo SQL Editor:

```sql
insert into public.lead_admins (user_id)
select id from auth.users where email = 'EMAIL_DO_ADMIN@exemplo.com'
on conflict (user_id) do nothing;
```

O pacote de origem contém o esquema MySQL. A importação de contatos antigos
depende de uma exportação dos registros da tabela `leads`.
