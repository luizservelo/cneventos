import { includeDrafts } from './drafts';
import { getAllPosts, getPublishedPosts } from './posts';
import { getMaterials } from './materials';

/**
 * Artigos aprovados podem linkar para rascunhos ainda em revisão.
 * No build de produção, esses links viram texto simples — evita 404 quando
 * a Camilli publica um artigo antes dos outros. No preview, ficam como estão.
 */
export function unlinkUnpublished(html: string): string {
  if (includeDrafts()) return html;

  const published = new Set(getPublishedPosts().map((p) => `/conteudos/${p.slug}/`));
  for (const m of getMaterials()) published.add(`/conteudos/materiais/${m.slug}/`);
  const known = new Set(getAllPosts({ includeDrafts: true }).map((p) => p.slug));

  return html.replace(/<a href="(\/conteudos\/(?:materiais\/)?([^"/#?]+)\/)(#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g, (full, path, slug, _hash, text) => {
    const isMaterial = path.startsWith('/conteudos/materiais/');
    if (!isMaterial && !known.has(slug)) return full; // não é artigo (ex.: /conteudos/glossario/)
    if (published.has(path)) return full;
    if (isMaterial || known.has(slug)) return text;
    return full;
  });
}
