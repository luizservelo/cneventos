# CN Assessoria de Eventos — site

Site institucional + blog, Next.js 15 (App Router) com **export estático**. Sem backend, sem banco, sem custo de servidor.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/ pronta para deploy
```

`npm run build` produz `out/` — HTML puro. Sobe em Vercel, Netlify, Cloudflare Pages, GitHub Pages ou qualquer hospedagem de arquivo estático.

## Estrutura

```
content/blog/*.md              artigos (markdown + frontmatter)
public/images/                 fotos
src/app/                       rotas
  page.tsx                     home
  sobre/ servicos/ contato/    páginas institucionais
  blog/                        listagem + [slug] dos artigos
  assessoria-de-eventos/       [cidade] — landing pages de SEO local
  sitemap.ts robots.ts         gerados no build
src/components/                Header, Footer, Reveal, botões de WhatsApp, seções
src/lib/
  site.ts                      ⚙️ configuração central (domínio, telefone, redes)
  cities.ts                    cidades atendidas → geram as landing pages
  posts.ts                     leitura dos markdown
  seo.ts                       metadata + JSON-LD
SEO.md                         plano de SEO completo e calendário editorial
```

## Trocar informações

| O quê | Onde |
| --- | --- |
| Domínio, telefone, Instagram, e-mail | `src/lib/site.ts` |
| Cidades atendidas | `src/lib/cities.ts` |
| Serviços e FAQ | `src/components/Sections.tsx` |
| Artigos | `content/blog/*.md` |

**Domínio:** ao registrar, troque `url` em `src/lib/site.ts`. Canonical, sitemap, Open Graph e JSON-LD se ajustam sozinhos.

## WhatsApp

Número em `site.phoneRaw`. Os botões estão em:

- header (desktop e menu mobile)
- hero da home
- todos os blocos de CTA
- rodapé
- página de contato — 4 atalhos com mensagem pronta por intenção
- fim de cada artigo do blog
- **botão flutuante**, aparece após 320px de scroll

Todo botão carrega `data-cta="whatsapp*"` para rastrear conversão no GA4.

## Publicar um post

1. Criar `content/blog/meu-post.md`
2. Copiar o frontmatter de um post existente e preencher
3. `npm run build`

O artigo entra na listagem, na home, no sitemap e ganha JSON-LD `BlogPosting` automaticamente.

## Animações

`framer-motion` via componente `<Reveal>` (`src/components/Reveal.tsx`): entrada escalonada ao rolar, direções `up | left | right | zoom`. Ken Burns no hero, hover nas fotos e cards, shimmer na faixa, pulse no botão de WhatsApp. Tudo desligado automaticamente com `prefers-reduced-motion`.

## Pendente

- Logo em PNG transparente (hoje é monograma em CSS)
- Domínio definitivo
- Código de verificação do Search Console em `src/app/layout.tsx`
