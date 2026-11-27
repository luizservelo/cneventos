import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { PartnerForm } from '@/components/PartnerForm';
import { breadcrumbSchema, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Seja fornecedor parceiro da CN Assessoria — Curitiba',
  description:
    'Fotógrafo, buffet, decoração, DJ, espaço ou doces em Curitiba e região? Conheça como a CN Assessoria trabalha com fornecedores e envie seu contato.',
  path: '/seja-parceiro/',
  keywords: ['ser fornecedor de casamento curitiba', 'parceria assessoria de eventos', 'fornecedores de eventos curitiba'],
});

const expectations = [
  { title: 'Pontualidade', text: 'Chegar e montar no horário do cronograma — o dia inteiro depende disso.' },
  { title: 'Comunicação', text: 'Responder com clareza antes do evento e avisar cedo qualquer mudança.' },
  { title: 'Respeito ao cronograma', text: 'Seguir o roteiro combinado e alinhar com a assessoria antes de improvisar.' },
];

export default function SejaParceiroPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Seja parceiro', path: '/seja-parceiro/' },
        ])}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Fornecedores</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Seja fornecedor
              <span className="script">parceiro</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              A CN indica fornecedores que já viu trabalhar em evento real. Se você quer fazer parte dessa rede, conta
              um pouco do seu trabalho.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Seja parceiro</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell">
          <div className="article">
            <Reveal>
              <h2>Como a CN trabalha com fornecedores</h2>
              <p className="lead">
                Nossa rede é testada em evento real, não é catálogo. Cada indicação parte de quem já mostrou, no
                bastidor, que cumpre o combinado. Por isso a conversa começa pelo WhatsApp: a Camilli quer entender
                como você trabalha antes de qualquer indicação.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 style={{ marginTop: 40 }}>O que esperamos de um parceiro</h2>
              <ul className="partner-expect">
                {expectations.map((e) => (
                  <li key={e.title}>
                    <strong>{e.title}.</strong> {e.text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <h2 style={{ marginTop: 40 }}>Envie seu contato</h2>
              <PartnerForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
