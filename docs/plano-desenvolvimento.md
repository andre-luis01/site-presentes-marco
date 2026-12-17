# Plano de Desenvolvimento — Lista de Livros da Formatura do Marco

| Item | Valor |
|---|---|
| Versão | 1.4 (front em **React** seguindo as skills `vite-*` como estão) |
| Data | 02/11/2026 |
| Base | [requisitos-site-formatura.md](requisitos-site-formatura.md), versão 0.4 |
| Padrão de código | [github.com/Toddynn/my-skills](https://github.com/Toddynn/my-skills) (skills `vite-*` e `nestjs-module`). Uso detalhado na seção 3 |
| Desenvolvedor | André (sozinho, em todas as frentes) |
| Prazo de referência | Site pronto para divulgar até **fim de janeiro/2027** (sugestão padrão da P-19, a confirmar) |

---

## 1. Resumo

| Decisão | Escolha |
|---|---|
| Linguagem | **TypeScript** em tudo: front, API, scripts e testes |
| Frontend | **Vite + React + TanStack Router (file-based) + TanStack Query + React Hook Form + shadcn/ui + Tailwind**, exatamente como nas skills `vite-*` |
| API | **Hono** em **Cloudflare Pages Functions**, organizado como módulo/use-cases (inspirado na skill `nestjs-module`) |
| Validação | **Zod v4** (`zod/v4`), compartilhado entre front e API, com `standardSchemaResolver` no RHF e `@hono/standard-validator` na API |
| HTTP no front | **axios** + `API_ROUTES` + `buildApiRoute` (skill `vite-api`) |
| Banco de dados | **Cloudflare D1** (SQLite gerenciado), no plano gratuito |
| Anti-robô | **Cloudflare Turnstile** em modo invisível, gratuito |
| Hospedagem | **Cloudflare Pages**, no plano gratuito, com deploy automático a cada push no GitHub |
| Lista de livros | Arquivo **`data/books.json`**, importado pelo front e pela API e validado com Zod |
| Qualidade | **Biome** (lint + format, `noDefaultExport`), **pnpm**, **Vitest** |
| Nomes no código | Identificadores em **inglês**: `Book`, `Reservation`, `book_id`. Textos para o usuário em **português** |
| Admin | Console do D1 no painel da Cloudflare ou `wrangler` na linha de comando, sem tela própria no MVP |
| Endereço | Candidato: **`formatura-marco.pages.dev`** (gratuito). **Só será criado depois de confirmação explícita do André.** Domínio próprio é opcional (P-13) |
| Esforço estimado | **~40–48 h** no total, ~6–7 semanas a 6–8 h por semana |

O site é uma SPA React com uma rota só. A lista de livros já vai embutida no build e as reservas vêm de uma API Hono com três rotas: listar, reservar e cancelar. Front e API ficam no **mesmo repositório**, dividem os **mesmos schemas e tipos** (pasta `common/`) e são publicados juntos.

---

## 2. Escolha de tecnologia

### 2.1 Por que esta combinação

| Critério (requisito) | Como a escolha atende |
|---|---|
| Familiaridade do André | O front segue **as skills dele sem adaptação**: os `examples/` podem ser copiados. O **Hono** tem rotas, middlewares e validação parecidos com Express e Nest, e se aprende em ~1 h. |
| Custo zero (RNF-10) | Pages, Functions, D1 e Turnstile têm plano gratuito, muito acima do uso esperado de ~200 visitantes. Os limites atuais, a conferir na criação da conta, são: ~100 mil requisições/dia nas Functions, 5 GB e milhões de leituras/dia no D1. |
| **Não hiberna** (risco da seção 10.5 dos requisitos) | O D1 não pausa por inatividade e as Functions não têm "partida a frio" perceptível. |
| Reserva atômica (RF-19, RNF-03) | Uma chave primária em `book_id` faz o próprio banco recusar a segunda reserva. |
| Dados atualizados (RF-14) | O TanStack Query recarrega as reservas quando a pessoa volta para a aba (`refetchOnWindowFocus`) e depois de reservar ou cancelar (`invalidateQueries`). |
| Segurança do nome (RNF-08) | O React **escapa todo texto** por padrão. Basta nunca usar `dangerouslySetInnerHTML` (regra do Biome). |
| Tipos de ponta a ponta (RNF-11) | Os schemas Zod de `common/` validam o JSON da lista, o corpo da API e o formulário. |
| Um fornecedor só | Uma conta, um painel, um deploy, sem CORS (front e API no mesmo domínio). |
| Portabilidade | O Hono também roda em Node e o front é estático. Dá para trocar de hospedagem com poucas mudanças. |

**Custo do React:** React, Router, Query, RHF e Zod somam algo como **100–150 KB comprimidos**. Numa conexão 4G, isso leva bem menos de 1 segundo e não ameaça a meta de carregar em menos de 3 segundos (RNF-06). Conferir com `vite build` e, se preciso, com o Lighthouse na fase 7.

### 2.2 Alternativas consideradas

| Alternativa | Por que não é a principal |
|---|---|
| **TS puro, sem framework** (versão 1.3 deste plano) | Funcionaria, mas exigiria **adaptar** cada skill (formulário, modal pela URL, confirmação, componentes shadcn), criando um padrão novo. Com React, o André segue o padrão que já domina. |
| **NestJS** na API | Foi feito para um servidor Node sempre ligado e não tem suporte oficial no ambiente das Functions. Usá-lo obrigaria a hospedar a API num servidor Node gratuito, e esses hibernam (o convidado esperaria dezenas de segundos), ou num serviço que pede cartão. A **organização** da skill `nestjs-module` é mantida no Hono (seção 3.2). |
| Cloudflare **Workers** com o plugin do Vite, em vez de Pages | Tem uma experiência de desenvolvimento ainda melhor: um só `vite dev` roda front e API. Mas o endereço gratuito fica `formatura-marco.<sua-conta>.workers.dev`, mais longo que o `.pages.dev`. Vale a pena se for usar domínio próprio (P-13). |
| Vercel + Supabase | O **Supabase gratuito pausa o projeto após ~1 semana sem uso**. |
| Docker + nginx (skill `devops-vite`) | Desnecessário: o Cloudflare Pages já serve o `dist/`. |

### 2.3 Dependências

```bash
# front (produção)
pnpm add react react-dom @tanstack/react-router @tanstack/react-query \
         react-hook-form @hookform/resolvers zod zustand axios sonner lucide-react \
         class-variance-authority clsx tailwind-merge @marsidev/react-turnstile

# API (produção)
pnpm add hono @hono/standard-validator

# desenvolvimento
pnpm add -D vite @vitejs/plugin-react @tanstack/router-plugin typescript \
            @types/react @types/react-dom tailwindcss @tailwindcss/vite @biomejs/biome \
            wrangler vitest @cloudflare/vitest-pool-workers @cloudflare/workers-types \
            concurrently tsx sharp

# componentes shadcn (as dependências Radix entram junto)
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button card dialog field input-group skeleton alert sonner spinner badge
```

- No `components.json` do shadcn, usar `"rsc": false`, para os componentes não virem com `'use client'` (proibido pela skill `vite-routes`).
- `@marsidev/react-turnstile` é um componente React para o Turnstile. A alternativa é carregar o script do Turnstile manualmente num componente próprio.

Fora do pnpm: **Node.js** (já instalado, v24; o pnpm vem via `corepack enable`), **Git + GitHub** e uma conta na **Cloudflare**.

---

## 3. Padrões de código (skills do André)

### 3.1 Frontend: skills `vite-*`

| Skill | Uso no projeto |
|---|---|
| `vite-routes` | **Aplicada.** A árvore `src/` é a da skill. Há uma rota só, `routes/_home/index.tsx` (path `/`), com o seu `-shared/`. Não existem os grupos `_private`/`_public`, porque não há login. Valem kebab-case, named exports (Biome `noDefaultExport`), proibição de `'use client'` e card fora de `-shared`. |
| `vite-new-module` | **Usada como checklist** da rota `_home`: `validateSearch`, schemas, interfaces, functions e header em `-shared/`, card em `components/ui/cards/`. |
| `vite-composition` | **Aplicada.** `BookCard` orquestra. Os barrels são `BookCardUI` (`Cover`, `Info`, `PurchaseLinks`, `Status`) e `BookActions` (`OpenReserveBookModal`, `CancelReservation`). Um subcomponente por arquivo, sem API inline no card. |
| `vite-forms` | **Aplicada.** `ReserveBookFormulary` usa `useForm` + `Controller` + `Field`/`FieldError` + `InputGroup` no mesmo arquivo, com `standardSchemaResolver(ReserveBookSchema)`. Mantidos: `actions` dentro do `<form>`, `on_success_callback` e `useMutation` no formulary. |
| `vite-modals` | **Aplicada.** `useModalControlQuery(\`reserve-book:${book.id}\`, { key: 'modal' })`, com o schema da rota estendendo `modalControlSearchParams`. |
| `vite-confirm` | **Aplicada.** `ConfirmProvider` no root e `useConfirm` no cancelamento de reserva. Nunca `window.confirm`. |
| `vite-api` | **Aplicada** (sem Keycloak). Instância axios `api` em `lib/providers/api`, `API_ROUTES` e `buildApiRoute` copiado inteiro. Erros passam por `handleErrorTreatment`. A `baseURL` é `/api` (mesma origem), sem `withCredentials` nem interceptor de 401, porque não há sessão. |
| `vite-actions` | **Aplicada.** `useReservationsActions()` em `routes/_home/-shared/functions/`, com `reserveBook` e `cancelReservation`. Args `BaseActionArgs`/`BaseCallbackArgs`, invalidação via `public_get_all_reservations_query_key({})`. |
| `vite-query` | **Aplicada.** `shared/functions/tanstack-query/reservations/get-all/`, com `index.ts` (`publicGetAllReservations` + tipo), `query-key.ts` e `use-index.ts`. Não há paginação: a lista inteira vem de uma vez. |
| `vite-suspense-query` | **Aplicada.** `useSuspensePublicGetAllReservations` dentro de `ErrorBoundary` → `Suspense` com `BooksListSkeleton`. O header fica fora do Suspense. Retry usa `resetQueries`. **Ajuste:** `staleTime` de ~10 s nessa query (o padrão do `getQueryClient` é 5 min), para que o refetch ao voltar para a aba realmente aconteça. |
| `vite-search-params` | **Aplicada.** `HomeSearchParamsSchema` com `books_filter` (RF-10, desejável) `.extend(modalControlSearchParams.shape)`. |
| `vite-zustand` | **Aplicada** para os códigos de cancelamento: `useCancellationCodesStore` (zustand + `persist` no `localStorage`), na categoria "UI persistida" da skill. |
| `vite-env` | **Aplicada.** `VITE_APP_NAME`, `VITE_APP_URL` e `VITE_TURNSTILE_SITE_KEY` validadas com Zod no boot, mais o `.sample.env`. |
| `vite-types` | **Aplicada.** `InferZod`, `BaseActionArgs`, `BaseCallbackArgs`. As interfaces de paginação não são usadas. |
| `vite-multi-step-forms`, `vite-login-keycloak`, `tanstack-table` | **Não se aplicam** (formulário de um campo, sem login, sem tabela). |
| `devops-vite` | **Não se aplica** (sem Docker/nginx). Mantidos: **pnpm** e **`.sample.env`**. |

**Convenções gerais:**
- identificadores em inglês e textos de tela em português;
- argumentos de actions e query keys em `snake_case` (`form_data`, `book_id`, `on_success`, `public_get_all_reservations_query_key`);
- campos de entidade em `camelCase` (`bookId`), como nos exemplos das skills.

### 3.2 Backend: skill `nestjs-module` aplicada ao Hono

Sem o Nest, não há injeção de dependência nem decorators. A **organização** em módulo, use-cases, repository e erros é mantida:

| Conceito Nest (skill) | No Hono |
|---|---|
| `<module>.module.ts` registra providers e controllers | `reservations.module.ts` monta um sub-app Hono e instancia o repository (com `c.env.DB`) e os use-cases |
| Repository com interface e chave | `ReservationsRepositoryInterface` + `ReservationsRepository` (D1). Retorna entidades puras, sem regra de negócio |
| `use-cases/<nome>/<nome>.use-case.ts` | Igual: `create-reservation.use-case.ts` |
| `<nome>-public.controller.ts` | `<nome>-public.route.ts` (rota Hono que **só** chama o use-case) |
| DTOs `input/`/`output/` (class-validator) | Schemas Zod em `common/schemas/` (input) e interfaces em `common/interfaces/` (output) |
| Erros `NotFound<Entity>Exception` / `<Entity>AlreadyExistsException` em `*.error.ts` | Iguais, estendendo `HTTPException` do Hono. Um `app.onError` converte em JSON |
| `docs.ts` (Swagger) | Não se aplica. A tabela da seção 7 documenta a API |

---

## 4. Arquitetura

```
 Celular do convidado (WhatsApp / Chrome / Safari)
        │
        │ 1. GET /                          → index.html + bundle React (já com a lista de livros)
        │ 2. GET /api/reservations          → quem reservou o quê            (TanStack Query)
        │ 3. POST /api/reservations         → reservar (+ token Turnstile)   (useMutation)
        │ 4. DELETE /api/reservations/:id   → cancelar (+ código do celular) (useMutation)
        ▼
 ┌──────────────────────────── Cloudflare Pages ────────────────────────────┐
 │  dist/  (saída do vite build)        functions/api/[[route]].ts          │
 │                                         └── server/app.ts (Hono)         │
 │                                              └── modules/reservations    │
 │                                                   ├──► Turnstile         │
 │                                                   └──► D1                │
 └──────────────────────────────────────────────────────────────────────────┘
        ▲
        │ git push → Cloudflare roda "pnpm build" (tipos + lint + teste da lista + vite build) → publica
 André (GitHub)              André (wrangler / painel) → consulta e remove reservas
```

**Dados dos livros versus dados das reservas.**
- Os **livros** são conteúdo. Ficam em `data/books.json`, versionados no Git e mantidos pelo André (RF-23, P-04). O Vite embute o arquivo no bundle e a API importa o mesmo arquivo para validar o `bookId`.
- As **reservas** são dados dos convidados. Ficam no D1.

As duas coisas se ligam pelo `id` do livro. **Esse `id` não pode mudar depois da divulgação.**

**Rotas da SPA:** o site tem uma rota só (`/`). Mesmo assim, um `public/_redirects` com `/* /index.html 200` garante que qualquer URL com `?modal=...` abra o app.

---

## 5. Estrutura do repositório

```
lista-livros-marco/
├── index.html                          # entrada do Vite (meta OG com %VITE_APP_URL%, noindex)
├── src/                                # FRONT — árvore da skill vite-routes
│   ├── main.tsx                        # createRoot + <App />
│   ├── app.tsx                         # providers: QueryClientProvider, ConfirmProvider, RouterProvider, Toaster
│   ├── index.css                       # Tailwind + tema shadcn
│   ├── routeTree.gen.ts                # gerado pelo @tanstack/router-plugin
│   ├── routes/
│   │   ├── __root.tsx                  # <HeadContent /> + <Outlet />
│   │   └── _home/
│   │       ├── route.tsx               # layout pathless (container da página)
│   │       ├── index.tsx               # Route '/_home/': validateSearch, head, ErrorBoundary + Suspense
│   │       └── -shared/
│   │           ├── components/
│   │           │   ├── headers/gift-list-header.tsx       # apresentação (fora do Suspense)
│   │           │   ├── books-list.tsx                     # consome useSuspense…, contador + cards
│   │           │   └── books-list-skeleton.tsx
│   │           ├── functions/
│   │           │   ├── use-reservations-actions.ts        # reserveBook, cancelReservation
│   │           │   └── sort-books.ts                      # categoria → coleção/volume → título
│   │           ├── interfaces/
│   │           │   └── reserve-book-form.ts               # InferZod<typeof ReserveBookSchema>
│   │           └── schemas/
│   │               ├── home-search-params.ts              # books_filter + modalControlSearchParams
│   │               └── reserve-book-schema.ts             # CreateReservationSchema.pick({ name })
│   ├── components/
│   │   ├── query-default-error-view.tsx
│   │   └── ui/
│   │       ├── button.tsx card.tsx dialog.tsx field.tsx input-group.tsx
│   │       │   skeleton.tsx alert.tsx sonner.tsx spinner.tsx badge.tsx   # shadcn
│   │       ├── error-boundary.tsx
│   │       ├── cards/
│   │       │   └── book-card/index.tsx
│   │       ├── composition-pattern/
│   │       │   ├── actions/books/
│   │       │   │   ├── index.ts                           # BookActions
│   │       │   │   ├── open-reserve-book-modal-action.tsx
│   │       │   │   └── cancel-reservation-action.tsx
│   │       │   └── cards/books/
│   │       │       ├── index.ts                           # BookCardUI
│   │       │       └── cover.tsx info.tsx purchase-links.tsx status.tsx
│   │       ├── formularies/reservations/
│   │       │   └── reserve-book-formulary/index.tsx
│   │       └── modals/
│   │           ├── confirm-modal/{index.tsx, interfaces.ts}  # copiado da skill vite-confirm
│   │           └── reservations/reserve-book-modal/index.tsx
│   ├── contexts/
│   │   └── confirm-context.ts
│   ├── hooks/
│   │   ├── use-confirm.ts              # copiado da skill
│   │   └── use-modal-control-query.ts  # copiado da skill
│   ├── lib/
│   │   ├── utils.ts                    # cn() (shadcn)
│   │   └── providers/
│   │       ├── api.ts                  # axios: export const api
│   │       ├── confirm-provider.tsx    # copiado da skill
│   │       └── tanstack-query.ts       # getQueryClient() singleton
│   └── shared/
│       ├── constants/
│       │   ├── api-routes/index.ts     # API_ROUTES
│       │   └── env-variables/index.ts  # env (Zod no boot)
│       ├── functions/
│       │   ├── build-api-route.ts      # copiado da skill vite-api
│       │   ├── handle-error-treatment.ts
│       │   ├── invalidate-queries.ts
│       │   ├── reset-queries/index.ts
│       │   └── tanstack-query/reservations/get-all/
│       │       ├── index.ts            # PublicReservation + publicGetAllReservations
│       │       ├── query-key.ts        # public_get_all_reservations_query_key
│       │       └── use-index.ts        # useSuspensePublicGetAllReservations
│       ├── interfaces/
│       │   ├── base-action-args.ts
│       │   ├── base-callback-args.ts
│       │   └── inferzod.ts
│       ├── schemas/
│       │   └── modal-control-search-params.ts
│       └── stores/
│           └── cancellation-codes-store.ts   # zustand + persist
├── common/                             # usado pelo FRONT e pela API
│   ├── constants/allowed-stores.ts
│   ├── interfaces/{public-reservation.ts, create-reservation-response.ts}
│   └── schemas/{book-schema.ts, create-reservation-schema.ts}
├── data/
│   └── books.json                      # a lista (André mantém)
├── public/
│   ├── covers/                         # capas .webp (~400px)
│   ├── og.jpg                          # prévia do WhatsApp (1200×630)
│   ├── robots.txt                      # Disallow: /
│   ├── _headers                        # X-Robots-Tag: noindex + cabeçalhos de segurança
│   └── _redirects                      # /* /index.html 200 (SPA)
├── server/                             # API (Hono) — estilo nestjs-module
│   ├── app.ts  app-env.ts
│   ├── shared/{functions/{crypto.ts, turnstile.ts}, middlewares/read-only-mode.ts}
│   └── modules/
│       ├── events/models/repository/events.repository.ts
│       └── reservations/
│           ├── models/{entities/reservation.ts, interface/reservations-repository.interface.ts, repository/reservations.repository.ts}
│           ├── shared/errors/*.error.ts
│           ├── use-cases/{list-all-reservations, create-reservation, cancel-reservation}/
│           │   ├── <nome>.use-case.ts
│           │   └── <nome>-public.route.ts
│           └── reservations.module.ts
├── functions/api/[[route]].ts          # adaptador Pages → Hono
├── migrations/0001_initial.sql
├── scripts/{sheet-to-json.ts, covers.ts, export-reservations.ts, backup.sh}
├── tests/{books.test.ts, reservations.test.ts}
├── .dev.vars  .env  .sample.env
├── biome.json  components.json
├── vite.config.ts  vitest.config.ts  tsconfig.json  wrangler.toml
├── package.json  pnpm-lock.yaml
└── README.md
```

**`common/` versus `src/shared/`:** `src/shared/` segue a skill e é só do front. `common/` é o que front **e** API importam.

---

## 6. Modelo de dados

### 6.1 `data/books.json` (conteúdo) e schema

> **Modelo provisório.** Os campos abaixo são uma proposta. O formato final depende da lista que o Marco mandar (P-03) e pode ganhar ou perder campos. Como o schema Zod está em um lugar só (`common/schemas/book-schema.ts`), mudar o modelo é: ajustar o schema, corrigir o que o compilador apontar e atualizar o JSON. Isso não afeta o banco, porque o D1 guarda só o `id` do livro.

| Requisito (PT) | Campo (código) |
|---|---|
| título, autor, edição, editora, categoria | `title`, `author`, `edition`, `publisher`, `category` |
| capa | `cover` |
| coleção, volume | `collection`, `volume` |
| links de compra (loja, url) | `links[]` (`store`, `url`) |
| texto de apresentação | `introduction` |

```json
{
	"introduction": "Oi! Estou me formando em Direito e, em vez de presentes...",
	"books": [
		{
			"id": "tres-mosqueteiros",
			"title": "Os Três Mosqueteiros",
			"author": "Alexandre Dumas",
			"edition": "Edição comentada e ilustrada",
			"publisher": "Zahar",
			"category": "Clássicos",
			"cover": "covers/tres-mosqueteiros.webp",
			"collection": null,
			"volume": null,
			"links": [
				{ "store": "Amazon", "url": "https://www.amazon.com.br/..." },
				{ "store": "Mercado Livre", "url": "https://www.mercadolivre.com.br/..." }
			]
		}
	]
}
```

```ts
// common/constants/allowed-stores.ts
export const ALLOWED_STORES: Record<string, ReadonlyArray<string>> = {
	Amazon: ['amazon.com.br'],
	'Mercado Livre': ['mercadolivre.com.br', 'mercadolivre.com'],
	// adicionar outras lojas grandes aqui (RN-10)
};
```

```ts
// common/schemas/book-schema.ts
import { array, number, object, type output, string } from 'zod/v4';
import { ALLOWED_STORES } from '../constants/allowed-stores';

export const BookLinkSchema = object({
	store: string().refine((store) => store in ALLOWED_STORES, 'Loja não permitida'),
	url: string().url('URL inválida').startsWith('https://', 'URL precisa começar com https://'),
}).refine(
	({ store, url }) => ALLOWED_STORES[store]?.some((domain) => new URL(url).hostname.endsWith(domain)) ?? false,
	'URL não pertence à loja informada',
);

export const BookSchema = object({
	id: string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id deve ser um slug fixo'),
	title: string().trim().min(1, 'Título é obrigatório'),
	author: string().optional(),
	edition: string().trim().min(1, 'Edição é obrigatória'),
	publisher: string().optional(),
	category: string().optional(),
	cover: string().regex(/^covers\/.+\.webp$/, 'Capa deve estar em covers/*.webp'),
	collection: string().nullable().optional(),
	volume: number().int().positive().nullable().optional(),
	links: array(BookLinkSchema).min(1, 'Livro precisa de pelo menos um link'), // RF-06, RF-12
});

export const BooksFileSchema = object({
	introduction: string().trim().min(1), // RF-02
	books: array(BookSchema),
}).refine(({ books }) => new Set(books.map(({ id }) => id)).size === books.length, 'ids duplicados');

// common/ não importa de src/, então usa o output do Zod (mesmo efeito do InferZod)
export type Book = output<typeof BookSchema>;
```

```ts
// common/schemas/create-reservation-schema.ts
import { object, string } from 'zod/v4';

export const CreateReservationSchema = object({
	bookId: string({ error: (issue) => (issue.input === undefined ? 'Livro é obrigatório' : undefined) }),
	name: string({ error: (issue) => (issue.input === undefined ? 'Nome é obrigatório' : undefined) })
		.trim()
		.transform((name) => name.replace(/\s+/g, ' '))
		.pipe(
			string()
				.min(2, 'Nome deve ter no mínimo 2 caracteres')
				.max(100, 'Nome deve ter no máximo 100 caracteres'), // RN-03
		),
	turnstileToken: string().min(1, 'Verificação anti-robô pendente'),
});
```

O `tests/books.test.ts` roda `BooksFileSchema.parse(books)` e confere se cada `cover` existe em `public/covers/`. Esse teste faz parte do `pnpm build`, então **uma lista inválida não chega a ser publicada**.

### 6.2 D1 (reservas)

```sql
-- migrations/0001_initial.sql
CREATE TABLE reservations (
  book_id     TEXT PRIMARY KEY,               -- 1 reserva por livro (RN-01, RF-19)
  name        TEXT NOT NULL
              CHECK (length(trim(name)) BETWEEN 2 AND 100),  -- RN-03
  token_hash  TEXT NOT NULL,                  -- hash do código de cancelamento
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Registro de tudo que acontece (medida 6 da seção 10.4 dos requisitos)
CREATE TABLE events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  type        TEXT NOT NULL,   -- 'reservation_created' | 'reservation_cancelled' | 'reservation_removed_by_admin'
  book_id     TEXT NOT NULL,
  name        TEXT,
  ip_hash     TEXT,            -- IP embaralhado com "sal" (LGPD): agrupa, não identifica
  user_agent  TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
```

A chave primária em `book_id` resolve o RF-19. O repository usa `INSERT … ON CONFLICT(book_id) DO NOTHING` e confere quantas linhas foram inseridas. Se for 0, o livro já estava reservado e o use-case lança `ReservationAlreadyExistsException` (`409`).

---

## 7. API (Hono)

| Método e rota | Entrada | Saída | Requisitos |
|---|---|---|---|
| `GET /api/reservations` | — | `200 PublicReservation[]` (`{ bookId, name }`) | RF-07, RF-14 |
| `POST /api/reservations` | `{ bookId, name, turnstileToken }` | `201 { cancellationCode }` · `400` dados inválidos · `403` robô · `404` livro inexistente · `409` já reservado | RF-13, RF-15, RF-19, RF-21, RF-28 |
| `DELETE /api/reservations/:book_id` | Cabeçalho `X-Cancellation-Code` | `204` · `403` código errado · `404` não há reserva | RF-17 |

- Todo erro responde `{ "message": "<texto em português>" }`. O front mostra essa mensagem pelo `handleErrorTreatment`.
- O `GET` **nunca** devolve `token_hash` nem dados de `events`.
- Não há limite de reservas por pessoa ou IP (RF-29, decisão do Marco).
- Com `READ_ONLY_MODE=true`, `POST` e `DELETE` respondem `403` (RN-07).

### 7.1 Esboço

```ts
// server/modules/reservations/shared/errors/reservation-already-exists-exception.error.ts
import { HTTPException } from 'hono/http-exception';

export class ReservationAlreadyExistsException extends HTTPException {
	constructor(fields: string) {
		super(409, { message: 'Ops, alguém acabou de reservar este livro.', cause: fields });
	}
}
```

```ts
// server/modules/reservations/models/interface/reservations-repository.interface.ts
import type { Reservation } from '../entities/reservation';

export interface ReservationsRepositoryInterface {
	listAll(): Promise<Array<Pick<Reservation, 'book_id' | 'name'>>>;
	createIfAvailable(reservation: Pick<Reservation, 'book_id' | 'name' | 'token_hash'>): Promise<boolean>;
	findByBookId(book_id: string): Promise<Reservation | null>;
	deleteByBookId(book_id: string): Promise<void>;
}
```

```ts
// server/modules/reservations/models/repository/reservations.repository.ts (trecho)
export class ReservationsRepository implements ReservationsRepositoryInterface {
	constructor(private readonly db: D1Database) {}

	async createIfAvailable({ book_id, name, token_hash }: Pick<Reservation, 'book_id' | 'name' | 'token_hash'>) {
		const { meta } = await this.db
			.prepare('INSERT INTO reservations (book_id, name, token_hash) VALUES (?, ?, ?) ON CONFLICT(book_id) DO NOTHING')
			.bind(book_id, name, token_hash)
			.run();
		return meta.changes === 1;
	}
	// listAll, findByBookId, deleteByBookId…
}
```

```ts
// server/modules/reservations/use-cases/create-reservation/create-reservation.use-case.ts
import booksFile from '@data/books.json';
import type { CreateReservationResponse } from '@common/interfaces/create-reservation-response';
import { generateCancellationCode, sha256 } from '@server/shared/functions/crypto';
import type { ReservationsRepositoryInterface } from '../../models/interface/reservations-repository.interface';
import { NotFoundBookException } from '../../shared/errors/not-found-book-exception.error';
import { ReservationAlreadyExistsException } from '../../shared/errors/reservation-already-exists-exception.error';

const book_ids = new Set(booksFile.books.map(({ id }) => id));

export class CreateReservationUseCase {
	constructor(private readonly reservationsRepository: ReservationsRepositoryInterface) {}

	async execute({ bookId, name }: { bookId: string; name: string }): Promise<CreateReservationResponse> {
		if (!book_ids.has(bookId)) throw new NotFoundBookException(`bookId: ${bookId}`);

		const cancellation_code = generateCancellationCode(); // 32 bytes aleatórios, base64url
		const created = await this.reservationsRepository.createIfAvailable({
			book_id: bookId,
			name,
			token_hash: await sha256(cancellation_code),
		});
		if (!created) throw new ReservationAlreadyExistsException(`bookId: ${bookId}`);

		return { cancellationCode: cancellation_code };
	}
}
```

```ts
// server/modules/reservations/use-cases/create-reservation/create-reservation-public.route.ts
import { sValidator } from '@hono/standard-validator';
import { Hono } from 'hono';
import { CreateReservationSchema } from '@common/schemas/create-reservation-schema';
import type { ReservationsModuleEnv } from '../../reservations.module';

export const createReservationPublicRoute = new Hono<ReservationsModuleEnv>().post(
	'/',
	sValidator('json', CreateReservationSchema), // 400 automático se inválido
	async (c) => {
		const form_data = c.req.valid('json');
		await c.var.verifyTurnstile(form_data.turnstileToken); // lança 403 se for robô
		const response = await c.var.useCases.createReservation.execute(form_data);
		await c.var.eventsRepository.register({ c, type: 'reservation_created', book_id: form_data.bookId, name: form_data.name });
		return c.json(response, 201);
	},
);
```

```ts
// server/modules/reservations/reservations.module.ts (esboço)
export function reservationsModule() {
	return new Hono<ReservationsModuleEnv>()
		.use('*', async (c, next) => {
			const reservationsRepository = new ReservationsRepository(c.env.DB); // "useFactory" com o binding
			c.set('useCases', {
				listAllReservations: new ListAllReservationsUseCase(reservationsRepository),
				createReservation: new CreateReservationUseCase(reservationsRepository),
				cancelReservation: new CancelReservationUseCase(reservationsRepository),
			});
			c.set('eventsRepository', new EventsRepository(c.env.DB, c.env.IP_SALT));
			c.set('verifyTurnstile', (token) => verifyTurnstileOrThrow({ token, c }));
			await next();
		})
		.route('/', listAllReservationsPublicRoute)
		.route('/', createReservationPublicRoute)
		.route('/', cancelReservationPublicRoute);
}
```

```ts
// server/app.ts
export const app = new Hono<AppEnv>()
	.basePath('/api')
	.use('*', readOnlyMode) // RN-07
	.route('/reservations', reservationsModule());

app.onError((error, c) => {
	if (error instanceof HTTPException) return c.json({ message: error.message }, error.status);
	console.error(error);
	return c.json({ message: 'Algo deu errado. Tente de novo.' }, 500);
});
```

```ts
// functions/api/[[route]].ts — adaptador do Cloudflare Pages
import { handle } from 'hono/cloudflare-pages';
import { app } from '../../server/app';

export const onRequest = handle(app);
```

O `cancel-reservation.use-case.ts` segue o mesmo formato:
1. `findByBookId`. Se não houver reserva, lança `NotFoundReservationException` (404).
2. Compara `sha256(code)` com `token_hash`. Se não bater, lança `InvalidCancellationCodeException` (403).
3. `deleteByBookId`.

### 7.2 Cancelar pelo mesmo celular

É como uma **chave de cadeado** que só o celular de quem reservou tem.

```
RESERVA
  Celular ──POST nome──► Servidor: gera código "k7Qx…" (aleatório, longo)
                                   guarda no banco só o HASH de "k7Qx…"
  Celular ◄──"k7Qx…"──── Servidor
  useCancellationCodesStore (persist → localStorage): { "tres-mosqueteiros": "k7Qx…" }

VOLTA AO SITE (mesmo celular)
  BookCard lê o store → "tenho código para tres-mosqueteiros"
          → mostra BookActions.CancelReservation só nesse livro

CANCELAMENTO
  Celular ──DELETE + "k7Qx…"──► Servidor: calcula o hash de "k7Qx…"
                                          compara com o hash salvo
                                          bateu? apaga a reserva → 204
                                          não bateu? → 403
```

- **Por que guardar só o hash?** Se alguém vir o banco (até você no console), não consegue cancelar a reserva dos outros, porque o hash não "volta" a ser o código.
- **Por que um código longo e aleatório?** Ninguém consegue adivinhar. Por isso não precisa de limite de tentativas, ao contrário de um PIN de 4 dígitos.
- **O que é o `localStorage`?** Um pequeno armazenamento do navegador, separado por site. Ele continua lá depois que a pessoa fecha a aba e só aquele site lê. O `persist` do zustand cuida de salvar e ler.
- **Limitações** (o plano B é pedir ao André):
  - celular ou navegador diferente;
  - dados do navegador apagados;
  - aba anônima;
  - no iPhone (Safari), dados de sites sem visita há ~7 dias podem ser apagados pelo próprio sistema.
- O botão aparece só se o livro **ainda** estiver reservado. Se o servidor responder `404` (reserva removida pelo admin), o front apaga o código do store.

---

## 8. Frontend (React, padrão das skills)

### 8.1 Tela

```
┌──────────────────────────────┐
│  📚 Formatura do Marco        │  ← GiftListHeader (fora do Suspense)
│  Texto de apresentação...     │
├──────────────────────────────┤
│  "12 de 40 livros já          │  ← BooksList (dentro do Suspense)
│   reservados"                 │
│  [Todos] [Disponíveis]        │  ← books_filter na URL (RF-10, desejável)
│ ┌────┐ Os Três Mosqueteiros   │  ← BookCard
│ │capa│ Alexandre Dumas        │     BookCardUI.Cover / Info
│ │    │ Ed. comentada · Zahar  │
│ └────┘ [Amazon] [Mercado L.]  │     BookCardUI.PurchaseLinks (RF-12)
│        ● Disponível           │     BookCardUI.Status (Badge)
│        [ Vou dar este livro ] │     BookActions.OpenReserveBookModal
├──────────────────────────────┤
│ ┌────┐ O Hobbit               │
│ │capa│ ...                    │
│ └────┘ ✔ Reservado por        │
│          André e Ana          │
│        [Cancelar minha reserva]│    BookActions.CancelReservation (só no celular de quem reservou)
└──────────────────────────────┘
```

### 8.2 Esboços

```tsx
// src/routes/_home/index.tsx
export const Route = createFileRoute('/_home/')({
	head: () => ({ meta: [{ title: `${env.VITE_APP_NAME} | Lista de presentes` }] }),
	validateSearch: (search): HomeSearchParams => HomeSearchParamsSchema.parse(search),
	component: RouteComponent,
});

function RouteComponent() {
	const query_client = getQueryClient();

	return (
		<div className="mx-auto w-full max-w-2xl space-y-8 p-4">
			<GiftListHeader introduction={booksFile.introduction} />

			<ErrorBoundary
				fallback={(error, retry) => (
					<QueryDefaultErrorView
						error={error}
						retry={() => {
							resetQueries({ query_client, query_keys_to_reset: public_get_all_reservations_query_key({}) });
							retry();
						}}
					/>
				)}
			>
				<Suspense fallback={<BooksListSkeleton />}>
					<BooksList />
				</Suspense>
			</ErrorBoundary>
		</div>
	);
}
```

```ts
// src/shared/functions/tanstack-query/reservations/get-all/index.ts
export type { PublicReservation } from '@common/interfaces/public-reservation';

export async function publicGetAllReservations(): Promise<Array<PublicReservation>> {
	const { data } = await api.get<Array<PublicReservation>>(buildApiRoute(API_ROUTES.GET.PUBLIC.RESERVATIONS.GET_ALL));
	return data;
}

// query-key.ts
export const public_get_all_reservations_query_key = (_: Record<string, never> = {}): QueryKey => [
	'public-get-all-reservations',
];

// use-index.ts
const RESERVATIONS_STALE_TIME = 10 * 1000; // curto: refetch ao voltar para a aba (RF-14)

export function useSuspensePublicGetAllReservations() {
	return useSuspenseQuery({
		queryKey: public_get_all_reservations_query_key({}),
		queryFn: async () => await publicGetAllReservations(),
		staleTime: RESERVATIONS_STALE_TIME,
	});
}
```

```tsx
// src/components/ui/cards/book-card/index.tsx
export function BookCard({ book, reservation }: BookCardProps) {
	const cancellation_code = useCancellationCodesStore((s) => s.codes[book.id]);

	return (
		<Card>
			<CardContent className="flex gap-4">
				<BookCardUI.Cover cover={book.cover} title={book.title} />
				<div className="flex flex-1 flex-col gap-2">
					<BookCardUI.Info book={book} />
					<BookCardUI.PurchaseLinks links={book.links} />
					<BookCardUI.Status reserved_by={reservation?.name} />
				</div>
			</CardContent>
			<CardFooter>
				{!reservation && <BookActions.OpenReserveBookModal book={book} />}
				{reservation && cancellation_code && (
					<BookActions.CancelReservation book={book} cancellation_code={cancellation_code} />
				)}
			</CardFooter>
		</Card>
	);
}
```

```ts
// src/routes/_home/-shared/functions/use-reservations-actions.ts (trecho)
type ReserveBookArgs = BaseActionArgs<ReserveBookForm, CreateReservationResponse> & {
	book_id: Book['id'];
	turnstile_token: string;
};

export function useReservationsActions(): UseReservationsActionsResult {
	const query_client = getQueryClient();

	const reserveBook = async ({ form_data, book_id, turnstile_token, on_success, on_fail, query_keys_to_invalidate }: ReserveBookArgs) => {
		try {
			const response = await api.post<CreateReservationResponse>(
				buildApiRoute(API_ROUTES.POST.PUBLIC.RESERVATIONS.CREATE),
				{ bookId: book_id, name: form_data.name, turnstileToken: turnstile_token },
			);
			if (query_keys_to_invalidate) await invalidateQueries({ query_client, query_keys_to_invalidate });
			on_success?.(response.data);
		} catch (error) {
			handleErrorTreatment(error);
			on_fail?.(error);
		}
	};
	// cancelReservation: api.delete(buildApiRoute(API_ROUTES.DELETE.PUBLIC.RESERVATIONS.CANCEL, { book_id }),
	//                    { headers: { 'X-Cancellation-Code': cancellation_code } })
	return { reserveBook, cancelReservation };
}
```

```ts
// src/shared/stores/cancellation-codes-store.ts
export const useCancellationCodesStore = create<CancellationCodesStore>()(
	persist(
		(set) => ({
			codes: {},
			saveCode: (book_id, code) => set((s) => ({ codes: { ...s.codes, [book_id]: code } })),
			removeCode: (book_id) =>
				set((s) => {
					const { [book_id]: _, ...codes } = s.codes;
					return { codes };
				}),
		}),
		{ name: 'cancellation-codes' },
	),
);
```

### 8.3 Fluxo de reserva (máximo de 3 toques, RNF-01)

1. **"Vou dar este livro"** (`OpenReserveBookModalAction`) faz `control.onOpenChange(true)` do `useModalControlQuery(\`reserve-book:${book.id}\`, { key: 'modal' })`. A URL ganha `?modal=reserve-book:tres-mosqueteiros` e abre o `ReserveBookModal` (`Dialog` do shadcn).
2. O modal renderiza o `ReserveBookFormulary` com:
   - o campo `name` (`Controller` + `Field` + `InputGroup` com ícone `LucideUser`), com placeholder *"Seu nome (ou os nomes, se for presente em conjunto)"*;
   - a `FieldDescription` *"Seu nome ficará visível para todos os convidados"* (RNF-09);
   - o widget invisível do Turnstile;
   - os botões injetados via `actions` no `DialogFooter` ("Cancelar" e "Confirmar" com `form="reserve-book-formulary"`).
3. Ao tocar em **"Confirmar"**, o RHF valida com `standardSchemaResolver(ReserveBookSchema)`. Depois, `useMutation` chama `reserveBook({ form_data, book_id, turnstile_token, query_keys_to_invalidate: public_get_all_reservations_query_key({}), on_success })`. O form fica `disabled` enquanto `isPending`, e o botão mostra o `Spinner`.
4. O resultado pode ser:
   - **Sucesso**: `on_success` salva o código no `useCancellationCodesStore`, mostra `toast.success('Pronto! Para cancelar, abra o site neste mesmo celular.')`, roda `reset()` e `on_success_callback` (fecha o modal). A lista é recarregada pelo `invalidateQueries`.
   - **Erro**: `handleErrorTreatment` mostra `toast.error` com a `message` da API (ex.: *"Ops, alguém acabou de reservar este livro."*). Com `409`, o `on_fail` também invalida a query de reservas.

O RF-16 (confirmação antes de gravar) é atendido pelo próprio modal: a pessoa vê o título do livro e o nome antes de confirmar. O **cancelamento** usa `useConfirm` (`title: 'Cancelar sua reserva?'`), como no `DeleteWidgetAction` da skill.

### 8.4 Detalhes

- **Lista embutida**: `import booksFile from '@data/books.json'`. A página faz só **uma** requisição à API, o `GET /api/reservations`.
- **Segurança na exibição do nome** (RNF-08): o nome é salvo no banco **exatamente como foi digitado**. Na hora de mostrar, o React trata `{reservation.name}` como **texto**, nunca como HTML. Se alguém digitar `<img src=x onerror="...">` como nome, a página mostra esse texto literalmente, em vez de executar um script no celular de todos os convidados (o ataque se chama XSS). A única regra é **nunca usar `dangerouslySetInnerHTML`**, e o Biome acusa (`security/noDangerouslySetInnerHtml`).
- **Ordem**: `sort-books.ts` ordena por categoria e depois por título. Volumes da mesma coleção ficam juntos, em ordem de `volume` (RF-09, RF-30).
- **Links de compra**: `<a target="_blank" rel="noopener noreferrer">` estilizado com `buttonVariants`.
- **Capas**: WebP com ~400px, `loading="lazy"`, `width`/`height` fixos e `alt` com o título (RNF-06, RNF-13).
- **Prévia no WhatsApp**: `og:title`, `og:description` e `og:image` fixos no `index.html` (o WhatsApp não executa JS), com `%VITE_APP_URL%/og.jpg`, que o Vite substitui no build (RNF-07).
- **Fora do Google**: `<meta name="robots" content="noindex">`, mais `robots.txt` e `X-Robots-Tag` no `_headers` (medida 5).
- **Visual**: tema do shadcn ajustado para "biblioteca", uma fonte legível, botões `size="lg"` (mínimo de 44px de altura) e bom contraste (RNF-02, P-17).

---

## 9. Ambiente de desenvolvimento

### 9.1 Scripts do `package.json`

```jsonc
{
	"scripts": {
		"dev": "concurrently -n web,api \"vite\" \"pnpm dev:api\"",
		"dev:api": "wrangler pages dev dist --port 8788", // functions/ + D1 local
		"lint": "biome check .",
		"format": "biome format --write .",
		"typecheck": "tsc --noEmit",
		"test": "vitest run",
		"build": "pnpm typecheck && pnpm lint && vitest run tests/books.test.ts && vite build",
		"db:migrate:local": "wrangler d1 migrations apply lista-livros --local",
		"db:migrate:remote": "wrangler d1 migrations apply lista-livros --remote",
		"types:cf": "wrangler types" // gera os tipos dos bindings
	}
}
```

### 9.2 `vite.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tanstackRouter({ target: 'react', autoCodeSplitting: true }), react(), tailwindcss()],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
			'@common': fileURLToPath(new URL('./common', import.meta.url)),
			'@data': fileURLToPath(new URL('./data', import.meta.url)),
			'@server': fileURLToPath(new URL('./server', import.meta.url)),
		},
	},
	server: {
		proxy: { '/api': 'http://localhost:8788' }, // durante o dev, /api vai para o wrangler
	},
});
```

**Como fica no dia a dia:**
- `pnpm dev` sobe o Vite (React com hot reload, em `localhost:5173`) e o wrangler (API + D1 local, em `localhost:8788`). O Vite repassa `/api` para o wrangler, então no navegador é tudo no mesmo endereço, como em produção.
- Na primeira vez, rode `pnpm vite build` uma vez para a pasta `dist/` existir. O wrangler precisa dela para iniciar.
- **Segredos locais** ficam no `.dev.vars` (`TURNSTILE_SECRET`, `IP_SALT`). Em desenvolvimento, use as **chaves de teste do Turnstile** que a Cloudflare documenta: elas sempre aprovam ou sempre recusam, conforme a escolhida.
- **Segredos de produção**: `pnpm wrangler pages secret put TURNSTILE_SECRET` (e `IP_SALT`).
- **Biome**: `biome.json` com `style/noDefaultExport` ligado e `overrides` para `vite.config.ts`, `vitest.config.ts` e `src/routeTree.gen.ts` (gerado, também fora do lint).
- **Aliases nos dois lugares**: os mesmos aliases ficam em `paths` no `tsconfig.json`. A API é empacotada pelo wrangler (esbuild), que lê os `paths` do `tsconfig`. Conferir na fase 1. Se não funcionar, usar imports relativos dentro de `server/`.

### 9.3 Configuração no Cloudflare Pages

| Campo | Valor |
|---|---|
| Comando de build | `pnpm build` (o Pages detecta o pnpm pelo `pnpm-lock.yaml`) |
| Pasta de saída | `dist` |
| Versão do Node | Definir via `.nvmrc` ou variável `NODE_VERSION` (ex.: 22) |
| Variáveis de build | `VITE_APP_NAME`, `VITE_APP_URL`, `VITE_TURNSTILE_SITE_KEY` |
| Variáveis de runtime | `READ_ONLY_MODE` (vazia até o fim do evento) e os segredos `TURNSTILE_SECRET`, `IP_SALT` |
| Binding D1 | `DB` → `lista-livros` (no `wrangler.toml`) |

---

## 10. Fases e cronograma

Premissas do cronograma: ~6–8 h por semana de dedicação e início em **02/11/2026**. As datas são de referência, para ajustar ao seu ritmo.

| Fase | Período | Esforço | Entrega | Depende de |
|---|---|---|---|---|
| **0. Preparação** | 02/11 – 08/11 | ~2 h | Contas criadas, repositório e pedido da lista ao Marco | — |
| **1. Esqueleto no ar** | 02/11 – 08/11 | ~6 h | Vite + React + Router + Query + shadcn + Biome + Hono + D1 configurados, `pnpm dev` funcionando, deploy no endereço confirmado | 0, **confirmação do endereço** |
| **2. Base do front e lista de livros** | 09/11 – 15/11 | ~7 h | Arquivos-base das skills copiados, rota `_home` com header, skeleton, cards e composition pattern a partir de um `books.json` de exemplo | 1 |
| **3. Reservas** | 16/11 – 22/11 | ~9 h | Módulo `reservations` (listar/criar), Suspense query, formulary + modal pela URL, conflito tratado, testes de API | 2 |
| **4. Cancelamento** | 23/11 – 29/11 | ~4 h | Store de códigos, `useConfirm`, cancelar pelo mesmo celular | 3 |
| **5. Proteções e admin** | 23/11 – 29/11 | ~4 h | Turnstile, `noindex`, eventos, modo somente leitura, comandos de admin e backup | 3 |
| **6. Conteúdo real e acabamento** | 30/11 – 06/12 | ~6 h | Lista do Marco carregada, capas, prévia no WhatsApp, textos e visual | 2, **lista do Marco** |
| **7. Testes e validação** | 07/12 – 13/12 | ~5 h | Checklist completo, teste com 3 a 5 amigos e aprovação do Marco | 4, 5, 6 |
| **Folga** | 14/12 – jan/2027 | — | Margem para imprevistos, fim de ano e ajustes pedidos pelo Marco | — |
| **8. Lançamento** | data da P-19 | ~1 h | Link enviado aos convidados | 7, P-13 decidida |
| **9. Operação e encerramento** | até 30 dias após o jantar | ~2 h + eventuais | Backups, ajustes, exportação final e desligamento | 8 |

**O que o Marco precisa entregar, e até quando:**

| Item | Prazo sugerido | Por quê |
|---|---|---|
| Lista de livros em planilha (P-03), com título, autor, edição, editora, categoria, coleção/volume e links | **22/11** | Bloqueia a fase 6 |
| Texto de apresentação, ou aprovação do rascunho do André (P-15) | 29/11 | Fase 6 |
| Endereço gratuito ou domínio pago (P-13) e confirmação do nome `formatura-marco` | **Antes da fase 1** | O endereço não pode mudar depois de divulgado |
| Data de divulgação (P-19) | Até 30/11 | Para confirmar o cronograma |

---

## 11. Tarefas por fase

### Fase 0 — Preparação
- [ ] Criar conta na Cloudflare e ativar Pages, D1 e Turnstile. No Turnstile, cadastrar o site, escolher o modo invisível e anotar a chave pública e a secreta.
- [ ] Criar o repositório `lista-livros-marco` no GitHub.
- [ ] Mandar ao Marco o **modelo de planilha** da lista, com as colunas do item 6.1, e o prazo de 22/11.
- [ ] Combinar a P-13 (endereço) e a P-19 (data).

### Fase 1 — Esqueleto no ar
- [ ] `corepack enable` e `pnpm create vite lista-livros-marco --template react-ts`. Instalar as dependências do item 2.3.
- [ ] Configurar o TanStack Router file-based (`@tanstack/router-plugin`), com `routes/__root.tsx`, `routes/_home/route.tsx` e `routes/_home/index.tsx` mínimos.
- [ ] Rodar `shadcn init` (`rsc: false`) e configurar Tailwind, Biome (`noDefaultExport` + overrides) e os aliases no `tsconfig.json` e no `vite.config.ts`.
- [ ] No `tsconfig.json`: `"resolveJsonModule": true` e os `types` de `@cloudflare/workers-types` para `server/` e `functions/`. Se os tipos do Workers conflitarem com o DOM, usar um `tsconfig` separado para `server/`.
- [ ] Rodar `pnpm wrangler d1 create lista-livros`, configurar o `wrangler.toml` com o binding `DB` e rodar `pnpm types:cf`.
- [ ] Escrever a migração `0001_initial.sql` e rodar `db:migrate:local` e `db:migrate:remote`.
- [ ] Criar `server/app.ts`, o módulo `reservations` só com `GET /api/reservations` e o adaptador `functions/api/[[route]].ts`.
- [ ] Configurar o proxy e os scripts do item 9. Confirmar que o `pnpm dev` funciona e que `/api/reservations` responde `[]` pelo endereço do Vite.
- [ ] **Perguntar ao André e só então criar o projeto no Pages.** O candidato é `formatura-marco` (→ `formatura-marco.pages.dev`). Depois, conectar o repositório com as configurações do item 9.3.
- ✅ **Pronto quando:** um push na `main` publica sozinho, e o endereço definitivo abre no celular com `/api/reservations` respondendo.

### Fase 2 — Base do front e lista de livros
- [ ] **Copiar das skills** (ajustando os imports):
  - `build-api-route.ts`, `api-routes`, `lib/providers/api.ts` (`baseURL: '/api'`);
  - `env-variables` (com `VITE_APP_NAME`, `VITE_APP_URL`, `VITE_TURNSTILE_SITE_KEY`) e `.sample.env`;
  - `getQueryClient`, `resetQueries`, `invalidateQueries`, `ErrorBoundary`, `QueryDefaultErrorView`;
  - `useModalControlQuery` + `modal-control-search-params`;
  - `ConfirmContext`, `ConfirmProvider`, `ConfirmModal`, `useConfirm`;
  - as interfaces base.
- [ ] Escrever o `handleErrorTreatment` (axios → `toast.error(response.data.message ?? 'Algo deu errado')`).
- [ ] Montar o `app.tsx` com `QueryClientProvider`, `ConfirmProvider`, `RouterProvider` e `Toaster`.
- [ ] Escrever `common/schemas/book-schema.ts`, `common/constants/allowed-stores.ts` e um `data/books.json` de exemplo com ~8 livros (com e sem coleção, com 1 e com 2 links).
- [ ] Escrever o `tests/books.test.ts` (schema, ids únicos, capas existentes) e incluir no `build`.
- [ ] Criar o barrel `BookCardUI` (Cover, Info, PurchaseLinks, Status), o `BookCard` e o `sort-books.ts`.
- [ ] Criar `GiftListHeader`, `BooksListSkeleton` e `HomeSearchParamsSchema` + `validateSearch`.
- ✅ **Pronto quando:** RF-01, 02, 04, 05, 06, 08, 12 e 30 funcionam com os dados de exemplo (por enquanto, sem reservas), e um JSON inválido faz o `pnpm build` falhar.

### Fase 3 — Reservas
- [ ] No backend:
  - `CreateReservationSchema` em `common/`;
  - entidade, interface e `ReservationsRepository` com `createIfAvailable`;
  - erros `*.error.ts`;
  - `ListAllReservationsUseCase` e `CreateReservationUseCase`, com as rotas `-public.route.ts`;
  - `app.onError`.
  - O Turnstile entra na fase 5; até lá, `verifyTurnstile` sempre aprova.
- [ ] No front:
  - `tanstack-query/reservations/get-all/` (`index.ts`, `query-key.ts`, `use-index.ts` com `useSuspensePublicGetAllReservations`);
  - `BooksList` dentro de `ErrorBoundary` → `Suspense`;
  - contador "X de Y reservados" (P-20).
- [ ] Criar `ReserveBookSchema`, `ReserveBookForm`, `useReservationsActions().reserveBook`, `ReserveBookFormulary`, `ReserveBookModal`, `OpenReserveBookModalAction` e o barrel `BookActions`.
- [ ] Configurar o `vitest.config.ts` com `@cloudflare/vitest-pool-workers` e D1 local, aplicando a migração antes dos testes.
- [ ] Escrever o `tests/reservations.test.ts` (item 13), incluindo **duas reservas simultâneas do mesmo livro: exatamente uma recebe 201**.
- ✅ **Pronto quando:** RF-07, 13, 14, 15, 16, 19, 21 e 29 funcionam. Teste: reservar no celular e ver a reserva no computador.

### Fase 4 — Cancelamento
- [ ] Criar o `useCancellationCodesStore` (zustand + `persist`). Salvar o código no `on_success` da reserva.
- [ ] No backend: `CancelReservationUseCase` e `cancel-reservation-public.route.ts` (`DELETE /api/reservations/:book_id`).
- [ ] No front: `useReservationsActions().cancelReservation` e `CancelReservationAction`, com `useConfirm` + `useMutation`. Depois de um 204 ou 404, chamar `removeCode` e invalidar a query.
- [ ] Testes: código certo dá 204, código errado dá 403, sem reserva dá 404.
- ✅ **Pronto quando:** RF-17 funciona. Teste: reservar e cancelar no mesmo celular, e confirmar que **outro** celular não vê o botão.

### Fase 5 — Proteções e admin
- [ ] Escrever o `server/shared/functions/turnstile.ts`: `POST https://challenges.cloudflare.com/turnstile/v0/siteverify` com `secret`, `response` e `remoteip`; se falhar, lança 403. No front, colocar o `<Turnstile>` (`@marsidev/react-turnstile`) no `ReserveBookFormulary` e guardar o token no estado do formulary.
- [ ] Adicionar `noindex` (meta, `public/robots.txt` e `public/_headers`), `_redirects` da SPA e cabeçalhos básicos: `X-Content-Type-Options` e `Referrer-Policy`.
- [ ] Criar o `EventsRepository`: `ip_hash = sha256(IP_SALT + cf-connecting-ip)` e o user-agent.
- [ ] Criar o middleware `readOnlyMode` (`READ_ONLY_MODE`).
- [ ] Escrever no `README.md` os **comandos de admin** (item 12) e criar o `scripts/backup.sh`.
- ✅ **Pronto quando:** RF-18, 24, 27 e 28 e RNF-08 estão atendidos, e um backup foi feito e restaurado num banco local de teste.

