# Design — Área de Conteúdos, Seja Parceiro e SEO para IAs

**Data:** 2026-11-27
**Site:** CN Assessoria de Eventos (`site/`, Next.js 15, `output: 'export'`, deploy na Vercel)

---

## 1. Intenção

O site já tem uma base sólida de SEO clássico (metadata, canonical, JSON-LD de negócio local/FAQ/artigo/breadcrumb, sitemap, 8 páginas de cidade, 5 posts). O objetivo agora é:

1. **Ser encontrado e citado por IAs** (ChatGPT, Perplexity, Gemini, Google AI Overviews, Claude), além do Google tradicional.
2. **Uma área de conteúdos** que atenda o público inteiro do funil — curioso, quem está pesquisando e quem está com o evento "no gatilho" — e construa autoridade temática.
3. **Uma página "Quero ser fornecedor parceiro"** que capte fornecedores e entregue o contato à Camilli no WhatsApp, onde ela já conduz essa conversa e entende o fluxo do fornecedor.

## 2. Objetivos, não-objetivos, anti-objetivos

**Objetivos**
- `/conteudos/` substitui `/blog/` como hub, com categorias, estágio de funil, guias pilares, glossário e materiais para baixar.
- `/seja-parceiro/` com formulário que monta mensagem de WhatsApp.
- Camada de SEO para IA: `llms.txt`, robots explícito para bots de IA, página/schema da autora, padrão de artigo "citável".
- 5 artigos novos prontos, para revisão da Camilli.
- Nenhuma URL existente perde ranking (redirects 301).

**Não-objetivos**
- Backend, banco, CMS, painel, login.
- Lista pública de fornecedores parceiros (pode vir depois).
- Captura de e-mail/lead em troca de download.
- Google Business Profile, Search Console, domínio — continuam como pendências da Camilli no `SEO.md`.

**Anti-objetivos (falha mesmo que funcione)**
- **Inventar fatos sobre a CN**: nº de eventos, preços, depoimentos, avaliações, anos de carreira, nomes de clientes. A Camilli atua há pouco mais de um ano (texto atual de `/sobre/`) — o conteúdo não pode inflar isso. Qualquer dado da CN que não esteja no site vira marcador `[CAMILLI: ...]`.
- Schema `Review`/`AggregateRating` sem avaliações reais (viola diretrizes do Google).
- Conteúdo raso/genérico gerado em massa — prejudica o domínio inteiro.
- Quebrar URLs `/blog/*` sem redirect.
- Formulário de parceiro competir visualmente com o CTA de cliente.

## 3. Restrições

- Export estático: sem API routes, sem `redirects()` do `next.config` (não funcionam com `output: 'export'`). Redirects vão em **`vercel.json`**.
- `trailingSlash: true` — todas as URLs internas terminam em `/`.
- Manter stack atual: markdown + gray-matter + remark. Sem dependências novas, salvo necessidade clara.
- Reutilizar componentes e classes existentes (`pagehead`, `post-card`, `Reveal`, `CtaSection`, `JsonLd`, `pageMeta`, `breadcrumbSchema`, `faqSchema`, `articleSchema`).
- Português nos textos; código em inglês (nomes de variáveis/componentes), seguindo o que já existe.
- Sem framework de testes: validação é `npm run build` sem erros + checagem manual das páginas e do HTML gerado em `out/`.

## 4. O que foi decidido

### 4.1 `/seja-parceiro/` — Quero ser fornecedor parceiro
- **Conteúdo:** como a CN trabalha com fornecedores ("rede testada em evento real, não catálogo"), o que espera de um parceiro (pontualidade, comunicação, respeito ao cronograma), formulário.
- **Formulário (client component):** nome, empresa, categoria (select: Fotografia, Filmagem, Buffet, Decoração, Flores, Doces e bolo, Música/DJ/Banda, Espaço/Local, Beleza (make e cabelo), Convites/Papelaria, Iluminação/Estrutura, Outro), cidade/região atendida, Instagram ou portfólio (URL ou @), tempo de mercado, "como você trabalha" (textarea curta). Campos obrigatórios: nome, categoria, cidade, Instagram/portfólio.
- **Envio:** monta texto formatado e abre `https://wa.me/${site.phoneRaw}?text=...` em nova aba. Nada é armazenado. Mensagem começa com identificação clara ("Olá, Camilli! Sou fornecedor e quero ser parceiro da CN.") para ela distinguir de cliente.
- **Número:** o mesmo `site.phoneRaw`.
- **Navegação:** link no rodapé ("Seja parceiro") e item discreto no menu (texto, não botão). Não usa o estilo `btn--whats`.
- **SEO:** metadata própria (ex.: "Seja fornecedor parceiro da CN — Curitiba"), breadcrumb, entra no sitemap com prioridade baixa.

