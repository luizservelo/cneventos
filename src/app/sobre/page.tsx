import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { CtaSection } from '@/components/CtaSection';
import { Pillars } from '@/components/Sections';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, pageMeta, personSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Sobre a Camilli — cerimonialista em Curitiba',
  description:
    'Conheça a Camilli, cerimonialista à frente da CN Assessoria de Eventos. Paixão por organização, olhar para o detalhe e presença do primeiro encontro ao último abraço.',
  path: '/sobre/',
  image: '/images/quem-sou-eu.jpg',
  keywords: ['cerimonialista curitiba', 'camilli cn assessoria', 'assessora de eventos curitiba'],
});

export default function SobrePage() {
  return (
    <>
      <JsonLd
        data={[
          personSchema(),
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Sobre', path: '/sobre/' },
          ]),
        ]}
      />

      <header className="pagehead">
        <div className="shell">
          <Reveal>
            <span className="eyebrow eyebrow--center">Quem sou eu</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="title">
              Olá, me chamo
              <span className="script">Camilli</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <nav className="breadcrumb" aria-label="Você está em">
              <Link href="/">Início</Link>
              <span>/</span>
              <span>Sobre</span>
            </nav>
          </Reveal>
        </div>
      </header>

      <section className="section">
        <div className="shell split">
          <div>
            <Reveal>
              <p className="lead" style={{ marginTop: 0 }}>
                Atuo na área de eventos há pouco mais de um ano, mas desde muito antes dos 20 anos
                sempre fui apaixonada por organização de eventos — corporativos, sociais e familiares.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead">
                Sempre estive envolvida em toda a parte de organização e execução, e foi essa paixão
                que me levou a transformar o que era hobby em profissão.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="lead">
                O primeiro curso foi por amor e curiosidade, e acabou se tornando algo muito maior:
                hoje é a profissão que me realiza e pela qual sou completamente apaixonada.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="quote">
                Transformo sonhos em experiências memoráveis.
              </blockquote>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="stat-row">
                <div className="stat">
                  <div className="stat__n">100%</div>
                  <div className="stat__l">Presença no dia do evento</div>
                </div>
                <div className="stat">
                  <div className="stat__n">3</div>
                  <div className="stat__l">Formatos de assessoria</div>
                </div>
                <div className="stat">
                  <div className="stat__n">{site.region.split(' e ')[0]}</div>
                  <div className="stat__l">Base de atendimento</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="split__media">
            <Reveal direction="right" delay={0.12}>
              <figure className="photo photo--arch">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quem-sou-eu.jpg"
                  alt="Camilli, cerimonialista da CN Assessoria de Eventos, acompanhando a noiva"
                  width={1086}
                  height={1448}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <Pillars />

      <section className="section">
        <div className="shell split split--reverse">
          <div>
            <Reveal>
              <span className="eyebrow">Como eu trabalho</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="title">
                Bastidores
                <span className="script">sem improviso</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="lead">
                Nenhum evento acontece bem por sorte. O que parece leve no dia é resultado de visita
                técnica, cronograma minuto a minuto, contato prévio com cada fornecedor e um plano B
                escrito para o que pode dar errado.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <ul className="checks">
                <li>
                  <b>Visita técnica</b> no espaço antes de fechar o roteiro — energia, acesso, banheiros,
                  plano de chuva.
                </li>
                <li>
                  <b>Cronograma detalhado</b> compartilhado com todos os fornecedores e com a família.
                </li>
                <li>
                  <b>Equipe uniformizada</b> e com rádio, presente da montagem ao desmonte.
                </li>
                <li>
                  <b>Gestão de imprevistos</b> resolvida nos bastidores — o casal só fica sabendo depois,
                  se quiser.
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="split__media" style={{ display: 'grid', gap: 18 }}>
            <Reveal direction="left" delay={0.14}>
              <figure className="photo photo--arch-soft photo--wide">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/equipe.jpg"
                  alt="Equipe da CN Assessoria uniformizada diante da decoração floral do evento"
                  loading="lazy"
                  width={960}
                  height={1280}
                />
              </figure>
            </Reveal>
            <Reveal direction="left" delay={0.24}>
              <figure className="photo photo--rounded" style={{ aspectRatio: '16 / 10' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/equipe-completa.jpg"
                  alt="Equipe completa da CN Assessoria com fornecedores no salão decorado"
                  loading="lazy"
                  width={960}
                  height={1280}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Bora começar?"
        title="Me conta sobre"
        script="o seu evento"
        text="Data, cidade e o que você já tem contratado. A partir daí eu te mostro qual formato de assessoria faz sentido — sem empurrar pacote."
        message="Olá, Camilli! Vi a página Sobre no site e queria te contar sobre o meu evento."
      />
    </>
  );
}