### Fase 6 — Conteúdo real e acabamento
- [ ] Escrever o `scripts/sheet-to-json.ts`, que lê o CSV exportado da planilha do Marco e gera o `data/books.json` (`pnpm tsx scripts/sheet-to-json.ts lista.csv`). **Ajustar o `BookSchema` se o que o Marco mandar pedir campos diferentes.**
- [ ] Baixar as capas e rodar o `scripts/covers.ts`: `sharp` redimensiona para 400px, converte para WebP e nomeia pelo `id`.
- [ ] Conferir cada link: edição certa e loja permitida (o schema já barra domínios errados).
- [ ] Revisar os textos: apresentação, aviso de nome público, "reserve antes de comprar", "para cancelar, use este mesmo celular ou fale com o André", toasts e mensagens de erro da API.
- [ ] Criar o `og.jpg` e as meta tags com `%VITE_APP_URL%`. Testar colando o link num chat do WhatsApp.
- [ ] Fazer o filtro "Só disponíveis" (RF-10, `books_filter`) e o agrupamento por categoria (RF-09), se houver tempo.
- [ ] Ajustar o tema do shadcn (P-17).
- ✅ **Pronto quando:** a lista real está completa e o Marco aprovou o texto.

### Fase 7 — Testes e validação
- [ ] Rodar o checklist manual do item 13 em Android, iPhone, navegador do WhatsApp e computador.
- [ ] Conferir o tamanho do bundle (`vite build`) e rodar o Lighthouse mobile.
- [ ] Fazer um **beta fechado com 3 a 5 amigos**: cada um reserva e cancela algo, e você observa onde travam.
- [ ] Apagar as reservas de teste: `DELETE FROM reservations; DELETE FROM events;` no remoto, antes do lançamento.
- [ ] Pedir a aprovação final do Marco.
- ✅ **Pronto quando:** todos os critérios de aceite do MVP (seção 13 dos requisitos) estão marcados.

