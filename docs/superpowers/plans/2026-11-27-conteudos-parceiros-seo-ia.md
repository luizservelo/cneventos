# Conteúdos, Seja Parceiro e SEO para IAs — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar `/blog/` no hub `/conteudos/`, criar `/seja-parceiro/`, adicionar camada de SEO para IA e entregar 5 artigos-rascunho revisáveis via preview da Vercel.

**Architecture:** Site Next.js 15 com `output: 'export'`. Conteúdo segue em markdown (gray-matter + remark), com frontmatter ampliado e flag de rascunho controlada por `INCLUDE_DRAFTS`. Dados estruturados (glossário, materiais) em módulos TS em `src/lib/`. Redirects 301 em `vercel.json`. Verificação via script Node sem dependências que inspeciona o HTML gerado em `out/`.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, gray-matter, remark/remark-gfm/remark-html, framer-motion. Node 24.

**Spec:** `docs/superpowers/specs/2026-11-27-conteudos-parceiros-seo-ia-design.md`

## Global Constraints

- Sem dependências novas no `package.json`.
- `trailingSlash: true`: todo link interno termina em `/`.
- Código em inglês (identificadores); textos visíveis em português.
- Nunca inventar fatos da CN (nº de eventos, preços, depoimentos, anos de carreira, clientes). Dado ausente → marcador literal `[CAMILLI: <o que confirmar>]`.
- Nenhum schema `Review`/`AggregateRating`.
- Reutilizar `pageMeta`, `breadcrumbSchema`, `faqSchema`, `articleSchema`, `JsonLd`, `Reveal`, `CtaSection`, `WhatsAppButton` e classes CSS existentes (`pagehead`, `breadcrumb`, `post-card`, `post-grid`, `prose`, `article`, `section`, `section--tint`).
- Rascunhos: excluídos sem `INCLUDE_DRAFTS=1`; com a flag, renderizados com `noindex, nofollow`; **nunca** em sitemap nem `llms.txt`.
- `npm run dev` inclui rascunhos (equivale a `INCLUDE_DRAFTS=1`).
- Não há framework de testes. "Teste" = asserção em `scripts/check-build.mjs` rodando contra `out/` após `npm run build`.
- Commits: só se o usuário tiver autorizado commits na execução; caso contrário, pular os passos de commit e deixar as mudanças no working tree.

## Review Focus

1. **Build de produção vazando rascunho**: com `INCLUDE_DRAFTS` ausente, nenhum HTML de rascunho, nenhum `[CAMILLI:` e nenhuma URL de rascunho em `sitemap.xml`/`llms.txt`. Coberto em Task 1 e Task 7.
2. **Link interno quebrado para `/blog/`** depois da migração (Header, Footer, cards, posts em markdown com links `/blog/...`). Coberto em Task 2 (check: nenhum `href="/blog` em `out/`).
3. **Formulário de parceiro com caracteres especiais/quebras de linha** (acentos, `&`, `#`, emojis) gerando link `wa.me` corrompido. Coberto em Task 6 (função pura `buildPartnerMessage` + check de encoding).
4. **Preview com flag publica rascunho indexável**: build com `INCLUDE_DRAFTS=1` deve ter `noindex` em toda página de rascunho. Coberto em Task 3.
5. **Material vinculado a artigo-rascunho publicado antes do artigo**: `checklist-casamento-12-meses` não pode existir em `out/` de produção enquanto o artigo for rascunho. Coberto em Task 5.

---

## File Structure

