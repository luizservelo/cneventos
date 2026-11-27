import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, definedTermSetSchema, pageMeta } from '@/lib/seo';
import { GLOSSARY } from '@/lib/glossary';

export const metadata: Metadata = pageMeta({
  title: 'Glossário de eventos: cerimonial, assessoria e mais',
  description:
    'O que é cerimonial, assessoria parcial, plano B, visita técnica, taxa de rolha e outros termos de casamento e eventos — explicados em poucas linhas.',
  path: '/conteudos/glossario/',
  keywords: ['o que é cerimonial', 'o que é assessoria de casamento', 'termos de casamento', 'glossário eventos'],
});

export default function GlossarioPage() {
  const letters = [...new Set(GLOSSARY.map((t) => t.term[0].toUpperCase()))];

  return (
    <>
      <JsonLd
        data={[
          definedTermSetSchema(GLOSSARY),
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Conteúdos', path: '/conteudos/' },
            { name: 'Glossário', path: '/conteudos/glossario/' },
          ]),
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Glossário</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Termos de eventos
              <span className="script">sem complicação</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">As palavras que aparecem em todo orçamento e contrato de evento, explicadas em poucas linhas.</p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <Link href="/conteudos/">Conteúdos</Link>
              <span>/</span>
              <span>Glossário</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell">
          <div className="article">
            <nav className="hub-nav" aria-label="Letras">
              {letters.map((l) => (
                <a key={l} href={`#letra-${l}`}>
                  {l}
                </a>
              ))}
            </nav>

            <dl className="glossary">
              {GLOSSARY.map((t, i) => {
                const letter = t.term[0].toUpperCase();
                const first = i === 0 || GLOSSARY[i - 1].term[0].toUpperCase() !== letter;
                return (
                  <div key={t.slug} id={t.slug} className="glossary__item">
                    {first && <span id={`letra-${letter}`} className="glossary__letter">{letter}</span>}
                    <dt>{t.term}</dt>
                    <dd>
                      {t.definition}
                      {t.related && (
                        <>
                          {' '}
                          <Link href={t.related}>Saiba mais →</Link>
                        </>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      <CtaSection message="Olá, Camilli! Vi o glossário no site e fiquei com uma dúvida sobre o meu evento." />
    </>
  );
}