### Fase 8 — Lançamento
- [ ] Fazer um backup "zero", com o banco vazio.
- [ ] O Marco envia o link, de preferência junto com o convite.
- [ ] No primeiro dia, acompanhar a tabela `events` uma ou duas vezes.

### Fase 9 — Operação e encerramento
- [ ] Fazer backup semanal com `scripts/backup.sh`.
- [ ] Atender pedidos de cancelamento ou correção pelo admin.
- [ ] Ajustar a lista quando o Marco pedir: editar o `data/books.json` e fazer o push.
- [ ] **Depois do jantar:**
  - exportar para o Marco a lista "quem deu o quê", para os agradecimentos (`pnpm tsx scripts/export-reservations.ts`, RF-25);
  - definir `READ_ONLY_MODE=true` no painel do Pages (RN-07).
- [ ] **30 dias após o jantar** (P-14): apagar os dados do D1 e desativar o projeto.

---

## 12. Administração (rotina do André)

| Tarefa | Como fazer |
|---|---|
| Adicionar ou editar um livro | Editar `data/books.json` e colocar a capa em `public/covers/`. Depois, `pnpm test` e `git push`. O site atualiza em ~1–2 min. |
| Remover um livro | Tirar do JSON. Se ele tiver reserva, avisar quem reservou e apagar a reserva no D1 (RN-06). **Não reaproveitar o `id`.** |
| Ver quem reservou o quê | `pnpm wrangler d1 execute lista-livros --remote --command "SELECT book_id, name, created_at FROM reservations ORDER BY created_at"` ou o console do D1 no painel |
| Remover uma reserva (trote ou pedido) | `... --command "DELETE FROM reservations WHERE book_id = 'tres-mosqueteiros'"` e registrar `reservation_removed_by_admin` em `events` |
| Corrigir um nome | `... --command "UPDATE reservations SET name = 'Ana Souza' WHERE book_id = '...'"` |
| Investigar abuso | `SELECT * FROM events ORDER BY created_at DESC LIMIT 50`. Vários eventos do mesmo `ip_hash` em poucos segundos indicam um trote. |
| Backup | `./scripts/backup.sh`, que gera `backups/AAAA-MM-DD.sql`. Esse arquivo fica **fora do Git**, porque contém nomes. |
| Exportar para o Marco | `pnpm tsx scripts/export-reservations.ts` gera um CSV com livro e nome |