| Arquivo | Responsabilidade |
|---|---|
| `scripts/check-build.mjs` (novo) | Asserções sobre `out/`. Modo via `CHECK_MODE=prod\|preview`. |
| `content/conteudos/*.md` (movido de `content/blog/`) | Artigos. |
| `src/lib/posts.ts` (modificado) | Leitura, frontmatter novo, filtro de rascunho, marcadores. |
| `src/lib/drafts.ts` (novo) | `includeDrafts(): boolean`. |
| `src/lib/taxonomy.ts` (novo) | Estágios e tipos de evento (rótulos, slugs, CTA). |
| `src/lib/glossary.ts` (novo) | Termos do glossário. |
| `src/lib/materials.ts` (novo) | Metadados dos materiais imprimíveis. |
| `src/lib/partner.ts` (novo) | Categorias de fornecedor + `buildPartnerMessage`. |
| `src/lib/seo.ts` (modificado) | `personSchema`, `articleSchema` ampliado, `definedTermSetSchema`. |
| `src/components/PostCard.tsx` (novo) | Card reutilizado em listagens. |
| `src/components/ArticleFaq.tsx` (novo) | FAQ de fim de artigo. |
| `src/components/StageCta.tsx` (novo) | CTA por estágio. |
| `src/components/PartnerForm.tsx` (novo, client) | Formulário → WhatsApp. |
| `src/app/conteudos/page.tsx` | Hub. |
| `src/app/conteudos/[slug]/page.tsx` | Artigo. |
| `src/app/conteudos/tipo/[tipo]/page.tsx` | Listagem por tipo. |
| `src/app/conteudos/glossario/page.tsx` | Glossário. |
| `src/app/conteudos/materiais/page.tsx` e `[slug]/page.tsx` | Materiais. |
| `src/app/seja-parceiro/page.tsx` | Página de parceiro. |
| `src/app/llms.txt/route.ts` | `llms.txt` gerado (`force-static`). |
| `src/app/blog/**` (removido) | — |
| `vercel.json` (novo) | Redirects 301. |
| `src/app/robots.ts`, `sitemap.ts`, `sobre/page.tsx`, `components/Header.tsx`, `Footer.tsx` (modificados) | |
| `package.json` (modificado) | scripts `check`, `build:preview`. |

---

### Task 1: Modelo de conteúdo, rascunhos e script de verificação

**Files:**
- Create: `scripts/check-build.mjs`, `src/lib/drafts.ts`, `src/lib/taxonomy.ts`
- Move: `content/blog/*.md` → `content/conteudos/*.md` (`git mv`)
- Modify: `src/lib/posts.ts`, `package.json`

**Interfaces:**
- Produces:
  - `includeDrafts(): boolean` — `true` se `process.env.INCLUDE_DRAFTS === '1'` ou `process.env.NODE_ENV === 'development'`.
  - `type Stage = 'inspiracao' | 'planejamento' | 'decisao'`; `type EventType = 'casamento' | '15-anos' | 'corporativo' | 'destination' | 'geral'`.
  - `STAGES: { slug: Stage; label: string; description: string }[]` — rótulos `Inspiração`, `Planejamento`, `Decisão`.
  - `EVENT_TYPES: { slug: EventType; label: string; description: string }[]` — rótulos `Casamento`, `15 anos`, `Corporativo`, `Destination wedding`, `Geral`.
  - `PostMeta` ganha: `stage: Stage` (default `'planejamento'`), `eventType: EventType` (default `'geral'`), `pillar?: string`, `isPillar: boolean`, `tldr?: string`, `faq: { q: string; a: string }[]` (default `[]`), `draft: boolean`.
  - `getAllPosts(opts?: { includeDrafts?: boolean }): PostMeta[]` — default de `includeDrafts` = `includeDrafts()`.
  - `getPublishedPosts(): PostMeta[]` — sempre sem rascunhos (para sitemap/llms.txt).
  - `getPost(slug)` retorna `null` para rascunho quando `includeDrafts()` é falso.
  - `getPillarChildren(pillarSlug: string): PostMeta[]`, `getPostsByEventType(t: EventType): PostMeta[]`.
  - No HTML do post, quando `includeDrafts()` é verdadeiro, `[CAMILLI: ...]` vira `<mark class="todo-camilli">[CAMILLI: ...]</mark>`.
  - `package.json` scripts: `"check": "node scripts/check-build.mjs"`, `"build:preview": "INCLUDE_DRAFTS=1 next build"`.
  - `scripts/check-build.mjs`: lê `CHECK_MODE` (`prod` default, ou `preview`), percorre `out/`, acumula falhas e sai com código 1 listando-as. Exporta helpers internos `readOut(path)`, `exists(path)`, `allHtml()`. Cada task acrescenta asserções num bloco nomeado (`// Task N`).

- [ ] **Step 1: Criar `scripts/check-build.mjs` com as asserções da Task 1**

```js
// Task 1
// prod: nenhum HTML em out/ contém '[CAMILLI:' nem 'todo-camilli'
// prod e preview: out/conteudos/<cada slug dos 5 posts existentes>/index.html existe
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npm run build && npm run check`
Expected: FAIL listando `out/conteudos/cronograma-de-casamento-modelo-hora-a-hora/index.html` ausente (rotas ainda são `/blog/`).

