import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import gfm from 'remark-gfm';
import html from 'remark-html';
import { includeDrafts } from './drafts';
import { isEventType, isStage, type EventType, type Stage } from './taxonomy';

const POSTS_DIR = path.join(process.cwd(), 'content', 'conteudos');

export type FaqItem = { q: string; a: string };

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  keywords: string[];
  cover: string;
  coverAlt: string;
  author: string;
  readingTime: number;
  featured?: boolean;
  stage: Stage;
  eventType: EventType;
  pillar?: string;
  isPillar: boolean;
  tldr?: string;
  faq: FaqItem[];
  draft: boolean;
};

export type Post = PostMeta & { html: string };

function readFiles() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
}

function parse(file: string) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).length;

  const stage = data.stage ?? 'planejamento';
  const eventType = data.eventType ?? 'geral';
  if (!isStage(stage)) throw new Error(`${file}: stage inválido "${stage}"`);
  if (!isEventType(eventType)) throw new Error(`${file}: eventType inválido "${eventType}"`);

  const meta: PostMeta = {
    slug: file.replace(/\.md$/, ''),
    title: data.title,
    description: data.description,
    date: data.date,
    updated: data.updated ?? undefined,
    category: data.category ?? 'Assessoria',
    keywords: data.keywords ?? [],
    cover: data.cover ?? '/images/hero-noiva.jpg',
    coverAlt: data.coverAlt ?? data.title,
    author: data.author ?? 'Camilli — CN Assessoria',
    readingTime: Math.max(2, Math.round(words / 200)),
    featured: data.featured ?? false,
    stage,
    eventType,
    pillar: data.pillar ?? undefined,
    isPillar: data.isPillar === true,
    tldr: data.tldr ?? undefined,
    faq: Array.isArray(data.faq) ? data.faq : [],
    draft: data.draft === true,
  };

  return { meta, content };
}

export function getAllPosts(opts: { includeDrafts?: boolean } = {}): PostMeta[] {
  const withDrafts = opts.includeDrafts ?? includeDrafts();
  return readFiles()
    .map((f) => parse(f).meta)
    .filter((p) => withDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Sempre sem rascunhos — use em sitemap e llms.txt. */
export function getPublishedPosts(): PostMeta[] {
  return getAllPosts({ includeDrafts: false });
}

/** Destaca marcadores de revisão `[CAMILLI: ...]` no HTML de rascunho. */
function highlightMarkers(htmlStr: string) {
  return htmlStr.replace(/\[CAMILLI:[^\]]*\]/g, (m) => `<mark class="todo-camilli">${m}</mark>`);
}

export async function getPost(slug: string): Promise<Post | null> {
  const file = `${slug}.md`;
  if (!readFiles().includes(file)) return null;

  const { meta, content } = parse(file);
  if (meta.draft && !includeDrafts()) return null;

  const processed = await remark().use(gfm).use(html, { sanitize: false }).process(content);
  let out = processed.toString();
  if (includeDrafts()) out = highlightMarkers(out);

  return { ...meta, html: out };
}

export function getRelatedPosts(slug: string, category: string, limit = 3): PostMeta[] {
  const all = getAllPosts().filter((p) => p.slug !== slug);
  const sameCategory = all.filter((p) => p.category === category);
  return [...sameCategory, ...all.filter((p) => p.category !== category)].slice(0, limit);
}

export function getPillarChildren(pillarSlug: string): PostMeta[] {
  return getAllPosts().filter((p) => p.pillar === pillarSlug);
}

export function getPostsByEventType(t: EventType): PostMeta[] {
  return getAllPosts().filter((p) => p.eventType === t);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}
