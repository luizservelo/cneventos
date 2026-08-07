import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Services } from '@/components/Sections';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, pageMeta } from '@/lib/seo';
import { absoluteUrl, site } from '@/lib/site';
import { cities, getCity } from '@/lib/cities';

type Params = { params: Promise<{ cidade: string }> };

export function generateStaticParams() {
  return cities.map((c) => ({ cidade: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { cidade } = await params;
  const city = getCity(cidade);
  if (!city) return {};

  return pageMeta({
    title: `${city.headline} | ${site.name}`,
    description: city.intro.slice(0, 155),
    path: `/assessoria-de-eventos/${city.slug}/`,
    keywords: [
      `assessoria de eventos ${city.name.toLowerCase()}`,
      `cerimonial de casamento ${city.name.toLowerCase()}`,
      `assessoria de casamento ${city.name.toLowerCase()}`,
    ],
  });
}

export default async function CidadePage({ params }: Params) {
  const { cidade } = await params;
  const city = getCity(cidade);
  if (!city) notFound();

  const faqs = [
    {
      q: `A CN atende eventos em ${city.name}?`,
      a: city.expansion
        ? `Sim. ${city.name} é atendida no formato destination wedding: planejamento à distância com reuniões em vídeo, visita técnica presencial e equipe no local nos dias do evento. ${city.travelNote ?? ''}`.trim()
        : `Sim. ${city.name} está na área de atendimento presencial da CN Assessoria, com visita técnica no espaço antes de fechar o cronograma.`,
    },
    {
      q: `Quanto custa uma assessoria de casamento em ${city.name}?`,
      a: 'O valor varia conforme o formato (cerimonial do dia, parcial ou completa), o número de convidados e a data. O orçamento é personalizado — mande data e local no WhatsApp que retornamos com a proposta.',
    },
    {
      q: `Vocês fazem visita técnica no espaço em ${city.name}?`,
      a: 'Sim, e ela é obrigatória no nosso processo. É na visita que checamos energia, acesso de fornecedores, banheiros de apoio, ponto de chuva e tempo real de deslocamento — o cronograma só é fechado depois disso.',
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Onde atendemos', path: '/contato/' },
            { name: city.name, path: `/assessoria-de-eventos/${city.slug}/` },
          ]),
          faqSchema(faqs),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Assessoria e cerimonial de eventos',
            provider: { '@type': 'ProfessionalService', name: site.name, '@id': `${site.url}/#business` },
            areaServed: { '@type': 'City', name: city.name, address: { '@type': 'PostalAddress', addressRegion: city.state, addressCountry: 'BR' } },
            url: absoluteUrl(`/assessoria-de-eventos/${city.slug}/`),
          },
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">
              {city.expansion ? 'Destination wedding' : 'Área de atendimento'}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title" style={{ textTransform: 'none', letterSpacing: 0 }}>
              {city.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">{city.intro}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <WhatsAppButton
                message={`Olá, Camilli! Meu evento é em ${city.name}. Queria um orçamento de assessoria.`}
              >
                Orçamento para {city.name}
              </WhatsAppButton>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>{city.name}</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell split">
          <div>
            <Reveal>
              <span className="eyebrow">O que muda aqui</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="title">
                Detalhes que só quem
                <span className="script">trabalha na região sabe</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <ul className="checks">
                {city.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Reveal>
            {city.travelNote && (
              <Reveal delay={0.24}>
                <blockquote className="quote">{city.travelNote}</blockquote>
              </Reveal>
            )}
          </div>

          <div className="split__media">
            <Reveal direction="right" delay={0.14}>
              <figure className="photo photo--arch">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/chegada-noiva.jpg"
                  alt={`Cerimonialista da CN Assessoria recebendo a noiva em evento na região de ${city.name}`}
                  loading="lazy"
                  width={1448}
                  height={1086}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Onde acontecem</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Espaços que
              <span className="script">costumamos atender</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="city-chips">
              {city.venues.map((v) => (
                <span
                  key={v}
                  style={{
                    border: '1px solid var(--line)',
                    borderRadius: 999,
                    padding: '9px 20px',
                    fontSize: 11.5,
                    letterSpacing: 1.8,
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    background: 'var(--white)',
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </Reveal>
          {city.neighborhoods && (
            <Reveal delay={0.24}>
              <p className="lead" style={{ fontSize: 14 }}>
                Atendemos em toda a cidade, com presença frequente em{' '}
                {city.neighborhoods.join(', ')}.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <Services />

      <section className="section section--tint">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Dúvidas de quem casa em {city.name}</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Perguntas
              <span className="script">frequentes</span>
            </h2>
          </Reveal>
          <div className="faq">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={0.12 + i * 0.06}>
                <details>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Outras regiões</span>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="city-chips">
              {cities
                .filter((c) => c.slug !== city.slug)
                .map((c) => (
                  <Link key={c.slug} href={`/assessoria-de-eventos/${c.slug}/`}>
                    {c.name}
                  </Link>
                ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        eyebrow={city.name}
        title="Seu evento em"
        script={city.name}
        text={`Me manda a data e o espaço em ${city.name} — checo a agenda e te retorno com a proposta.`}
        message={`Olá, Camilli! Meu evento é em ${city.name}. Data e espaço:`}
      />
    </>
  );
}