- [ ] **Step 3: Mover conteúdo, criar `drafts.ts`, `taxonomy.ts` e ampliar `posts.ts`**

`POSTS_DIR` → `content/conteudos`. Validar `stage`/`eventType` contra os valores de `taxonomy.ts`; valor inválido lança erro com o nome do arquivo (falha o build).

- [ ] **Step 4: Renomear temporariamente a rota** `src/app/blog` → `src/app/conteudos` (`git mv`) só para o build passar; o conteúdo das páginas é refeito na Task 2.

- [ ] **Step 5: Rodar e ver passar**

Run: `npm run build && npm run check`
Expected: `check-build: OK`

- [ ] **Step 6: Commit** — `feat: content model with stage, event type and drafts`

---

### Task 2: Rotas do hub, redirects e links internos

**Files:**
- Create: `src/app/conteudos/tipo/[tipo]/page.tsx`, `src/components/PostCard.tsx`, `vercel.json`
- Modify: `src/app/conteudos/page.tsx`, `src/app/conteudos/[slug]/page.tsx` (só caminhos/breadcrumb nesta task), `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/sitemap.ts`, qualquer `content/conteudos/*.md` com link `/blog/`

**Interfaces:**
- Consumes: `getAllPosts`, `getPostsByEventType`, `STAGES`, `EVENT_TYPES` (Task 1).
- Produces: `<PostCard post={PostMeta} featured?: boolean />` (extrai o markup de card atual de `blog/page.tsx`, linka para `/conteudos/${slug}/`).

- [ ] **Step 1: Asserções da Task 2 em `check-build.mjs`**

```js
// Task 2
// nenhum HTML em out/ contém 'href="/blog' 
// out/blog/ não existe
// out/conteudos/index.html existe e contém 'Inspiração', 'Planejamento', 'Decisão'
// para cada EVENT_TYPE com ao menos 1 post publicado: out/conteudos/tipo/<slug>/index.html existe
// sitemap.xml contém '/conteudos/' e não contém '/blog/'
// vercel.json parseia e tem redirects { source: '/blog', destination: '/conteudos/', permanent: true }
//   e { source: '/blog/:slug*', destination: '/conteudos/:slug*', permanent: true }
// Header (out/index.html) contém link '/conteudos/' com texto 'Conteúdos'
```

- [ ] **Step 2: Rodar e ver falhar** — `npm run build && npm run check` → FAIL em `href="/blog`.

- [ ] **Step 3: Implementar**
  - Hub `/conteudos/`: título "Conteúdos", destaque (post `featured` ou o mais recente), três blocos por estágio com seus posts (renderizados estaticamente, sem JS de filtro), lista de links para `/conteudos/tipo/*/`, `/conteudos/glossario/`, `/conteudos/materiais/`. JSON-LD `CollectionPage` + breadcrumb. Remover o schema `Blog` antigo.
  - `/conteudos/tipo/[tipo]/`: `generateStaticParams` só para tipos com ≥1 post; título `Conteúdos sobre {label}`; breadcrumb Início / Conteúdos / {label}.
  - Header: item `Blog` → `Conteúdos` (`/conteudos/`). Footer: `Blog` → `Conteúdos`.
  - Sitemap: troca `/blog/` por `/conteudos/`, adiciona tipos; posts via `getPublishedPosts()`.
  - `vercel.json`: `{ "redirects": [ ...os dois acima ] }`. Também `"trailingSlash": true`.

- [ ] **Step 4: Rodar e ver passar** — `check-build: OK`.

- [ ] **Step 5: Commit** — `feat: conteudos hub, event type pages and blog redirects`

---

### Task 3: Template de artigo citável, autora e rascunho em preview

