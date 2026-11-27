#!/usr/bin/env node
/**
 * Verificação do build estático (não há framework de testes no projeto).
 * Roda contra `out/` depois de `npm run build` (prod) ou `npm run build:preview` (preview).
 *
 *   npm run build && npm run check
 *   npm run build:preview && CHECK_MODE=preview npm run check
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'out');
const MODE = process.env.CHECK_MODE === 'preview' ? 'preview' : 'prod';
const failures = [];

function fail(msg) {
  failures.push(msg);
}
function exists(p) {
  return fs.existsSync(path.join(OUT, p));
}
function readOut(p) {
  const full = path.join(OUT, p);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
}
function readRoot(p) {
  const full = path.join(ROOT, p);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
}
function walk(dir, ext, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, acc);
    else if (full.endsWith(ext)) acc.push(full);
  }
  return acc;
}
function allHtml() {
  return walk(OUT, '.html').map((f) => ({ file: path.relative(OUT, f), html: fs.readFileSync(f, 'utf8') }));
}
function expectFile(p) {
  if (!exists(p)) fail(`ausente: out/${p}`);
}
function expectNoFile(p) {
  if (exists(p)) fail(`não deveria existir: out/${p}`);
}
function expectContains(p, needle) {
  const c = readOut(p);
  if (c === null) return fail(`ausente: out/${p}`);
  if (!c.includes(needle)) fail(`out/${p} não contém ${JSON.stringify(needle)}`);
}
function expectNotContains(p, needle) {
  const c = readOut(p);
  if (c !== null && c.includes(needle)) fail(`out/${p} não deveria conter ${JSON.stringify(needle)}`);
}

/** Lê frontmatter simples dos posts direto dos .md (sem dependências). */
function posts() {
  const dir = path.join(ROOT, 'content', 'conteudos');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf8');
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      const fm = m ? m[1] : '';
      const body = m ? m[2] : raw;
      const field = (k) => (fm.match(new RegExp(`^${k}:\\s*'?([^'\\n]*)'?`, 'm')) || [])[1];
      return {
        slug: f.replace(/\.md$/, ''),
        draft: field('draft') === 'true',
        stage: field('stage'),
        eventType: field('eventType'),
        isPillar: field('isPillar') === 'true',
        pillar: field('pillar'),
        hasTldr: /^tldr:/m.test(fm),
        hasFaq: /^faq:/m.test(fm),
        words: body.split(/\s+/).filter(Boolean).length,
      };
    });
}

if (!fs.existsSync(OUT)) {
  console.error('check-build: out/ não existe — rode o build antes.');
  process.exit(1);
}

const EXISTING = [
  'casar-em-curitiba-guia-completo',
  'cerimonial-assessoria-parcial-ou-completa',
  'cronograma-de-casamento-modelo-hora-a-hora',
  'imprevistos-que-atrasam-o-casamento',
  'roteiro-festa-de-15-anos',
];

// Task 1 — modelo de conteúdo e rascunhos
for (const slug of EXISTING) expectFile(`conteudos/${slug}/index.html`);
if (MODE === 'prod') {
  for (const { file, html } of allHtml()) {
    if (html.includes('[CAMILLI:')) fail(`prod: marcador [CAMILLI: vazou em out/${file}`);
    if (html.includes('todo-camilli')) fail(`prod: classe todo-camilli vazou em out/${file}`);
  }
}

