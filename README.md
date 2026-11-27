# CN Assessoria de Eventos — site

Site institucional + área de conteúdos, Next.js 15 (App Router) com **export estático**. Sem backend, sem banco, sem custo de servidor.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/ pronta para deploy (sem rascunhos)
npm run build:preview  # inclui rascunhos (noindex) para revisão
npm run check    # verifica o out/ gerado (rode depois do build)
```

`npm run build` produz `out/` — HTML puro. Sobe em Vercel, Netlify, Cloudflare Pages, GitHub Pages ou qualquer hospedagem de arquivo estático.

## Estrutura

```
content/conteudos/*.md         artigos (markdown + frontmatter)
public/images/                 fotos
src/app/                       rotas
  page.tsx                     home
  sobre/ servicos/ contato/    páginas institucionais
  seja-parceiro/               formulário de fornecedor → WhatsApp
  conteudos/                   hub, [slug], tipo/[tipo], glossario, materiais
  assessoria-de-eventos/       [cidade] — landing pages de SEO local
  sitemap.ts robots.ts         gerados no build
  llms.txt/route.ts            /llms.txt para IAs, gerado no build
src/components/                Header, Footer, PostCard, StageCta, PartnerForm...
src/lib/
  site.ts                      ⚙️ configuração central (domínio, telefone, redes)
  cities.ts                    cidades atendidas → geram as landing pages
  posts.ts                     leitura dos markdown + rascunhos
  taxonomy.ts                  estágios (inspiração/planejamento/decisão) e tipos de evento
  glossary.ts                  termos do glossário
  materials.ts                 materiais para imprimir
  partner.ts                   mensagem do formulário Seja parceiro
  seo.ts                       metadata + JSON-LD
scripts/check-build.mjs        verificação do out/ (não há framework de testes)
vercel.json                    redirects 301 de /blog/* → /conteudos/*
SEO.md                         plano de SEO completo e calendário editorial
```

## Trocar informações

| O quê | Onde |
| --- | --- |
| Domínio, telefone, Instagram, e-mail | `src/lib/site.ts` |
| Cidades atendidas | `src/lib/cities.ts` |
| Serviços e FAQ | `src/components/Sections.tsx` |
| Artigos | `content/conteudos/*.md` |
| Glossário | `src/lib/glossary.ts` |
| Materiais para imprimir | `src/lib/materials.ts` |
| Categorias de fornecedor | `src/lib/partner.ts` |

**Domínio:** ao registrar, troque `url` em `src/lib/site.ts`. Canonical, sitemap, Open Graph e JSON-LD se ajustam sozinhos.

## WhatsApp

Número em `site.phoneRaw`. Os botões estão em:

- header (desktop e menu mobile)
- hero da home
- todos os blocos de CTA
- rodapé
- página de contato — 4 atalhos com mensagem pronta por intenção
- fim de cada artigo (CTA muda conforme o estágio do leitor)
- formulário Seja parceiro (mensagem de fornecedor, identificada como tal)
- **botão flutuante**, aparece após 320px de scroll

Todo botão carrega `data-cta="whatsapp*"` para rastrear conversão no GA4.

## Publicar um artigo

1. Criar `content/conteudos/meu-artigo.md`
2. Copiar o frontmatter de um artigo existente e preencher:

| Campo | Obrigatório | Valores |
| --- | --- | --- |
| `title`, `description`, `date`, `cover`, `coverAlt`, `keywords` | sim | — |
| `stage` | sim | `inspiracao` · `planejamento` · `decisao` |
| `eventType` | sim | `casamento` · `15-anos` · `corporativo` · `destination` · `geral` |
| `tldr` | recomendado | 1–3 frases: a "Resposta rápida" do topo (é o que as IAs citam) |
| `faq` | recomendado | lista de `q` / `a` — vira FAQ no fim + schema FAQPage |
| `updated` | quando revisar | data `AAAA-MM-DD`, aparece como "Atualizado em" |
| `isPillar` | opcional | `true` para guia pilar (lista os artigos filhos) |
| `pillar` | opcional | slug do guia pilar ao qual o artigo pertence |
| `draft` | opcional | `true` = rascunho (fora do site publicado) |

3. `npm run build && npm run check`

Stage/eventType inválido quebra o build de propósito.

## Revisão de rascunhos (preview na Vercel)

Artigos com `draft: true` **não** entram no site publicado, no sitemap nem no `llms.txt`.

Para a Camilli revisar pelo celular:

1. Na Vercel: **Settings → Environment Variables** → `INCLUDE_DRAFTS` = `1`, marcado **só em Preview** (nunca em Production).
2. Faça push em qualquer branch diferente da de produção. A Vercel gera um link de preview (aparece no painel e no PR).
3. Envie o link. No preview, rascunhos aparecem com faixa amarela "Rascunho — em revisão", marcadores `[CAMILLI: ...]` destacados e `noindex`.
4. Para aprovar: preencher/remover todos os `[CAMILLI: ...]`, apagar a linha `draft: true` e fazer merge. Rode `npm run build && npm run check` antes do merge: a verificação acusa qualquer marcador `[CAMILLI:` que tenha sobrado em página publicada.

Dá para publicar um artigo de cada vez: no site publicado, links para artigos ainda em rascunho viram texto simples (sem 404) e voltam a ser link quando o outro artigo for publicado. O material para imprimir de um artigo (ex.: checklist de 12 meses) é publicado automaticamente junto com ele.

Localmente, `npm run dev` já mostra os rascunhos.

## Animações

`framer-motion` via componente `<Reveal>` (`src/components/Reveal.tsx`): entrada escalonada ao rolar, direções `up | left | right | zoom`. Ken Burns no hero, hover nas fotos e cards, shimmer na faixa, pulse no botão de WhatsApp. Tudo desligado automaticamente com `prefers-reduced-motion`.

## Pendente

- Logo em PNG transparente (hoje é monograma em CSS)
- Domínio definitivo
- Código de verificação do Search Console em `src/app/layout.tsx`
