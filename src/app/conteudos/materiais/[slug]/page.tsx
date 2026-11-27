import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PrintButton } from '@/components/PrintButton';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { getMaterials, isMaterialDraft } from '@/lib/materials';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getMaterials().map((m) => ({ slug: m.slug }));
}

function find(slug: string) {
  return getMaterials().find((m) => m.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const m = find(slug);
  if (!m) return {};
  return {
    ...pageMeta({ title: m.title, description: m.description, path: `/conteudos/materiais/${m.slug}/` }),
    ...(isMaterialDraft(m) ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function MaterialPage({ params }: Params) {
  const { slug } = await params;
  const m = find(slug);
  if (!m) notFound();
  const draft = isMaterialDraft(m);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Conteúdos', path: '/conteudos/' },
          { name: 'Materiais', path: '/conteudos/materiais/' },
          { name: m.title, path: `/conteudos/materiais/${m.slug}/` },
        ])}
      />

      {draft && (
        <div className="draft-banner no-print" role="status">
          Rascunho — em revisão. Esta página não é indexada e não aparece no site publicado.
        </div>
      )}

      <section className="section printable">
        <div className="shell">
          <div className="article">
            <nav className="breadcrumb no-print" aria-label="Você está em" style={{ justifyContent: 'flex-start' }}>
              <Link href="/conteudos/">Conteúdos</Link>
              <span>/</span>
              <Link href="/conteudos/materiais/">Materiais</Link>
            </nav>

            <h1 className="printable__title">{m.title}</h1>
            <p className="lead">{m.description}</p>

            <div className="btn-row no-print">
              <PrintButton />
              <Link href={`/conteudos/${m.relatedPost}/`} className="btn">
                Ler o artigo completo
              </Link>
            </div>

            {m.sections.map((s) => (
              <section key={s.heading} className="printable__section">
                <h2>{s.heading}</h2>
                <ul className="checklist">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}

            <p className="printable__footer">
              {site.name} · {site.phone} · {site.instagramHandle}
            </p>

            <div className="btn-row no-print">
              <WhatsAppButton message={`Olá, Camilli! Usei o material "${m.title}" e quero ajuda com o meu evento.`}>
                Quer ajuda com isso? Fale com a Camilli
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