### 4.2 `/conteudos/` — hub de conteúdo
- **Migração:** `content/blog/` → `content/conteudos/`; rotas `/blog/` e `/blog/[slug]/` → `/conteudos/` e `/conteudos/[slug]/`. Os slugs dos 5 posts se mantêm.
- **Redirects 301** em `vercel.json`: `/blog/` → `/conteudos/` e `/blog/:slug/` → `/conteudos/:slug/`.
- **Frontmatter novo** (além dos campos atuais):
  - `stage`: `inspiracao` | `planejamento` | `decisao`
  - `eventType`: `casamento` | `15-anos` | `corporativo` | `destination` | `geral`
  - `pillar` (opcional, slug do guia pilar ao qual o artigo pertence) e `isPillar` (bool)
  - `faq` (opcional, lista `{ q, a }`) → renderizada no fim do artigo + `FAQPage` JSON-LD
  - `tldr` (opcional, 1–3 frases) → bloco "Resposta rápida" no topo
  - Campo `category` existente pode continuar como rótulo editorial livre.
- **Classificação dos 5 posts existentes:**
  - Cronograma hora a hora → planejamento / casamento
  - Cerimonial, parcial ou completa → decisão / casamento
  - Casar em Curitiba → planejamento / casamento (**pilar**)
  - Roteiro 15 anos → planejamento / 15-anos
  - 7 imprevistos → decisão / casamento
- **Páginas:**
  - `/conteudos/` — destaque, filtro por estágio ("Inspiração · Planejamento · Decisão") e por tipo de evento, lista de posts, links para glossário e materiais.
  - `/conteudos/tipo/[eventType]/` — listagens estáticas por tipo de evento (indexáveis).
  - `/conteudos/[slug]/` — artigo.
  - `/conteudos/glossario/` — termos com definição curta (2–4 frases), âncora por termo, schema `DefinedTermSet`. Conteúdo em arquivo de dados (ex.: `src/lib/glossary.ts`). ~15–20 termos.
  - `/conteudos/materiais/` — materiais para baixar/imprimir.
- **CTA por estágio** no fim do artigo: inspiração → Instagram; planejamento → material relacionado + WhatsApp; decisão → WhatsApp direto (CTA atual).
- **Guia pilar:** página de artigo marcada `isPillar` lista automaticamente os artigos com `pillar` = seu slug; cada artigo-satélite mostra link "Parte do guia: ...".

### 4.3 Padrão de artigo (SEO para IA)
- Bloco **"Resposta rápida"** (`tldr`) logo após o H1.
- Primeiros 2 parágrafos respondem diretamente a pergunta do título.
- Autor: "Camilli, cerimonialista da CN Assessoria", com link para `/sobre/`.
- Datas de publicação e **atualização visíveis**.
- Tabelas/listas onde houver comparação ou passo a passo.
- FAQ no fim (3–5 perguntas) com schema.
- Links internos: serviço relevante, página de cidade quando aplicável, glossário, guia pilar.
- `articleSchema` passa a incluir `author.url` (→ `/sobre/`), `about`/`keywords`, e `isPartOf` (site).

### 4.4 Camada de SEO para IA
- **`/llms.txt`** (arquivo estático em `public/` ou gerado no build): o que é a CN, quem é a Camilli, serviços, área atendida, contato, e lista de links principais (serviços, cidades, guias pilares, glossário). Formato do padrão llmstxt.org (markdown, H1, resumo em blockquote, seções de links). Gerado no build a partir de `site.ts`, `cities.ts` e posts, para não desatualizar.
- **`robots.ts`**: manter `*` liberado e adicionar regras explícitas `allow: '/'` para `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`.
- **Autora / E-E-A-T:** schema `Person` da Camilli (nome, `jobTitle: 'Cerimonialista'`, `worksFor` → business `@id`, `url` → `/sobre/`, `sameAs` → Instagram, `image`), emitido em `/sobre/` e referenciado pelo `@id` nos artigos e no `founder` do `localBusinessSchema`. Sem inventar formação/anos além do que já está no site.
- **Sitemap:** incluir `/conteudos/`, tipos, glossário, materiais, `/seja-parceiro/`; remover `/blog/`.
- **`SEO.md`**: atualizar seções 4, 6 e 7 (caminhos novos, como publicar com frontmatter novo, regra dos marcadores `[CAMILLI: ...]`).

