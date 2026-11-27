import { absoluteUrl, site } from '@/lib/site';
import { cities } from '@/lib/cities';
import { getPublishedPosts } from '@/lib/posts';
import { getPublishedMaterials } from '@/lib/materials';
import { services } from '@/components/Sections';

/**
 * /llms.txt — resumo do site para IAs (formato llmstxt.org).
 * Gerado no build a partir das mesmas fontes do site. Rascunhos nunca entram.
 */
export const dynamic = 'force-static';

export function GET() {
  const posts = getPublishedPosts();
  const pillars = posts.filter((p) => p.isPillar);
  const others = posts.filter((p) => !p.isPillar);
  const link = (title: string, path: string, desc?: string) =>
    `- [${title}](${absoluteUrl(path)})${desc ? `: ${desc}` : ''}`;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `A ${site.name} (${site.legalName}) é uma assessoria e cerimonial de eventos com base em ${site.city}/${site.state}, conduzida pela cerimonialista ${site.owner}. Atende casamentos, festas de 15 anos e eventos corporativos em ${site.region}, e também destination weddings com deslocamento. O contato comercial é feito pelo WhatsApp.`,
    '',
    '## Serviços',
    '',
    ...services.map((s) => link(s.name, `/servicos/#${s.slug}`, s.summary)),
    link('Página de serviços', '/servicos/', 'Comparativo dos três formatos e perguntas frequentes.'),
    link(`Sobre a ${site.owner}`, '/sobre/', 'Quem conduz a CN Assessoria e como trabalha.'),
    '',
    '## Onde atendemos',
    '',
    ...cities.map((c) => link(c.headline, `/assessoria-de-eventos/${c.slug}/`, c.travelNote ?? `${c.name}, ${c.state}.`)),
    '',
    '## Conteúdos',
    '',
    ...pillars.map((p) => link(`Guia: ${p.title}`, `/conteudos/${p.slug}/`, p.tldr ?? p.description)),
    ...others.map((p) => link(p.title, `/conteudos/${p.slug}/`, p.tldr ?? p.description)),
    link('Glossário de eventos', '/conteudos/glossario/', 'Definições curtas de cerimonial, assessoria, plano B, visita técnica e outros termos.'),
    ...getPublishedMaterials().map((m) => link(m.title, `/conteudos/materiais/${m.slug}/`, m.description)),
    '',
    '## Contato',
    '',
    `- WhatsApp / telefone: ${site.phone} (https://wa.me/${site.phoneRaw})`,
    `- Instagram: ${site.instagramHandle} (${site.instagram})`,
    `- E-mail: ${site.email}`,
    link('Página de contato', '/contato/'),
    link('Fornecedores: seja parceiro', '/seja-parceiro/', 'Para fotógrafos, buffets, decoradores e outros fornecedores que querem trabalhar com a CN.'),
    '',
    '## Optional',
    '',
    link('Sitemap', '/sitemap.xml'),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
