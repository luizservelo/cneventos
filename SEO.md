# Plano de SEO — CN Assessoria de Eventos

Documento operacional. O que já está implementado no código, o que depende de ação da Camilli e o calendário de conteúdo.

---

## 1. Diagnóstico do mercado

"Assessoria de eventos" é uma busca **local e de alta intenção**: quem digita está a poucas semanas de contratar. O jogo tem três frentes, nessa ordem de retorno:

| Frente | Peso no resultado | Custo |
| --- | --- | --- |
| Google Business Profile (mapa) | **~50%** | Zero, só trabalho |
| SEO local no site (páginas de cidade) | ~30% | Já implementado |
| Blog / conteúdo informacional | ~20%, mas compõe autoridade | Contínuo |

Concorrência em Curitiba: assessorias com 5–15 anos de casa e perfil forte no Instagram, mas **site fraco e blog abandonado**. É exatamente aí que dá para passar na frente — a maioria não publica nada há anos.

---

## 2. Arquitetura de palavras-chave

### Página inicial — termo-cabeça
- `assessoria de eventos curitiba`
- `cerimonial de casamento curitiba`
- `assessora de casamento curitiba`

### /servicos/ — intenção comercial
- `cerimonial do dia curitiba`
- `assessoria parcial casamento`
- `assessoria completa casamento`
- `quanto custa assessoria de casamento`

### /sobre/ — marca e confiança
- `cerimonialista curitiba`
- `camilli cn assessoria`

### /assessoria-de-eventos/[cidade]/ — cauda longa local
Uma página por praça, com conteúdo único:
`assessoria de eventos {cidade}`, `cerimonial de casamento {cidade}`

Já publicadas: Curitiba · São José dos Pinhais · Pinhais · Colombo · Araucária · Litoral do Paraná · Balneário Camboriú · Destination wedding.

### /conteudos/ — cauda longa informacional (antigo /blog/, com redirect 301)
`cronograma de casamento`, `roteiro festa de 15 anos`, `casar em curitiba`, `o que faz uma assessora de casamento`, etc.

---

## 3. Estratégia de expansão geográfica

Você disse: *"podemos ter em outros locais também… pagando bem, que mal tem."* A estratégia certa para isso é **não** sair criando página para 40 cidades de uma vez.

**Regra de ouro:** página de cidade sem conteúdo próprio é *doorway page*. O Google penaliza — e a punição atinge o domínio inteiro, não só aquela página.

### Como escalar sem tomar penalidade

**Fase 1 — base (já feita).** Curitiba + RMC, com texto real sobre trânsito, chácaras, energia elétrica, plano de chuva. Cada página cita particularidades que só quem trabalhou lá sabe.

**Fase 2 — expansão por demanda.** Cada vez que a CN atender um evento numa cidade nova:
1. Fotografe o evento e peça depoimento.
2. Crie a página daquela cidade em `src/lib/cities.ts` com o que você aprendeu na prática (espaço, logística, fornecedor local).
3. Publique junto o case do evento no blog e linke uma página na outra.

Assim cada página nasce com prova real. Uma cidade nova a cada evento novo é ritmo saudável.

**Fase 3 — destination wedding como produto.** Já existe a página `/assessoria-de-eventos/campos-do-jordao-e-serra/`. O termo `destination wedding curitiba` (casal daqui casando fora) tem menos concorrência e ticket mais alto que o termo local. Vale um post dedicado e um destaque no Instagram.

### O que NÃO fazer
- Clonar o texto de Curitiba trocando o nome da cidade.
- Criar página de cidade onde a CN nunca atendeu e não pretende atender.
- Usar endereço falso no Google Business Profile em outra cidade — é a forma mais rápida de perder o perfil.

---

## 4. Já implementado no código