> Uma tela `/admin` própria **não faz parte do MVP**. Se a linha de comando ficar trabalhosa, ela pode ser criada depois:
> - no front, a rota `routes/_private/admin/` (aí o grupo `_private` da skill passa a fazer sentido), com a `tanstack-table` para listar as reservas;
> - na API, as rotas `use-cases/*-admin.route.ts`;
> - tudo protegido pelo **Cloudflare Access**, que é gratuito para poucos usuários.

---

## 13. Estratégia de testes

**Automatizados** (`pnpm test`, com Vitest):

| Arquivo | O que testa |
|---|---|
| `tests/books.test.ts` | `BooksFileSchema.parse(books)`, ids únicos, capas existentes e links de lojas permitidas. **Roda também no build.** |
| `tests/reservations.test.ts` | O app Hono chamado direto (`app.request('/api/reservations', …, env)`), num ambiente que simula a Cloudflare com D1 real em memória (`@cloudflare/vitest-pool-workers`). |
| Testes de use-case (opcional) | `CreateReservationUseCase` com um repository falso que implementa `ReservationsRepositoryInterface`, sem banco. |
| Testes de UI (opcional) | `BookCard`, `sort-books` e o formulary, com `@testing-library/react` + `happy-dom`, num projeto Vitest separado do pool da Cloudflare. |