**Files:**
- Create: `src/components/ArticleFaq.tsx`, `src/components/StageCta.tsx`
- Modify: `src/app/conteudos/[slug]/page.tsx`, `src/lib/seo.ts`, `src/app/sobre/page.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes: `PostMeta` ampliado, `getPillarChildren`, `includeDrafts` (Task 1).
- Produces:
  - `personSchema()` — `{ '@type': 'Person', '@id': `${site.url}/#camilli`, name: site.owner, jobTitle: 'Cerimonialista', worksFor: { '@id': `${site.url}/#business` }, url: absoluteUrl('/sobre/'), image: absoluteUrl('/images/quem-sou-eu.jpg'), sameAs: [site.instagram] }`.
  - `localBusinessSchema().founder` → `{ '@id': `${site.url}/#camilli` }`.
  - `articleSchema(post)` → `author: { '@type': 'Person', '@id': '…/#camilli', name, url: absoluteUrl('/sobre/') }`, `keywords: post.keywords.join(', ')`, `isPartOf: { '@id': `${site.url}/#website` }`, `mainEntityOfPage` em `/conteudos/${slug}/`.
  - `<ArticleFaq faq={{q,a}[]} />` — `<h2>Perguntas frequentes</h2>` + `<details>` por item.
  - `<StageCta stage={Stage} postTitle={string} />` — `inspiracao`: link Instagram (`site.instagram`) + WhatsApp secundário; `planejamento`: link `/conteudos/materiais/` + WhatsApp; `decisao`: só WhatsApp (copy do aside atual).

- [ ] **Step 1: Criar fixture de rascunho** `content/conteudos/_fixture-rascunho.md` (`draft: true`, `stage: decisao`, um `[CAMILLI: teste]`, `tldr`, 1 item de `faq`). Removida na Task 8.

- [ ] **Step 2: Asserções da Task 3**

```js
// Task 3 (ambos os modos)
// out/sobre/index.html contém '"@type":"Person"' e '#camilli'
// cada out/conteudos/<slug>/index.html publicado contém 'href="/sobre/"' e 'Atualizado em' ou 'Publicado em'
// post com faq: contém '"@type":"FAQPage"' e 'Perguntas frequentes'
// post com tldr: contém 'Resposta rápida'
// prod: out/conteudos/_fixture-rascunho/ não existe
// preview: out/conteudos/_fixture-rascunho/index.html existe, contém 'noindex' e 'Rascunho — em revisão' e '<mark class="todo-camilli">'
```

- [ ] **Step 3: Rodar e ver falhar** — `npm run build && npm run check` e `npm run build:preview && CHECK_MODE=preview npm run check` → ambos FAIL.

- [ ] **Step 4: Implementar o template**
  Ordem na página: H1 → linha de autoria (`Camilli, cerimonialista da CN Assessoria` com link `/sobre/` · `Publicado em {data}` · `Atualizado em {updated}` quando houver · leitura) → bloco "Resposta rápida" (`tldr`) → capa → prose → (se `isPillar`) lista "Neste guia" com `getPillarChildren` → (se `pillar`) "Parte do guia: {título}" no topo do prose → `ArticleFaq` → `StageCta` → relacionados com `PostCard`. `generateMetadata` adiciona `robots: { index: false, follow: false }` para `draft`. Faixa de rascunho no topo quando `draft`. CSS: `.todo-camilli` (fundo amarelo, texto escuro), `.draft-banner`, `.tldr`.

- [ ] **Step 5: Rodar e ver passar** — ambos os modos `check-build: OK`.

- [ ] **Step 6: Commit** — `feat: citable article template, author schema and draft preview`

---

### Task 4: Glossário

**Files:**
- Create: `src/lib/glossary.ts`, `src/app/conteudos/glossario/page.tsx`
- Modify: `src/lib/seo.ts`, `src/app/sitemap.ts`

**Interfaces:**
- Produces: `type GlossaryTerm = { slug: string; term: string; definition: string; related?: string }` (`related` = path interno); `GLOSSARY: GlossaryTerm[]` ordenado alfabeticamente; `definedTermSetSchema(terms)` → `DefinedTermSet` com `hasDefinedTerm` (`DefinedTerm` com `name`, `description`, `url` com âncora `#slug`).

- [ ] **Step 1: Asserções**