// Task 2 — hub, tipos, redirects, links
const POSTS = posts();
const published = POSTS.filter((p) => MODE === 'preview' || !p.draft);
for (const { file, html } of allHtml()) {
  if (html.includes('href="/blog')) fail(`link antigo href="/blog em out/${file}`);
}
expectNoFile('blog');
for (const label of ['Inspiração', 'Planejamento', 'Decisão']) expectContains('conteudos/index.html', label);
for (const t of new Set(published.map((p) => p.eventType || 'geral'))) expectFile(`conteudos/tipo/${t}/index.html`);
expectContains('sitemap.xml', '/conteudos/');
expectNotContains('sitemap.xml', '/blog/');
{
  const raw = readRoot('vercel.json');
  if (!raw) fail('vercel.json ausente');
  else {
    const v = JSON.parse(raw);
    const r = v.redirects || [];
    const has = (s, d) => r.some((x) => x.source === s && x.destination === d && x.permanent === true);
    if (!has('/blog', '/conteudos/')) fail('vercel.json: falta redirect /blog → /conteudos/');
    if (!has('/blog/:slug*', '/conteudos/:slug*')) fail('vercel.json: falta redirect /blog/:slug* → /conteudos/:slug*');
  }
}
if (!/href="\/conteudos\/"[^>]*>Conteúdos</.test(readOut('index.html') || '')) fail('header sem link Conteúdos → /conteudos/');

// Task 3 — template de artigo, autora, rascunho em preview
expectContains('sobre/index.html', '"@type":"Person"');
expectContains('sobre/index.html', '#camilli');
for (const p of published) {
  const f = `conteudos/${p.slug}/index.html`;
  expectContains(f, 'href="/sobre/"');
  const c = readOut(f) || '';
  if (!c.includes('Publicado em') && !c.includes('Atualizado em')) fail(`${f} sem data visível`);
  if (p.hasFaq) {
    expectContains(f, '"@type":"FAQPage"');
    expectContains(f, 'Perguntas frequentes');
  }
  if (p.hasTldr) expectContains(f, 'Resposta rápida');
}
for (const d of POSTS.filter((p) => p.draft)) {
  const f = `conteudos/${d.slug}/index.html`;
  if (MODE === 'prod') expectNoFile(`conteudos/${d.slug}`);
  else {
    expectContains(f, '<meta name="robots" content="noindex');
    expectContains(f, 'Rascunho — em revisão');
    if ((readRoot(`content/conteudos/${d.slug}.md`) || '').includes('[CAMILLI:'))
      expectContains(f, '<mark class="todo-camilli">');
  }
}

// Task 4 — glossário
expectContains('conteudos/glossario/index.html', '"@type":"DefinedTermSet"');
for (const id of ['cerimonial', 'assessoria-parcial', 'assessoria-completa', 'plano-b', 'cronograma', 'visita-tecnica'])
  expectContains('conteudos/glossario/index.html', `id="${id}"`);
expectContains('sitemap.xml', '/conteudos/glossario/');

// Task 5 — materiais imprimíveis
expectFile('conteudos/materiais/index.html');
expectContains('conteudos/materiais/modelo-cronograma-casamento/index.html', 'Imprimir');
const checklistArticleDraft = POSTS.find((p) => p.slug === 'checklist-casamento-12-meses')?.draft !== false;
if (MODE === 'prod' && !checklistArticleDraft) {
  expectFile('conteudos/materiais/checklist-casamento-12-meses/index.html');
} else if (MODE === 'prod') {
  expectNoFile('conteudos/materiais/checklist-casamento-12-meses');
  expectNotContains('conteudos/materiais/index.html', 'checklist-casamento-12-meses');
} else {
  expectContains('conteudos/materiais/checklist-casamento-12-meses/index.html', '<meta name="robots" content="noindex');
}
if (!(readRoot('src/app/globals.css') || '').includes('@media print')) fail('globals.css sem @media print');

// Task 6 — seja parceiro
expectContains('seja-parceiro/index.html', '<form');
expectContains('seja-parceiro/index.html', 'Fotografia');
expectContains('seja-parceiro/index.html', 'Iluminação / Estrutura');
expectContains('index.html', 'href="/seja-parceiro/"');
expectContains('sitemap.xml', '/seja-parceiro/');

