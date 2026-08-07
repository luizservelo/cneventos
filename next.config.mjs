/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sem isso o Next infere a raiz como /Users/<user> (há um package-lock.json
  // solto lá) e o watcher tenta observar a home inteira → EMFILE no dev.
  outputFileTracingRoot: import.meta.dirname,
  // Site 100% estático: `npm run build` gera a pasta `out/` pronta pra
  // Vercel, Netlify, GitHub Pages, Hostinger ou qualquer hospedagem simples.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
