import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { PostCard } from '@/components/PostCard';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { getAllPosts, getPostsByEventType } from '@/lib/posts';
import { EVENT_TYPES, isEventType } from '@/lib/taxonomy';

type Params = { params: Promise<{ tipo: string }> };

export function generateStaticParams() {
  const posts = getAllPosts();
  return EVENT_TYPES.filter((t) => posts.some((p) => p.eventType === t.slug)).map((t) => ({ tipo: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { tipo } = await params;
  const type = EVENT_TYPES.find((t) => t.slug === tipo);
  if (!type) return {};
  return pageMeta({
    title: `Conteúdos sobre ${type.label}`,
    description: `${type.description} Guias e checklists da CN Assessoria de Eventos, de Curitiba.`,
    path: `/conteudos/tipo/${type.slug}/`,
  });
}

export default async function TipoPage({ params }: Params) {
  const { tipo } = await params;
  if (!isEventType(tipo)) notFound();
  const type = EVENT_TYPES.find((t) => t.slug === tipo)!;
  const posts = getPostsByEventType(tipo);
  if (posts.length === 0) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Conteúdos', path: '/conteudos/' },
          { name: type.label, path: `/conteudos/tipo/${type.slug}/` },
        ])}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Conteúdos</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Conteúdos sobre
              <span className="script">{type.label}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">{type.description}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <Link href="/conteudos/">Conteúdos</Link>
              <span>/</span>
              <span>{type.label}</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell">
          <div className="post-grid">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={0.06 + (i % 3) * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection message={`Olá, Camilli! Vi os conteúdos sobre ${type.label.toLowerCase()} e quero falar sobre o meu evento.`} />
    </>
  );
}
