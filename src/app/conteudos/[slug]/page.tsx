import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { JsonLd } from '@/components/JsonLd';
import { articleSchema, breadcrumbSchema, pageMeta } from '@/lib/seo';
import { formatDate, getAllPosts, getPost, getRelatedPosts } from '@/lib/posts';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    ...pageMeta({
      title: post.title,
      description: post.description,
      path: `/conteudos/${post.slug}/`,
      image: post.cover,
      keywords: post.keywords,
      type: 'article',
    }),
    other: { 'article:published_time': post.date },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category);

  return (
    <>
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Conteúdos', path: '/conteudos/' },
            { name: post.title, path: `/conteudos/${post.slug}/` },
          ]),
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">{post.category}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title" style={{ textTransform: 'none', letterSpacing: 0, fontSize: 'clamp(28px,3.8vw,46px)', lineHeight: 1.16 }}>
              {post.title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">{post.description}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <p style={{ marginTop: 20, fontSize: 11.5, letterSpacing: 2.2, textTransform: 'uppercase', color: 'var(--terra)' }}>
              {post.author} · {formatDate(post.date)} · {post.readingTime} min de leitura
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <Link href="/conteudos/">Conteúdos</Link>
            </nav>
          </Reveal>
        </div>
      </header>

      <article className="section" style={{ paddingTop: 'clamp(32px,5vh,56px)' }}>
        <div className="shell">
          <div className="article">
            <Reveal direction="zoom">
              <figure className="article__cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.cover} alt={post.coverAlt} width={1200} height={675} fetchPriority="high" />
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            </Reveal>

            <Reveal delay={0.1}>
              <aside
                style={{
                  marginTop: 56,
                  padding: 'clamp(26px,3vw,38px)',
                  borderRadius: 18,
                  background: 'var(--cream-deep)',
                  border: '1px solid var(--line)',
                  textAlign: 'center',
                }}
              >
                <h2 style={{ fontSize: 'clamp(21px,2.4vw,28px)' }}>
                  Quer esse cronograma <span className="script">feito pra você?</span>
                </h2>
                <p className="lead" style={{ maxWidth: 520, margin: '12px auto 0' }}>
                  A CN Assessoria monta o roteiro, alinha os fornecedores e coordena o dia inteiro —
                  para você só precisar viver a festa.
                </p>
                <div className="btn-row" style={{ justifyContent: 'center' }}>
                  <WhatsAppButton message={`Olá, Camilli! Li o artigo "${post.title}" e quero falar sobre o meu evento.`}>
                    Falar com a Camilli
                  </WhatsAppButton>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section section--tint">
          <div className="shell">
            <div className="center">
              <Reveal>
                <span className="eyebrow eyebrow--center">Continue lendo</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="title">
                  Outros guias
                  <span className="script">do bastidor</span>
                </h2>
              </Reveal>
            </div>

            <div className="post-grid" style={{ marginTop: 'clamp(32px,5vh,52px)' }}>
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={0.1 + i * 0.08}>
                  <Link href={`/conteudos/${p.slug}/`} className="post-card">
                    <div className="post-card__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt={p.coverAlt} loading="lazy" width={800} height={500} />
                    </div>
                    <div className="post-card__body">
                      <div className="post-card__meta">
                        <span>{p.category}</span>
                        <i className="dot" />
                        <span>{p.readingTime} min</span>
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
      )}

      <CtaSection />
    </>
  );
}
