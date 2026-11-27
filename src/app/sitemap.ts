import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { cities } from '@/lib/cities';
import { getPublishedPosts } from '@/lib/posts';
import { EVENT_TYPES } from '@/lib/taxonomy';
import { getPublishedMaterials } from '@/lib/materials';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-11-27');
  // Rascunhos nunca entram no sitemap, nem no build de preview.
  const posts = getPublishedPosts();

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/servicos/'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/sobre/'), lastModified, changeFrequency: 'yearly', priority: 0.7 },
    { url: absoluteUrl('/contato/'), lastModified, changeFrequency: 'yearly', priority: 0.8 },
    { url: absoluteUrl('/seja-parceiro/'), lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: absoluteUrl('/conteudos/'), lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: absoluteUrl('/conteudos/glossario/'), lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/conteudos/materiais/'), lastModified, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const typePages: MetadataRoute.Sitemap = EVENT_TYPES.filter((t) => posts.some((p) => p.eventType === t.slug)).map(
    (t) => ({
      url: absoluteUrl(`/conteudos/tipo/${t.slug}/`),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.6,
    }),
  );

  const cityPages: MetadataRoute.Sitemap = cities.map((c) => ({
    url: absoluteUrl(`/assessoria-de-eventos/${c.slug}/`),
    lastModified,
    changeFrequency: 'monthly',
    priority: c.expansion ? 0.6 : 0.85,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/conteudos/${p.slug}/`),
    lastModified: new Date(`${p.updated ?? p.date}T12:00:00`),
    changeFrequency: 'yearly',
    priority: p.isPillar ? 0.8 : 0.7,
  }));

  const materialPages: MetadataRoute.Sitemap = getPublishedMaterials().map((m) => ({
    url: absoluteUrl(`/conteudos/materiais/${m.slug}/`),
    lastModified,
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...staticPages, ...typePages, ...cityPages, ...postPages, ...materialPages];
}
