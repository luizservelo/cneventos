/**
 * Rascunhos (`draft: true`) só entram no build quando:
 * - `INCLUDE_DRAFTS=1` (configurado no ambiente Preview da Vercel), ou
 * - `npm run dev`.
 * Mesmo assim, nunca vão para sitemap nem llms.txt.
 */
export function includeDrafts(): boolean {
  return process.env.INCLUDE_DRAFTS === '1' || process.env.NODE_ENV === 'development';
}
