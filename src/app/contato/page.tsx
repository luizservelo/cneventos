import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { JsonLd } from '@/components/JsonLd';
import { IconInstagram, IconWhatsApp } from '@/components/Icons';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';
import { cities } from '@/lib/cities';

export const metadata: Metadata = pageMeta({
  title: 'Contato — CN Assessoria de Eventos',
  description: `Fale com a Camilli pelo WhatsApp (${site.phone}) e receba um orçamento de assessoria ou cerimonial para o seu evento em Curitiba e região.`,
  path: '/contato/',
  keywords: ['contato assessoria de eventos curitiba', 'orçamento cerimonial casamento curitiba'],
});

const steps = [
  {
    n: '01',
    t: 'Você manda a mensagem',
    d: 'Data, cidade, tipo de evento e número aproximado de convidados. Se ainda não tiver tudo definido, tudo bem — a gente organiza junto.',
  },
  {
    n: '02',
    t: 'Conversamos sobre o formato',
    d: 'Em poucas perguntas fica claro se o seu caso pede cerimonial do dia, assessoria parcial ou completa. Sem empurrar pacote maior.',
  },
  {
    n: '03',
    t: 'Você recebe a proposta',
    d: 'Escopo detalhado, valores e condições. Se fizer sentido, marcamos a reunião de alinhamento e o planejamento começa.',
  },
];

export default function ContatoPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Contato', path: '/contato/' },
        ])}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Vamos conversar</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Vamos realizar
              <span className="script">seu evento?</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              Será um prazer fazer parte deste momento único e transformá-lo em memórias que ficarão
              para sempre.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <WhatsAppButton message="Olá, Camilli! Vim pela página de contato do site e quero falar sobre o meu evento.">
                {site.phone}
              </WhatsAppButton>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn">
                <IconInstagram aria-hidden="true" />
                {site.instagramHandle}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Contato</span>
            </nav>
          </Reveal>
        </div>
      </header>

      {/* como funciona o primeiro contato */}
      <section className="section">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Primeiro contato</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Como funciona
              <span className="script">daqui pra frente</span>
            </h2>
          </Reveal>

          <div className="grid-3" style={{ marginTop: 44, textAlign: 'left' }}>
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={0.14 + i * 0.08}>
                <article className="card">
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 34,
                      color: 'var(--rose-soft)',
                      lineHeight: 1,
                      marginBottom: 14,
                    }}
                  >
                    {s.n}
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* atalhos de WhatsApp por intenção */}
      <section className="section section--tint">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Atalhos</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Já sei o que
              <span className="script">quero falar</span>
            </h2>
          </Reveal>

          <div className="grid-2" style={{ marginTop: 44, textAlign: 'left' }}>
            {[
              {
                t: 'Quero orçamento de casamento',
                m: 'Olá, Camilli! Quero orçamento de assessoria para o meu casamento. Data e cidade:',
              },
              {
                t: 'Quero orçamento de 15 anos',
                m: 'Olá, Camilli! Quero orçamento de cerimonial para uma festa de 15 anos. Data e cidade:',
              },
              {
                t: 'Evento corporativo',
                m: 'Olá, Camilli! Preciso de assessoria para um evento corporativo. Data, cidade e formato:',
              },
              {
                t: 'Meu evento é fora de Curitiba',
                m: 'Olá, Camilli! Meu evento é fora de Curitiba. Vocês atendem nessa cidade?',
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={0.14 + i * 0.06}>
                <a
                  href={whatsappLink(c.m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card--row"
                  data-cta="whatsapp-intent"
                >
                  <span className="card__icon">
                    <IconWhatsApp style={{ width: 22, height: 22, color: 'var(--terra)' }} aria-hidden="true" />
                  </span>
                  <span>
                    <h3 style={{ letterSpacing: 2 }}>{c.t}</h3>
                    <p style={{ marginTop: 6 }}>Abre o WhatsApp com a mensagem pronta.</p>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* onde atendemos */}
      <section className="section">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Área de atendimento</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Base em Curitiba
              <span className="script">agenda aberta pro Brasil</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              Atendimento presencial em {site.region}. Para eventos fora da base, trabalhamos com
              destination wedding: deslocamento, hospedagem e diárias da equipe entram no orçamento.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="city-chips">
              {cities.map((c) => (
                <Link key={c.slug} href={`/assessoria-de-eventos/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
