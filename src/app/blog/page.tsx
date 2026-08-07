import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { absoluteUrl, site } from '@/lib/site';
import { formatDate, getAllPosts } from '@/lib/posts';

export const metadata: Metadata = pageMeta({
  title: 'Blog — guias de casamento, 15 anos e eventos',
  description:
    'Checklists, cronogramas e guias práticos de quem está no bastidor: como planejar casamento, festa de 15 anos e eventos em Curitiba sem sufoco.',
  path: '/blog/',
  keywords: ['blog casamento curitiba', 'checklist casamento', 'como organizar festa de 15 anos'],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Blog', path: '/blog/' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: `Blog da ${site.name}`,
            url: absoluteUrl('/blog/'),
            inLanguage: 'pt-BR',
            publisher: { '@type': 'Organization', name: site.name },
            blogPost: posts.map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              url: absoluteUrl(`/blog/${p.slug}/`),
              datePublished: p.date,
              image: absoluteUrl(p.cover),
            })),
          },
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Blog</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Planejar
              <span className="script">sem sufoco</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              O que eu aprendo no bastidor de cada evento, escrito em forma de checklist. Sem
              romantizar: o que realmente dá errado e como evitar.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Blog</span>
            </nav>
          </Reveal>
        </div>
      </header>

      {featured && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="shell">
            <Reveal>
              <Link href={`/blog/${featured.slug}/`} className="post-card post-card--featured">
                <div className="post-card__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={featured.cover} alt={featured.coverAlt} width={900} height={600} />
                </div>
                <div className="post-card__body">
                  <div className="post-card__meta">
                    <span>Em destaque</span>
                    <i className="dot" />
                    <span>{featured.category}</span>
                    <i className="dot" />
                    <span>{featured.readingTime} min de leitura</span>
                  </div>
                  <h2>{featured.title}</h2>
                  <p>{featured.description}</p>
                  <span className="post-card__more">Ler artigo →</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section">
        <div className="shell">
          <div className="post-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={0.06 + (i % 3) * 0.08}>
                <Link href={`/blog/${p.slug}/`} className="post-card">
                  <div className="post-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.cover} alt={p.coverAlt} loading="lazy" width={800} height={500} />
                  </div>
                  <div className="post-card__body">
                    <div className="post-card__meta">
                      <span>{p.category}</span>
                      <i className="dot" />
                      <span>{formatDate(p.date)}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span className="post-card__more">Ler artigo →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Do texto pra prática"
        title="Quer ajuda com"
        script="o seu cronograma?"
        text="Checklist é ótimo, mas nada substitui alguém coordenando os bastidores no dia. Me chama e a gente vê qual formato encaixa."
        message="Olá, Camilli! Li um artigo no blog e queria falar sobre o meu evento."
      />
    </>
  );
}