```js
// Task 4
// out/conteudos/glossario/index.html existe, contém '"@type":"DefinedTermSet"'
// contém id="cerimonial", id="assessoria-parcial", id="assessoria-completa", id="plano-b", id="cronograma", id="visita-tecnica"
// sitemap.xml contém '/conteudos/glossario/'
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Escrever 15–20 termos** (incluindo os 6 acima) com definição de 2–4 frases, genérica da profissão, sem afirmações sobre a CN. Página: índice de letras + `<dl>` com `id` por termo; `related` vira link "Saiba mais".

- [ ] **Step 4: Rodar e ver passar.**

- [ ] **Step 5: Commit** — `feat: glossary page with DefinedTermSet`

---

### Task 5: Materiais imprimíveis

**Files:**
- Create: `src/lib/materials.ts`, `src/app/conteudos/materiais/page.tsx`, `src/app/conteudos/materiais/[slug]/page.tsx`, `src/components/PrintButton.tsx` (client)
- Modify: `src/app/globals.css` (`@media print`), `src/app/sitemap.ts`

**Interfaces:**
- Consumes: `includeDrafts`, `getAllPosts` (Task 1).
- Produces: `type Material = { slug: string; title: string; description: string; relatedPost: string; draft: boolean; sections: { heading: string; items: string[] }[] }`; `getMaterials(): Material[]` — exclui um material se `draft` for verdadeiro **ou** se `relatedPost` for rascunho, salvo quando `includeDrafts()`; materiais de rascunho recebem `noindex`.
- Materiais: `modelo-cronograma-casamento` (`draft: false`, `relatedPost: 'cronograma-de-casamento-modelo-hora-a-hora'`, itens tirados do post existente) e `checklist-casamento-12-meses` (`draft: true`, `relatedPost: 'checklist-casamento-12-meses'`; conteúdo escrito na Task 8).

- [ ] **Step 1: Asserções**

```js
// Task 5
// out/conteudos/materiais/index.html existe
// out/conteudos/materiais/modelo-cronograma-casamento/index.html existe, contém 'Imprimir'
// prod: out/conteudos/materiais/checklist-casamento-12-meses/ não existe e materiais/index.html não o menciona
// preview: existe e contém 'noindex'
// globals.css contém '@media print'
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Implementar.** Página de material: título, checkboxes visuais (`☐`), `PrintButton` (`window.print()`, texto "Imprimir / salvar PDF"). `@media print`: oculta header, footer, WhatsAppFloat, botões; fundo branco; quebra de página por seção. Na Task 5 o checklist pode ter `sections` provisórias; a Task 8 escreve o conteúdo final.

- [ ] **Step 4: Rodar e ver passar** (ambos os modos).

- [ ] **Step 5: Commit** — `feat: printable materials`

---

### Task 6: Página Seja Parceiro

**Files:**
- Create: `src/lib/partner.ts`, `src/components/PartnerForm.tsx`, `src/app/seja-parceiro/page.tsx`
- Modify: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/sitemap.ts`, `scripts/check-build.mjs`

**Interfaces:**
- Produces:
  - `PARTNER_CATEGORIES` — exatamente: `Fotografia`, `Filmagem`, `Buffet`, `Decoração`, `Flores`, `Doces e bolo`, `Música / DJ / Banda`, `Espaço / Local`, `Beleza (make e cabelo)`, `Convites / Papelaria`, `Iluminação / Estrutura`, `Outro`.
  - `type PartnerInput = { name: string; company?: string; category: string; city: string; portfolio: string; yearsInMarket?: string; howYouWork?: string }`.
  - `buildPartnerMessage(input: PartnerInput): string` — começa com `Olá, Camilli! Sou fornecedor e quero ser parceiro da CN.`, depois uma linha por campo preenchido (`*Nome:* …`, `*Empresa:* …`, `*Categoria:* …`, `*Cidade/região:* …`, `*Instagram/portfólio:* …`, `*Tempo de mercado:* …`, `*Como trabalho:* …`), campos vazios omitidos, valores com `trim()`.
  - `partnerWhatsappLink(input: PartnerInput, phoneRaw: string): string` — `https://wa.me/${phoneRaw}?text=${encodeURIComponent(buildPartnerMessage(input))}`. O componente passa `site.phoneRaw`.
  - `partner.ts` **não importa nada** (mantém-se puro para rodar no Node sem resolver aliases).

- [ ] **Step 1: Teste da função pura** em `scripts/check-partner.mjs` rodando com `node --experimental-strip-types` (Node 24), com `import { buildPartnerMessage, partnerWhatsappLink } from '../src/lib/partner.ts'`:

```js
const msg = buildPartnerMessage({ name: ' Ana & Cia ', category: 'Flores', city: 'Curitiba', portfolio: '@ana#flores', howYouWork: 'Linha 1\nLinha 2 🌸' });
assert(msg.startsWith('Olá, Camilli! Sou fornecedor e quero ser parceiro da CN.'));
assert(msg.includes('*Nome:* Ana & Cia'));
assert(!msg.includes('*Empresa:*'));
const url = partnerWhatsappLink({ ... mesmo input }, '5541997554452');
assert(url.startsWith('https://wa.me/5541997554452?text='));
assert(decodeURIComponent(url.split('text=')[1]) === msg);
```

Adicionar ao `package.json`: `"check": "node --experimental-strip-types scripts/check-partner.mjs && node scripts/check-build.mjs"`.

- [ ] **Step 2: Asserções de build**

```js
// Task 6
// out/seja-parceiro/index.html existe, contém '<form', 'Fotografia', 'Iluminação / Estrutura'
// out/index.html (footer) contém href="/seja-parceiro/"
// sitemap.xml contém '/seja-parceiro/'
```

- [ ] **Step 3: Rodar e ver falhar.**

- [ ] **Step 4: Implementar.** Página: pagehead "Seja fornecedor parceiro", seção "Como a CN trabalha com fornecedores" (rede testada em evento real, não catálogo), "O que esperamos de um parceiro" (pontualidade, comunicação, respeito ao cronograma), formulário. Obrigatórios: `name`, `category`, `city`, `portfolio` (atributo `required`). Submit: `preventDefault`, `window.open(partnerWhatsappLink(data), '_blank', 'noopener')`. Botão com classe `btn` comum (não `btn--whats`). Header: link texto "Seja parceiro" no fim do `nav` (desktop e mobile), sem estilo de botão. Footer: item na lista Navegação. Metadata: título `Seja fornecedor parceiro da CN Assessoria — Curitiba`. Sitemap priority 0.4.

- [ ] **Step 5: Rodar e ver passar.**

- [ ] **Step 6: Commit** — `feat: partner supplier page with WhatsApp handoff`

---

### Task 7: llms.txt e robots para IAs

**Files:**
- Create: `src/app/llms.txt/route.ts`
- Modify: `src/app/robots.ts`, `src/lib/seo.ts` (schema `WebSite` com `@id` `#website`, emitido no layout), `src/app/layout.tsx`

**Interfaces:**
- Consumes: `site`, `cities`, `getPublishedPosts`, `GLOSSARY`, `getMaterials` (sem rascunhos).
- Produces: `GET()` com `export const dynamic = 'force-static'`, `Content-Type: text/plain; charset=utf-8`.

- [ ] **Step 1: Asserções**

```js
// Task 7 (ambos os modos)
// out/llms.txt existe, começa com '# CN Assessoria de Eventos', contém linha iniciada por '> '
// contém '## Serviços', '## Onde atendemos', '## Conteúdos', '## Contato'
// contém absoluteUrl de /servicos/, /sobre/, /conteudos/glossario/, cada cidade e cada post publicado
// NÃO contém '_fixture-rascunho' nem 'checklist-casamento-12-meses' enquanto rascunho (também em preview)
// robots.txt contém 'User-agent: GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot' e 'Sitemap:'
// preview: sitemap.xml NÃO contém '_fixture-rascunho'
// out/index.html contém '"@type":"WebSite"'
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Implementar** no formato llmstxt.org: `# {site.name}`, `> {site.description}`, parágrafo com quem é a Camilli (só fatos do `/sobre/`), área atendida, e seções com `- [Título](url): descrição`. robots: regra `*` + uma regra `allow: '/'` por bot.

- [ ] **Step 4: Rodar e ver passar** (ambos os modos).

- [ ] **Step 5: Commit** — `feat: llms.txt, AI crawler rules and WebSite schema`

---

### Task 8: Frontmatter dos posts existentes + 5 artigos-rascunho + checklist

**Files:**
- Modify: os 5 `content/conteudos/*.md` existentes, `src/lib/materials.ts` (seções do checklist)
- Create: `content/conteudos/quanto-custa-assessoria-de-casamento.md`, `checklist-casamento-12-meses.md`, `como-escolher-espaco-casamento.md`, `casamento-na-chuva-plano-b.md`, `destination-wedding-saindo-de-curitiba.md`
- Delete: `content/conteudos/_fixture-rascunho.md`; remover asserções que dependiam dela, mantendo as equivalentes apontadas para um dos artigos novos (`quanto-custa-assessoria-de-casamento`)