// Task 7 — llms.txt, robots, WebSite
{
  const llms = readOut('llms.txt');
  if (!llms) fail('ausente: out/llms.txt');
  else {
    if (!llms.startsWith('# CN Assessoria de Eventos')) fail('llms.txt não começa com "# CN Assessoria de Eventos"');
    if (!/^> /m.test(llms)) fail('llms.txt sem resumo em blockquote');
    for (const h of ['## Serviços', '## Onde atendemos', '## Conteúdos', '## Contato'])
      if (!llms.includes(h)) fail(`llms.txt sem seção ${h}`);
    const base = (readOut('sitemap.xml') || '').match(/<loc>(https?:\/\/[^/<]+)/)?.[1] || '';
    for (const pth of ['/servicos/', '/sobre/', '/conteudos/glossario/'])
      if (!llms.includes(base + pth)) fail(`llms.txt sem ${base + pth}`);
    for (const c of (readRoot('src/lib/cities.ts') || '').matchAll(/slug: '([^']+)'/g))
      if (!llms.includes(`/assessoria-de-eventos/${c[1]}/`)) fail(`llms.txt sem cidade ${c[1]}`);
    for (const p of POSTS) {
      const has = llms.includes(`/conteudos/${p.slug}/`);
      if (!p.draft && !has) fail(`llms.txt sem post ${p.slug}`);
      if (p.draft && has) fail(`llms.txt contém rascunho ${p.slug}`);
    }
    if (llms.includes('_fixture-rascunho')) fail('llms.txt contém fixture de rascunho');
  }
}
for (const bot of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'])
  if (!new RegExp(`^User-agent: ${bot}$`, 'im').test(readOut('robots.txt') || '')) fail(`robots.txt sem User-agent: ${bot}`);
expectContains('robots.txt', 'Sitemap:');
for (const d of POSTS.filter((p) => p.draft)) expectNotContains('sitemap.xml', `/conteudos/${d.slug}/`);
expectContains('index.html', '"@type":"WebSite"');

// Task 8 — posts existentes + rascunhos novos
const NEW_DRAFTS = [
  'quanto-custa-assessoria-de-casamento',
  'checklist-casamento-12-meses',
  'como-escolher-espaco-casamento',
  'casamento-na-chuva-plano-b',
  'destination-wedding-saindo-de-curitiba',
];
if (readRoot('content/conteudos/_fixture-rascunho.md') !== null) fail('fixture _fixture-rascunho.md ainda existe');
for (const slug of EXISTING) {
  const p = POSTS.find((x) => x.slug === slug);
  if (!p?.hasTldr || !p?.hasFaq) fail(`post existente ${slug} sem tldr/faq`);
  if (!p?.stage || !p?.eventType) fail(`post existente ${slug} sem stage/eventType`);
}
for (const slug of NEW_DRAFTS) {
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) { fail(`artigo novo ausente: ${slug}`); continue; }
  if (p.words < 1200) fail(`artigo novo ${slug} tem ${p.words} palavras (< 1200)`);
  if (!p.hasTldr || !p.hasFaq) fail(`artigo novo ${slug} sem tldr/faq`);
}
if (MODE === 'prod') {
  const draftSlugs = POSTS.filter((p) => p.draft).map((p) => p.slug);
  for (const { file, html } of allHtml())
    for (const d of draftSlugs) if (html.includes(`/conteudos/${d}/`)) fail(`prod: link para rascunho ${d} em out/${file}`);
} else {
  for (const child of ['como-escolher-espaco-casamento', 'casamento-na-chuva-plano-b'])
    expectContains('conteudos/casar-em-curitiba-guia-completo/index.html', `/conteudos/${child}/`);
}

// Final — todo link interno em HTML publicado aponta para um arquivo existente
for (const { file, html } of allHtml()) {
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    if (target.startsWith('/_next/')) continue;
    const rel = target.replace(/^\//, '');
    const ok = rel === '' ? exists('index.html') : exists(rel) && (exists(rel + 'index.html') || !rel.endsWith('/') || exists(rel));
    const okFile = rel.endsWith('/') ? exists(rel + 'index.html') : exists(rel) || exists(rel + '/index.html');
    if (!(rel === '' ? ok : okFile)) fail(`link interno quebrado ${target} em out/${file}`);
  }
}

if (failures.length) {
  console.error(`check-build (${MODE}): ${failures.length} falha(s)`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`check-build (${MODE}): OK`);
