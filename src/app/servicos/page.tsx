import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { Benefits, Faq, Services, homeFaqs } from '@/components/Sections';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Serviços de assessoria e cerimonial de eventos',
  description:
    'Cerimonial do dia, assessoria parcial e assessoria completa para casamentos, debutantes e eventos corporativos em Curitiba e região. Veja o que entra em cada formato.',
  path: '/servicos/',
  keywords: [
    'cerimonial do dia curitiba',
    'assessoria parcial casamento',
    'assessoria completa casamento curitiba',
    'quanto custa assessoria de casamento',
  ],
});

const comparison = [
  { feature: 'Reunião de alinhamento', cer: true, par: true, com: true },
  { feature: 'Cronograma do dia', cer: true, par: true, com: true },
  { feature: 'Coordenação no dia do evento', cer: true, par: true, com: true },
  { feature: 'Gestão de imprevistos', cer: true, par: true, com: true },
  { feature: 'Planejamento estratégico', cer: false, par: true, com: true },
  { feature: 'Indicação de fornecedores', cer: false, par: true, com: true },
  { feature: 'Acompanhamento das contratações', cer: false, par: true, com: true },
  { feature: 'Gestão de contratos', cer: false, par: false, com: true },
  { feature: 'Acompanhamento exclusivo do início ao fim', cer: false, par: false, com: true },
];

export default function ServicosPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Serviços', path: '/servicos/' },
          ]),
          faqSchema(homeFaqs),
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Como funciona</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Nossos
              <span className="script">serviços</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              Cada evento tem o seu ritmo. Cada noiva, o seu momento. Escolha o formato pelo tanto de
              caminho que você quer percorrer sozinha.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Serviços</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <Services />

      {/* comparativo */}
      <section className="section section--tint">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Comparativo</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              O que entra
              <span className="script">em cada formato</span>
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="table-wrap">
              <table
                style={{
                  width: '100%',
                  minWidth: 560,
                  borderCollapse: 'collapse',
                  background: 'var(--white)',
                  border: '1px solid var(--line)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  textAlign: 'left',
                  fontSize: 14,
                }}
              >
                <thead>
                  <tr style={{ background: 'var(--cream-deep)' }}>
                    {['', 'Cerimonial do dia', 'Parcial', 'Completa'].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: '16px 18px',
                          fontSize: 10.5,
                          letterSpacing: 2,
                          textTransform: 'uppercase',
                          color: 'var(--terra)',
                          fontWeight: 500,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.feature} style={{ borderTop: '1px solid var(--line)' }}>
                      <td style={{ padding: '14px 18px', color: 'var(--ink)' }}>{row.feature}</td>
                      {[row.cer, row.par, row.com].map((v, i) => (
                        <td
                          key={i}
                          style={{
                            padding: '14px 18px',
                            color: v ? 'var(--terra)' : 'var(--line)',
                            fontSize: 16,
                          }}
                        >
                          {v ? '✓' : '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="lead">
              Não sabe qual formato é o seu? Me chama no WhatsApp com a data e o local — em poucas
              perguntas a gente descobre junto.
            </p>
          </Reveal>
          <Reveal delay={0.34}>
            <div className="btn-row">
              <WhatsAppButton message="Olá, Camilli! Vi a página de serviços e queria entender qual formato de assessoria faz sentido pro meu evento.">
                Descobrir meu formato
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </section>

      <Benefits />

      {/* tipos de evento */}
      <section className="section section--tint">
        <div className="shell center">
          <Reveal>
            <span className="eyebrow eyebrow--center">Tipos de evento</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="title">
              Celebrações que
              <span className="script">a CN conduz</span>
            </h2>
          </Reveal>

          <div className="grid-3" style={{ marginTop: 44, textAlign: 'left' }}>
            {[
              {
                t: 'Casamentos',
                d: 'Do civil ao religioso, da chácara ao salão. Cronograma da cerimônia à pista, coordenação de todos os fornecedores e apoio direto aos noivos e às famílias.',
              },
              {
                t: 'Debutantes',
                d: 'Entrada, valsa, homenagens e pista. Ensaio prévio, coordenação da corte e um roteiro que dá conta da emoção da família sem atrasar a festa.',
              },
              {
                t: 'Eventos corporativos',
                d: 'Confraternizações, inaugurações e convenções. Credenciamento, timing de palco, coordenação de fornecedores e ponte com o time de marketing.',
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={0.14 + i * 0.08}>
                <article className="card">
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq tint={false} />

      <CtaSection
        eyebrow="Orçamento"
        title="Quer saber"
        script="o investimento?"
        text={`O valor depende do formato, do número de convidados, da cidade e da data. Me manda esses dados no WhatsApp (${site.phone}) e eu retorno com a proposta.`}
        message="Olá, Camilli! Quero um orçamento de assessoria. Data, cidade e número de convidados do meu evento:"
      />
    </>
  );
}
