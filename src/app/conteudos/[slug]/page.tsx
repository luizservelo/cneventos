import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { ArticleFaq } from '@/components/ArticleFaq';
import { StageCta } from '@/components/StageCta';
import { articleSchema, breadcrumbSchema, faqSchema, pageMeta } from '@/lib/seo';
import { formatDate, getAllPosts, getPillarChildren, getPost, getRelatedPosts } from '@/lib/posts';
import { unlinkUnpublished } from '@/lib/unpublished-links';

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
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    other: { 'article:published_time': post.date, ...(post.updated ? { 'article:modified_time': post.updated } : {}) },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category);
  const children = post.isPillar ? getPillarChildren(post.slug) : [];
  const parent = post.pillar ? getAllPosts().find((p) => p.slug === post.pillar) : undefined;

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
          ...(post.faq.length ? [faqSchema(post.faq)] : []),
        ]}
      />

      {post.draft && (
        <div className="draft-banner" role="status">
          Rascunho — em revisão. Esta página não é indexada e não aparece no site publicado.
        </div>
      )}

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
            <p className="byline">
              Por <Link href="/sobre/">Camilli, cerimonialista da CN Assessoria</Link> · Publicado em{' '}
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && (
                <>
                  {' '}
                  · Atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </>
              )}{' '}
              · {post.readingTime} min de leitura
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
            {post.tldr && (
              <aside className="tldr" aria-label="Resposta rápida">
                <strong>Resposta rápida</strong>
                <p>{post.tldr}</p>
              </aside>
            )}

            <Reveal direction="zoom">
              <figure className="article__cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.cover} alt={post.coverAlt} width={1200} height={675} fetchPriority="high" />
              </figure>
            </Reveal>

            {parent && (
              <p className="pillar-link">
                Parte do guia: <Link href={`/conteudos/${parent.slug}/`}>{parent.title}</Link>
              </p>
            )}

            <div className="prose" dangerouslySetInnerHTML={{ __html: unlinkUnpublished(post.html) }} />

            {children.length > 0 && (
              <nav className="pillar-children" aria-label="Neste guia">
                <h2>Neste guia</h2>
                <ul>
                  {children.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/conteudos/${c.slug}/`}>{c.title}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <ArticleFaq faq={post.faq} />
            <StageCta stage={post.stage} postTitle={post.title} />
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
                  <PostCard post={p} />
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