Casos do `reservations.test.ts`:
- reservar: 201;
- reservar o mesmo livro: 409, com `message` em português;
- **duas reservas em paralelo (`Promise.all`): exatamente uma recebe 201**;
- nome com 1 caractere ou com 101 caracteres: 400;
- nome com espaços extras é salvo "limpo";
- `bookId` inexistente: 404;
- cancelar com o código certo: 204; com o código errado: 403; sem reserva: 404;
- `GET` nunca devolve `token_hash`;
- com `READ_ONLY_MODE=true`, `POST` e `DELETE` devolvem 403.

O `verifyTurnstile` é substituído nos testes (mock ou chave de teste).

**Manuais** (fase 7):

| # | Cenário | Android Chrome | iPhone Safari | Navegador do WhatsApp | Computador |
|---|---|---|---|---|---|
| 1 | Abre o link pelo WhatsApp e a prévia mostra título e imagem | | | | |
| 2 | Skeleton aparece e depois a lista completa, capas carregam, links abrem a loja certa | | | | |
| 3 | Reserva em até 3 toques | | | | |
| 4 | Outro aparelho vê "Reservado por…" ao voltar para a aba ou recarregar | | | | |
| 5 | Dois aparelhos tentam o mesmo livro e o segundo vê o aviso | | | | |
| 6 | Cancela no mesmo aparelho (com confirmação) | | | | |
| 7 | Outro aparelho **não** vê o botão de cancelar | | | | |
| 8 | Presente em conjunto ("André e Ana") aparece direito | | | | |
| 9 | Recarregar com `?modal=reserve-book:…` na URL reabre o modal | | | | |
| 10 | Fonte grande ou zoom do celular não quebra o layout | | | | |
| 11 | Internet lenta (3G simulado): página usável em menos de 3 s | | | | |

