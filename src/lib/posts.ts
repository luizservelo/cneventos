import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import gfm from 'remark-gfm';
import html from 'remark-html';

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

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
  };

  return { meta, content };
}

export function getAllPosts(): PostMeta[] {
  return readFiles()
    .map((f) => parse(f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  const file = `${slug}.md`;
  if (!readFiles().includes(file)) return null;

  const { meta, content } = parse(file);
  const processed = await remark().use(gfm).use(html, { sanitize: false }).process(content);

  return { ...meta, html: processed.toString() };
}

export function getRelatedPosts(slug: string, category: string, limit = 3): PostMeta[] {
  const all = getAllPosts().filter((p) => p.slug !== slug);
  const sameCategory = all.filter((p) => p.category === category);
  return [...sameCategory, ...all.filter((p) => p.category !== category)].slice(0, limit);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}
