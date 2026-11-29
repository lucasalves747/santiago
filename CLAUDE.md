# santiago

> Contexto geral do Arena Group: [../INDEX.md](../INDEX.md), [../MIGRATION-PLAN.md](../MIGRATION-PLAN.md), [../REBRANDING.md](../REBRANDING.md). Regras de segurança: [../CLAUDE.md](../CLAUDE.md).
> Levantamento de 28/11/2026.

## O que é
Site do Dr. Santiago Vecina (diagnóstico/quiz, livros, "médico do corpo e da alma") + app interno `team-vecina` (build separado).

- **Domínio(s):** drsantiagovecina.com, www
- **Repositório:** https://github.com/hewertonscheidegger/santiago.git (privado) · branch `main` · remote `lucas` = https://github.com/lucasalves747/santiago.git (antigo, push duplo: a hospedagem ainda publica dele)

## Stack
Vite 7 + React 19 + Tailwind 4 + wouter (gerado no Manus). Gerenciador: pnpm.

## Comandos
`pnpm install` · `pnpm dev` · `pnpm run build` (gera `dist/public`; o passo esbuild do `server/` não é necessário no Cloudflare)

## Estrutura de pastas
- `.env.example`
- `.gitignore`
- `.gitkeep`
- `.prettierignore`
- `.prettierrc`
- `README.md`
- `client/`
- `components.json`
- `fix_visibility.cjs`
- `ideas.md`
- `package-lock.json`
- `package.json`
- `patches/`
- `receiver.js`
- `shared/`
- `supabase/`
- `synthesize.cjs`
- `team-vecina/`
- `tsconfig.json`
- `tsconfig.node.json`
- `vercel.json`
- `vite.config.ts`
- `vite.team.config.ts`

## Variáveis necessárias (só nomes)
`VITE_APP_ID`, `VITE_OAUTH_PORTAL_URL`, `VITE_FRONTEND_FORGE_API_URL`, `VITE_FRONTEND_FORGE_API_KEY`, `VITE_PUBLIC_SITE_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PDF_ENDPOINT`, `VITE_PDF_ANON_KEY` (ver `.env.example`)

## Deploy atual
Vercel, projeto `santiago` (`vercel.json` com rewrites). Supabase `fclzlg…` (functions + migrations em `supabase/`). Webhooks GHL (conta `PMW6fm…`).

## Plano no Cloudflare
Workers static assets: `[assets] directory = "dist/public"`, `not_found_handling = "single-page-application"`. Remover `vite-plugin-manus-runtime` e `@builder.io/vite-plugin-jsx-loc` do build. O `server/index.ts` (Express) só serve os arquivos e é descartado.

## Cuidados
Build duplo (`vite.config.ts` + `vite.team.config.ts`). Webhooks GHL fixos em `client/src/replace.mjs`, `FooterSection.tsx`, `TestimonialsSection.tsx`, `QuizSection.tsx`, `BooksSection.tsx`. Chave publishable Supabase fixa em `QuizSection.tsx:329` e `team-vecina/src/lib/supabase.ts:9`. Scripts soltos (`receiver.js`, `synthesize.cjs`, `fix_visibility.cjs`). Zona na conta Cloudflare C (sem acesso).
- Nunca commit, push, deploy ou mudança de DNS sem aprovação no chat.