---

## 14. Riscos do plano

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Lista do Marco atrasa | Alta | Médio | As fases 1 a 5 usam dados de exemplo. Só a fase 6 depende da lista. Cobrar em 22/11. |
| Lista grande (100+ livros) torna as capas e links trabalhosos | Média | Médio | Scripts `sheet-to-json.ts` e `covers.ts`. Reservar mais horas na fase 6. |
| Formato da lista do Marco diferente do modelo | Alta | Baixo | Modelo provisório. Ajustar `BookSchema` e o script de conversão (item 6.1). |
| Configuração inicial (React + Router plugin + shadcn + Biome + wrangler + vitest-pool-workers + aliases) toma mais tempo | Média | Baixo | A fase 1 já prevê ~6 h. Se o pool de testes da Cloudflare der trabalho, testar a API via HTTP contra o `wrangler pages dev`. |
| Bundle React pesado para celular fraco | Baixa | Baixo | `autoCodeSplitting`, capas `lazy`. Medir na fase 7. |
| Convidado perde a possibilidade de cancelar (outro aparelho, Safari apagando dados) | Média | Baixo | Plano B: o André cancela pelo admin. A mensagem pós-reserva diz isso. |
| Turnstile falha no navegador embutido de algum app | Baixa | Médio | Testar na fase 7. Se falhar, mostrar "abra no navegador" ou trocar para modo visível. |
| Mudança nos planos gratuitos da Cloudflare | Baixa | Médio | O uso é muito baixo. O Hono roda em Node, o front é estático e o SQL é padrão, então dá para portar. |
| Endereço muda depois da divulgação | Baixa | Alto | Confirmar o nome com o André antes de criar o projeto (fase 1) e decidir a P-13 antes do lançamento. |
| `id` de livro alterado por engano, quebrando a reserva | Baixa | Médio | Antes do push, conferir no diff do Git se algum `id` sumiu. Regra no README. |
| Perda de dados | Baixa | Alto | Backup semanal e antes de qualquer `DELETE`/`UPDATE` manual. Conferir no painel se o recurso de restauração do D1 (*Time Travel*) está disponível no plano gratuito. |
| Escopo crescendo (RSVP, mural de recados...) | Média | Médio | Tudo que não está nos requisitos v0.4 vai para uma lista "fase 2". |