- [x] **Metadata por página** — title, description, canonical, Open Graph, Twitter Card (`src/lib/seo.ts`)
- [x] **JSON-LD `ProfessionalService`** em todas as páginas, com `areaServed`, `geo`, `hasOfferCatalog`
- [x] **JSON-LD `FAQPage`** na home, /servicos/ e em cada página de cidade → elegível a rich snippet
- [x] **JSON-LD `BlogPosting`** em cada artigo, com autor, datas e imagem
- [x] **JSON-LD `BreadcrumbList`** em todas as páginas internas
- [x] **sitemap.xml** gerado automaticamente (inclui cidades e posts)
- [x] **robots.txt** com host e sitemap
- [x] **HTML semântico** — um `<h1>` por página, hierarquia de headings, `alt` descritivo em toda imagem
- [x] **Performance** — site 100% estático, ~142 kB de JS, fontes com `display: swap`, `fetchPriority=high` na imagem do hero, `loading=lazy` no resto
- [x] **Mobile-first** e `prefers-reduced-motion` respeitado
- [x] **Links internos** — home → serviços → cidades → conteúdos → contato, todos cruzados
- [x] **Hub /conteudos/** — artigos por estágio (inspiração · planejamento · decisão), páginas por tipo de evento, guia pilar com artigos-satélite, glossário (`DefinedTermSet`) e materiais para imprimir
- [x] **Redirects 301** `/blog/*` → `/conteudos/*` em `vercel.json`
- [x] **Seja parceiro** (`/seja-parceiro/`) — formulário de fornecedor que abre o WhatsApp; também serve de sinal de rede de fornecedores

### SEO para IAs (ChatGPT, Claude, Perplexity, Gemini, AI Overviews)

- [x] **`/llms.txt`** gerado no build: quem é a CN, serviços, cidades, conteúdos e contato, no formato llmstxt.org. Rascunhos nunca entram.
- [x] **robots.txt** com liberação explícita para GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended e CCBot.
- [x] **Autora identificável** — schema `Person` da Camilli em /sobre/ (`@id …/#camilli`), referenciado pelos artigos e como `founder` do negócio; schema `WebSite`.
- [x] **Artigo citável** — "Resposta rápida" (`tldr`) no topo, datas de publicação/atualização visíveis, FAQ com schema no fim, tabelas e links internos para glossário, serviços e cidades.
- **Regra de ouro:** IA cita fato verificável. Nunca publique número, preço ou depoimento que não seja real — rascunhos usam o marcador `[CAMILLI: ...]` até a confirmação.

---

## 5. Ações fora do código (prioridade máxima)

Estas valem mais que qualquer ajuste técnico no site.

### 5.1 Google Business Profile — faça esta semana
1. Criar perfil como **"Serviço de assessoria de eventos"** (categoria principal: *Wedding planner* / *Organizador de eventos*).
2. Como o atendimento é a domicílio, marcar **área de atendimento** em vez de endereço público (Curitiba + RMC).
3. Preencher: telefone `+55 41 99755-4452`, site, horário, descrição com "assessoria de eventos em Curitiba".
4. **20+ fotos reais** — as do acervo já servem. Foto de equipe uniformizada converte muito.
5. **Meta de avaliações: 10 nos primeiros 90 dias.** Peça a cada cliente 7 dias após o evento, com link direto. Responda todas.
6. Postar 1 novidade por semana (evento realizado, dica, disponibilidade de agenda).

> Ranking no mapa = proximidade + relevância + **avaliações**. Não existe atalho para a terceira.

### 5.2 Search Console e Analytics
1. Registrar o domínio, apontar DNS.
2. Verificar no Google Search Console (descomente `verification.google` em `src/app/layout.tsx`).
3. Enviar o `sitemap.xml` manualmente.
4. Instalar Google Analytics 4 ou Plausible. Configurar **evento de clique em WhatsApp** — todo botão do site já tem `data-cta="whatsapp*"` para isso.

### 5.3 Citações locais (NAP)
Nome, telefone e área iguais em: Instagram, Google Business, Casamentos.com.br, Zankyou, Noivinhas.com.br, ABRAFEP se aplicável. Inconsistência de NAP derruba ranking local.

### 5.4 Backlinks que valem a pena
- **Fornecedores parceiros** — troca de link em "parceiros indicados" com fotógrafos, buffets e espaços. É o backlink mais fácil e mais relevante do nicho.
- **Espaços de evento** — muitos têm página "assessorias recomendadas".
- **Portais de casamento** — perfil com link do site.
- **Imprensa local** — pauta de "quanto custa casar em Curitiba" com dados reais rende matéria.

---

## 6. Calendário editorial — 10 posts

**5 já publicados** (estão em `content/conteudos/`):

| # | Post | Palavra-chave | Status |
| --- | --- | --- | --- |
| 1 | Cronograma de casamento: modelo hora a hora | `cronograma de casamento` | ✅ publicado |
| 2 | Cerimonial, assessoria parcial ou completa | `diferença cerimonial e assessoria` | ✅ publicado |
| 3 | Casar em Curitiba: guia de clima, épocas e logística | `casar em curitiba` | ✅ publicado |
| 4 | Festa de 15 anos: roteiro da entrada à pista | `roteiro festa de 15 anos` | ✅ publicado |
| 5 | 7 imprevistos que atrasam o casamento | `imprevistos casamento` | ✅ publicado |

**5 próximos** — escritos como rascunho (`draft: true`), aguardando revisão da Camilli no link de preview (ver README):

| # | Post | Palavra-chave | Ângulo |
| --- | --- | --- | --- |
| 6 | **Quanto custa uma assessoria de casamento em 2026?** | `quanto custa assessoria de casamento` | 📝 rascunho — faixas de preço como `[CAMILLI: ...]`. Post de maior intenção comercial da lista. |
| 7 | **Checklist de casamento em 12 meses** | `checklist casamento 12 meses` | 📝 rascunho — mês a mês, com versão para imprimir em /conteudos/materiais/ (download livre, sem cadastro). |
| 8 | **Como escolher o espaço do casamento: 15 perguntas antes de assinar** | `espaço para casamento curitiba` | 📝 rascunho — satélite do guia pilar Curitiba. Linka para as páginas de cidade. |
| 9 | **Casamento na chuva: plano B que não estraga a festa** | `casamento na chuva plano b` | 📝 rascunho — satélite do guia pilar Curitiba. Sazonal: publicar até setembro. |
| 10 | **Destination wedding saindo de Curitiba: litoral, serra ou fora do estado** | `destination wedding curitiba` | 📝 rascunho — estágio inspiração. Sustenta a estratégia de expansão geográfica da Fase 3. |

**Extras para quando o ritmo permitir:** "O que faz uma assessora no dia do casamento (minuto a minuto)", "Casamento civil em Curitiba: documentos e prazos", "Confraternização de empresa: o que muda em evento corporativo".

### Ritmo e formato
- **2 posts por mês** é suficiente e sustentável. Melhor 2 bons que 8 rasos.
- Mínimo **1.200 palavras** com informação que só quem trabalha no bastidor tem.
- Todo post fecha com CTA de WhatsApp (já automático no template).
- Toda semana: recorte de um post virando carrossel no Instagram, com link na bio.

### Manutenção
- A cada 6 meses, revisar os posts antigos e atualizar o campo `updated` no frontmatter. Conteúdo atualizado recupera posição.
- Postar case de evento real sempre que houver autorização do cliente — é o conteúdo que mais converte.

---

## 7. Como publicar um artigo novo

1. Criar `content/conteudos/slug-do-artigo.md`.
2. Preencher o frontmatter (copie de um artigo existente). Além dos campos básicos, defina `stage`, `eventType`, `tldr` e `faq` — a tabela completa está no README.
3. Primeiros 2 parágrafos respondem a pergunta do título. Tabelas e listas onde houver comparação. Links para glossário, serviços e cidade.
4. Para revisão antes de publicar: `draft: true` + link de preview da Vercel (README → "Revisão de rascunhos").
5. `npm run build && npm run check` → `out/` sai com o artigo, sitemap, `llms.txt` e JSON-LD atualizados.

Sem banco de dados, sem painel, sem custo mensal de servidor.

---

## 8. Métricas para acompanhar (mensal)

| Métrica | Onde | Meta 6 meses |
| --- | --- | --- |
| Cliques no WhatsApp | GA4 (evento `data-cta`) | 40/mês |
| Ligações e rotas no Google Business | Painel do GBP | 30/mês |
| Avaliações no Google | Painel do GBP | 25 no total |
| Impressões orgânicas | Search Console | 3.000/mês |
| Posição para "assessoria de eventos curitiba" | Search Console | Top 10 |
| Posts publicados | Repositório | 12 novos |

---

## 9. Pendências que dependem de você

- [ ] Registrar o domínio e trocar `url` em `src/lib/site.ts` (uma linha — todo o resto se ajusta).
- [ ] Confirmar o e-mail de contato (hoje está `contato@cnassessoriaeventos.com.br` como placeholder).
- [ ] Enviar o arquivo da **logo** em PNG transparente → substituir o monograma CSS.
- [ ] Criar o Google Business Profile.
- [ ] Colar o código de verificação do Search Console em `src/app/layout.tsx`.
- [ ] Autorização de imagem dos clientes cujas fotos estão no site.