### 4.5 Artigos novos (entregues prontos para revisão)
Os 5 briefs já definidos no `SEO.md` §6:
1. Quanto custa uma assessoria de casamento em 2026? (decisão / casamento) — faixas de preço **só como `[CAMILLI: ...]`**, pode citar fatores que influenciam preço.
2. Checklist de casamento em 12 meses (planejamento / casamento) — acompanha material imprimível.
3. Como escolher o espaço do casamento: 15 perguntas antes de assinar (planejamento / casamento, satélite do pilar Curitiba).
4. Casamento na chuva: plano B que não estraga a festa (planejamento / casamento, satélite do pilar Curitiba).
5. Destination wedding saindo de Curitiba (inspiração / destination).

Cada um: ≥1.200 palavras, padrão §4.3, voz em 1ª pessoa da Camilli (como os posts atuais), frontmatter com `draft: true`.
- **`draft: true`**: artigo não é gerado no build de produção nem entra no sitemap/llms.txt. A Camilli remove `draft` e os marcadores ao aprovar.
- **Revisão via preview da Vercel** (decisão do usuário): variável de ambiente `INCLUDE_DRAFTS=1` (configurada só no ambiente *Preview* da Vercel, e implícita em `npm run dev`) faz o build incluir rascunhos. Nesses builds:
  - rascunhos aparecem com faixa "Rascunho — em revisão" e marcadores `[CAMILLI: ...]` destacados visualmente;
  - páginas de rascunho têm `robots: noindex, nofollow`;
  - rascunhos nunca entram em sitemap nem `llms.txt`, mesmo com a flag.
  - O builder documenta no `README.md` como gerar o link de preview (deploy de branch/preview) para enviar à Camilli.

### 4.6 Materiais para baixar
- Formato: **páginas HTML imprimíveis** com CSS de impressão (`@media print`), botão "Imprimir / salvar PDF". Sem gerar PDF no build, sem dependência nova.
- Primeiro lote: Checklist de casamento 12 meses; Modelo de cronograma hora a hora (do post existente).
- Rotas: `/conteudos/materiais/[slug]/`.

### 4.7 Hospedagem e revisão (decisões complementares)
- **Hospedagem confirmada: Vercel** (decisão do usuário). Criar `vercel.json` na raiz de `site/`. Os comentários de `README.md`/`next.config.mjs` que citam outros hosts continuam válidos como alternativa, mas os redirects ficam só no `vercel.json`. Mesmo que o site ainda não esteja indexado, os redirects são mantidos — custo baixo, protege links já compartilhados.
- **Escopo do portão de revisão** *(decisão do construtor)*:
  - Os 5 artigos novos e o material "Checklist 12 meses" → `draft: true`. O material só é publicado junto com o artigo dele (o material tem campo `draft` próprio e a listagem só mostra materiais publicados).
  - Glossário e "Modelo de cronograma" → publicados direto: são definições genéricas da profissão, sem fatos da CN. O modelo de cronograma reaproveita o post já publicado.
  - Posts já publicados → recebem `tldr` e `faq` derivados **apenas do texto que já existe neles**, sem afirmações novas.

## 5. O que fica a critério de quem constrói
- Layout visual exato das novas páginas, dentro do estilo atual.
- Se os filtros de `/conteudos/` são client-side (JS) ou só links para páginas estáticas por tipo — desde que todo conteúdo seja acessível sem JS.
- Lista final de termos do glossário.
- Implementação do gerador do `llms.txt` (route handler estático `force-static` ou script de build).
- Ordem de execução.

## 6. Pendências que dependem da Camilli (não bloqueiam a construção)
- Revisar os 5 artigos e preencher marcadores `[CAMILLI: ...]`.
- Domínio definitivo (`site.url`) — `llms.txt`, sitemap e schemas já leem dali.
- Depoimentos reais com autorização → só então avaliar schema de review.