**Classificação (spec §4.2 e §4.5):**

| slug | stage | eventType | pillar / isPillar | draft |
|---|---|---|---|---|
| cronograma-de-casamento-modelo-hora-a-hora | planejamento | casamento | — | false |
| cerimonial-assessoria-parcial-ou-completa | decisao | casamento | — | false |
| casar-em-curitiba-guia-completo | planejamento | casamento | isPillar | false |
| roteiro-festa-de-15-anos | planejamento | 15-anos | — | false |
| imprevistos-que-atrasam-o-casamento | decisao | casamento | — | false |
| quanto-custa-assessoria-de-casamento | decisao | casamento | — | true |
| checklist-casamento-12-meses | planejamento | casamento | — | true |
| como-escolher-espaco-casamento | planejamento | casamento | pillar: casar-em-curitiba-guia-completo | true |
| casamento-na-chuva-plano-b | planejamento | casamento | pillar: casar-em-curitiba-guia-completo | true |
| destination-wedding-saindo-de-curitiba | inspiracao | destination | — | true |

- [ ] **Step 1: Asserções**

```js
// Task 8
// prod: cada post existente contém 'Resposta rápida' e '"@type":"FAQPage"'
// prod: out/conteudos/casar-em-curitiba-guia-completo/ NÃO lista filhos (são rascunhos) — nenhum link para rascunho em HTML de produção
// preview: casar-em-curitiba-guia-completo contém links para os 2 filhos
// preview: cada artigo novo existe, tem noindex, e o corpo tem >= 1200 palavras (contar palavras do .md sem frontmatter, direto no script)
// prod: nenhum link para slug de rascunho em nenhum HTML
// arquivo _fixture-rascunho.md não existe
```

- [ ] **Step 2: Rodar e ver falhar.**

- [ ] **Step 3: Frontmatter dos 5 existentes** — `stage`, `eventType`, `isPillar`, `tldr` (1–3 frases) e `faq` (3–5 itens), derivados **só** do texto já presente em cada post. Trocar links `/blog/` remanescentes.

- [ ] **Step 4: Escrever os 5 artigos** seguindo os briefs do `SEO.md` §6 e o padrão da spec §4.3: 1ª pessoa da Camilli, ≥1.200 palavras, resposta direta nos 2 primeiros parágrafos, `tldr`, 3–5 `faq`, tabela/lista onde houver comparação, links internos (`/servicos/`, cidade quando aplicável, `/conteudos/glossario/#<termo>`, pilar). Em "Quanto custa": faixas de preço só como `[CAMILLI: faixa de preço do cerimonial do dia]` etc.; pode explicar fatores de preço. Nenhum número de eventos, depoimento ou tempo de carreira. Capas: reutilizar imagens de `public/images/`.

- [ ] **Step 5: Conteúdo final do checklist** em `materials.ts` (12 meses → dia seguinte), alinhado ao artigo.

- [ ] **Step 6: Rodar e ver passar** (ambos os modos).

- [ ] **Step 7: Commit** — `content: retrofit existing posts and add 5 draft articles`

---

### Task 9: Documentação

**Files:**
- Modify: `SEO.md` (§4 implementado, §6 calendário com status "rascunho em revisão", §7 como publicar), `README.md` (estrutura, frontmatter, rascunho e preview)

- [ ] **Step 1: Atualizar `README.md`** — estrutura nova; tabela de frontmatter (`stage`, `eventType`, `pillar`, `isPillar`, `tldr`, `faq`, `draft`); seção "Revisão de rascunhos": na Vercel, Settings → Environment Variables → `INCLUDE_DRAFTS=1` só em *Preview*; cada push numa branch ≠ produção gera link de preview para enviar à Camilli; aprovar = remover `draft: true` e todos os `[CAMILLI: ...]`.

- [ ] **Step 2: Atualizar `SEO.md`** — caminhos `/conteudos/`, SEO para IA (llms.txt, robots, Person), regra dos marcadores, remover "PDF em troca do WhatsApp".

- [ ] **Step 3: Verificação final**

Run: `npm run build && npm run check && npm run build:preview && CHECK_MODE=preview npm run check && npm run build`
Expected: três `OK`; último build deixa `out/` em modo produção.

- [ ] **Step 4: Commit** — `docs: content hub, drafts preview and AI SEO`
