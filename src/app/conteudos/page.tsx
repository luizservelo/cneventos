import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { absoluteUrl, site } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';
import { EVENT_TYPES, STAGES } from '@/lib/taxonomy';

export const metadata: Metadata = pageMeta({
  title: 'Conteúdos: guias de casamento, 15 anos e eventos',
  description:
    'Guias, checklists, cronogramas e glossário de quem está no bastidor: inspiração, planejamento e decisão para casamento, festa de 15 anos e eventos em Curitiba.',
  path: '/conteudos/',
  keywords: ['guia casamento curitiba', 'checklist casamento', 'como organizar festa de 15 anos', 'cerimonial dicas'],
});

export default function ConteudosPage() {
  const posts = getAllPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const types = EVENT_TYPES.filter((t) => posts.some((p) => p.eventType === t.slug));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Conteúdos', path: '/conteudos/' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `Conteúdos da ${site.name}`,
            url: absoluteUrl('/conteudos/'),
            inLanguage: 'pt-BR',
            isPartOf: { '@id': `${site.url}/#website` },
            hasPart: posts
              .filter((p) => !p.draft)
              .map((p) => ({
                '@type': 'BlogPosting',
                headline: p.title,
                url: absoluteUrl(`/conteudos/${p.slug}/`),
                datePublished: p.date,
                image: absoluteUrl(p.cover),
              })),
          },
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Conteúdos</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Planejar
              <span className="script">sem sufoco</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              Do primeiro sonho ao contrato assinado: o que eu aprendo no bastidor de cada evento,
              organizado pelo momento em que você está.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Conteúdos</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <nav className="hub-nav" aria-label="Navegar pelos conteúdos">
            <span>Ir para:</span>
            {STAGES.map((s) => (
              <a key={s.slug} href={`#${s.slug}`}>
                {s.label}
              </a>
            ))}
            {types.map((t) => (
              <Link key={t.slug} href={`/conteudos/tipo/${t.slug}/`}>
                {t.label}
              </Link>
            ))}
            <Link href="/conteudos/glossario/">Glossário</Link>
            <Link href="/conteudos/materiais/">Materiais</Link>
          </nav>
        </div>
      </section>

      {featured && (
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="shell">
            <Reveal>
              <PostCard post={featured} featured />
            </Reveal>
          </div>
        </section>
      )}

      {STAGES.map((stage, si) => {
        const items = posts.filter((p) => p.stage === stage.slug);
        return (
          <section key={stage.slug} id={stage.slug} className={`section${si % 2 ? ' section--tint' : ''}`}>
            <div className="shell">
              <div className="center">
                <Reveal>
                  <span className="eyebrow eyebrow--center">{stage.label}</span>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="lead">{stage.description}</p>
                </Reveal>
              </div>
              {items.length > 0 ? (
                <div className="post-grid" style={{ marginTop: 'clamp(28px,4vh,44px)' }}>
                  {items.map((p, i) => (
                    <Reveal key={p.slug} delay={0.06 + (i % 3) * 0.08}>
                      <PostCard post={p} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <p className="center" style={{ marginTop: 24 }}>
                  Novos conteúdos em breve.
                </p>
              )}
            </div>
          </section>
        );
      })}

      <CtaSection
        eyebrow="Do texto pra prática"
        title="Quer ajuda com"
        script="o seu evento?"
        text="Checklist é ótimo, mas nada substitui alguém coordenando os bastidores no dia. Me chama e a gente vê qual formato encaixa."
        message="Olá, Camilli! Li um conteúdo no site e queria falar sobre o meu evento."
      />
    </>
  );
}
