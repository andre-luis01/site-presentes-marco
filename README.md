# Lista de presentes — Formatura do Marco

Site com a lista de livros que o Marco quer ganhar na formatura. Cada convidado reserva um livro com o nome e todos veem "Reservado por X", para ninguém dar o mesmo livro.

- Requisitos: [docs/requisitos-site-formatura.md](docs/requisitos-site-formatura.md)
- Plano de desenvolvimento: [docs/plano-desenvolvimento.md](docs/plano-desenvolvimento.md)

## Stack

- **Front:** Vite + React + TanStack Router/Query + shadcn + Tailwind (em `src/`, padrão das skills `vite-*`)
- **API:** Hono no Cloudflare Pages Functions (em `server/`, padrão da skill `nestjs-module`; `functions/api/[[route]].ts` é a ponte)
- **Banco:** Cloudflare D1 (SQLite), migrações em `migrations/`
- **Compartilhado:** `common/` (schemas e tipos usados pelo front e pela API) e `data/` (a lista de livros)

## Primeira vez

```powershell
npm install
copy .sample.env .env
npm run db:migrate:local    # cria as tabelas no D1 local (.wrangler/)
npx vite build               # o wrangler precisa da pasta dist/ para iniciar
```

## Dia a dia

```powershell
npm run dev
```

Sobe o Vite em http://localhost:5173 e a API (wrangler) em http://localhost:8788. O Vite repassa `/api` para o wrangler, então no navegador fica tudo no mesmo endereço, como em produção.

| Comando | O que faz |
|---|---|
| `npm run typecheck` | Confere os tipos do front, da API e do `vite.config.ts` |
| `npm run lint` / `npm run format` | Biome |
| `npm run build` | Tipos + lint + build do front (é o que o Cloudflare roda) |
| `npm run db:migrate:local` / `npm run db:migrate:remote` | Aplica as migrações no D1 local / de produção |

## Consultas no banco local

```powershell
npx wrangler d1 execute site-presentes-marco --local --command "SELECT * FROM reservations"
```

Para o banco de produção, troque `--local` por `--remote`. Os comandos de administração completos estão na seção 12 do plano.