---

## 15. Rastreabilidade (requisito → onde é atendido)

| Requisito | Fase | Onde |
|---|---|---|
| RF-01, RF-02 | 2 | `data/books.json` (`introduction`) e `GiftListHeader` |
| RF-03 (desejável) | 6 | `GiftListHeader`, se P-02 = sim |
| RF-04, 05, 06, 08, 12 | 2 | `BookCard` + `BookCardUI` e `BookSchema` |
| RF-07, 14 | 3 | `ListAllReservationsUseCase`, `useSuspensePublicGetAllReservations` (refetch no foco) e `BookCardUI.Status` |
| RF-09, 10 (desejáveis) | 6 | `sort-books.ts` e `books_filter` em `HomeSearchParamsSchema` |
| RF-11 | — | Fora (P-10b: sem preço) |
| RF-13, 15, 16, 21, 29 | 3 | `ReserveBookModal`/`ReserveBookFormulary` e `CreateReservationUseCase` |
| RF-17 | 4 | `useCancellationCodesStore`, `CancelReservationAction` + `useConfirm` e `CancelReservationUseCase` |
| RF-18, 24, 27 | 5 | Comandos de admin via `wrangler` (item 12) |
| RF-19 | 3 | `PRIMARY KEY (book_id)`, `createIfAvailable` e `ReservationAlreadyExistsException` (409) |
| RF-20 | — | Fora (P-06: sem contato) |
| RF-22, RF-26 | — | Não será feito (decisão do Marco) |
| RF-23 | 2, 6 | `data/books.json`, `BooksFileSchema` e `tests/books.test.ts` |
| RF-25 (desejável) | 9 | `scripts/export-reservations.ts` |
| RF-28 | 5 | `turnstile.ts` + `<Turnstile>`, `noindex` e `EventsRepository` |
| RF-30 (desejável) | 2 | `sort-books.ts` (`collection`/`volume`) |
| RN-01 | 3 | Chave primária |
| RN-03 | 3 | `CreateReservationSchema` (front e API) e `CHECK` no banco |
| RN-06 | 12 | Rotina de remoção de livro |
| RN-07 | 5, 9 | Middleware `readOnlyMode` |
| RN-09, RN-10 | 2 | `BookSchema` e `ALLOWED_STORES` |
| RNF-01, 02, 13 | 2, 6, 7 | shadcn + Tailwind mobile-first, textos e checklist |
| RNF-03, 04 | 3 | D1 com restrição de unicidade |
| RNF-05, 10 | 1 | Cloudflare gratuito sem hibernação |
| RNF-06 | 6, 7 | Capas WebP, `lazy`, code splitting, skeleton e Lighthouse |
| RNF-07 | 6 | Open Graph no `index.html` |
| RNF-08 | 3, 5 | Escape do React (sem `dangerouslySetInnerHTML`), Zod, Turnstile e `_headers` |
| RNF-09 | 3, 5, 9 | `FieldDescription` de nome público, IP com hash e exclusão após 30 dias |
| RNF-11 | todas | Skills do André, TS de ponta a ponta, `common/`, Biome, README |
| RNF-12 | 7 | Checklist em vários navegadores |

---

## 16. Próximos passos imediatos

1. **Esta semana:** mandar ao Marco o modelo de planilha e perguntar a P-13 (endereço, incluindo o nome `formatura-marco`) e a P-19 (data).
2. Criar as contas (Cloudflare e GitHub) e o repositório.
3. Começar a fase 1. **Antes de criar o projeto no Pages, confirmar o nome do endereço.**
