import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { cities } from '@/lib/cities';
import { getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-08-03');

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/servicos/'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/sobre/'), lastModified, changeFrequency: 'yearly', priority: 0.7 },
    { url: absoluteUrl('/contato/'), lastModified, changeFrequency: 'yearly', priority: 0.8 },
    { url: absoluteUrl('/blog/'), lastModified, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const cityPages: MetadataRoute.Sitemap = cities.map((c) => ({
    url: absoluteUrl(`/assessoria-de-eventos/${c.slug}/`),
    lastModified,
    changeFrequency: 'monthly',
    priority: c.expansion ? 0.6 : 0.85,
  }));

  const postPages: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}/`),
    lastModified: new Date(`${p.updated ?? p.date}T12:00:00`),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...staticPages, ...cityPages, ...postPages];
}
