import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { getMaterials, isMaterialDraft } from '@/lib/materials';

export const metadata: Metadata = pageMeta({
  title: 'Materiais para imprimir: checklists e modelos de evento',
  description:
    'Modelos de cronograma e checklists de casamento prontos para imprimir ou salvar em PDF, feitos por quem trabalha no bastidor.',
  path: '/conteudos/materiais/',
  keywords: ['modelo cronograma casamento', 'checklist casamento pdf', 'planilha casamento'],
});

export default function MateriaisPage() {
  const materials = getMaterials();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Conteúdos', path: '/conteudos/' },
          { name: 'Materiais', path: '/conteudos/materiais/' },
        ])}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Materiais</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Para imprimir
              <span className="script">e ir riscando</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">Modelos e checklists gratuitos. Abra, imprima ou salve em PDF — sem cadastro.</p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <Link href="/conteudos/">Conteúdos</Link>
              <span>/</span>
              <span>Materiais</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell">
          <div className="post-grid">
            {materials.map((m, i) => (
              <Reveal key={m.slug} delay={0.06 + (i % 3) * 0.08}>
                <Link href={`/conteudos/materiais/${m.slug}/`} className="post-card">
                  <div className="post-card__body">
                    <div className="post-card__meta">
                      <span>{isMaterialDraft(m) ? 'Rascunho' : 'Para imprimir'}</span>
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.description}</p>
                    <span className="post-card__more">Abrir material →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection message="Olá, Camilli! Baixei um material do site e queria ajuda com o meu evento." />
    </>
  );
}
