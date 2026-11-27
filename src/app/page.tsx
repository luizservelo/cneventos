import Link from 'next/link';
import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CtaSection } from '@/components/CtaSection';
import { Benefits, CitiesStrip, Faq, Gallery, Pillars, Services, homeFaqs } from '@/components/Sections';
import { JsonLd } from '@/components/JsonLd';
import { faqSchema, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { getAllPosts, formatDate } from '@/lib/posts';

export const metadata: Metadata = pageMeta({
  title: `Assessoria e Cerimonial de Casamento em ${site.city} | ${site.name}`,
  description:
    'Assessoria e cerimonial para casamentos, debutantes e eventos corporativos em Curitiba e região. Cronograma, fornecedores e imprevistos por nossa conta — você só vive o dia.',
  path: '/',
  keywords: [
    'assessoria de eventos curitiba',
    'cerimonial de casamento curitiba',
    'assessoria de casamento curitiba',
    'cerimonialista curitiba',
    'assessoria 15 anos curitiba',
  ],
});

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ------------------------------- hero ------------------------------ */}
      <section className="hero">
        <div className="hero__inner">
          <Reveal duration={0.9}>
            <div className="logo-mark">
              <div className="logo-mark__cn">
                C<span>N</span>
              </div>
              <div className="logo-mark__under">Assessoria de Eventos</div>
              <div className="logo-mark__rule" />
            </div>
          </Reveal>

          <Reveal delay={0.15} duration={0.9}>
            <h1>
              Transformo sonhos em
              <span className="script">experiências memoráveis</span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="hero__sub">
              Assessoria e cerimonial para casamentos, debutantes e eventos corporativos em{' '}
              {site.region}. Do primeiro encontro ao último abraço.
            </p>
          </Reveal>

          <Reveal delay={0.42}>
            <div className="btn-row">
              <WhatsAppButton message="Olá, Camilli! Vim pelo site da CN Assessoria e quero um orçamento para o meu evento.">
                Pedir orçamento
              </WhatsAppButton>
              <Link href="/servicos/" className="btn">
                Conhecer os serviços
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.54}>
            <p className="handle">
              {site.instagramHandle} · {site.phone}
            </p>
          </Reveal>
        </div>

        <div className="hero__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-noiva.jpg"
            alt="Cerimonialista da CN Assessoria segurando o buquê da noiva antes da cerimônia"
            width={847}
            height={1280}
            fetchPriority="high"
          />
        </div>
      </section>

      {/* ------------------------------ quem sou --------------------------- */}
      <section className="section">
        <div className="shell split">
          <div>
            <Reveal>
              <span className="eyebrow">Quem sou eu</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="title">
                Olá, me chamo
                <span className="script">Camilli</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="lead">
                Atuo na área de eventos há pouco mais de um ano, mas desde muito antes dos 20 anos
                sempre fui apaixonada por organização de eventos — corporativos, sociais e familiares.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="lead">
                Sempre estive envolvida em toda a parte de organização e execução, e foi essa paixão
                que me levou a transformar o que era hobby em profissão.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <p className="lead">
                O primeiro curso foi por amor e curiosidade, e acabou se tornando algo muito maior:
                hoje é a profissão que me realiza e pela qual sou completamente apaixonada.
              </p>
            </Reveal>
            <Reveal delay={0.36}>
              <div className="btn-row">
                <Link href="/sobre/" className="btn">
                  Minha história completa
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="split__media">
            <Reveal direction="right" delay={0.15}>
              <figure className="photo photo--arch">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/quem-sou-eu.jpg"
                  alt="Camilli, cerimonialista da CN Assessoria, ao lado da noiva no dia do casamento"
                  loading="lazy"
                  width={1086}
                  height={1448}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <Pillars />

      {/* --------------------------- por que contratar --------------------- */}
      <section className="section">
        <div className="shell split split--reverse">
          <div>
            <Reveal>
              <span className="eyebrow">Por que contratar uma</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="title">
                Assessoria
                <span className="script">de eventos?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="lead">
                Seu evento é único e merece ser vivido com tranquilidade, sem preocupações e sem
                imprevistos.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="lead">
                A assessoria existe para cuidar de cada detalhe, antecipar soluções e garantir que
                tudo aconteça como deve ser: com organização, bom gosto e segurança.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <p className="lead">
                Enquanto você aproveita cada momento ao lado de quem importa, nós cuidamos de tudo
                nos bastidores.
              </p>
            </Reveal>
            <Reveal delay={0.36}>
              <blockquote className="quote">Sua única preocupação será ser feliz.</blockquote>
            </Reveal>
          </div>

          <div className="split__media" style={{ display: 'grid', gap: 18 }}>
            <Reveal direction="left" delay={0.15}>
              <figure className="photo photo--arch-soft photo--wide">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/chegada-noiva.jpg"
                  alt="Assessora ajudando a noiva a descer do carro na chegada ao espaço do casamento"
                  loading="lazy"
                  width={1448}
                  height={1086}
                />
              </figure>
            </Reveal>
            <Reveal direction="left" delay={0.25}>
              <figure className="photo photo--rounded" style={{ aspectRatio: '16 / 9' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/abraco.jpg"
                  alt="Noiva emocionada abraçando a cerimonialista antes da cerimônia"
                  loading="lazy"
                  width={1086}
                  height={1448}
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <Benefits />
      <Services tint />
      <Gallery />
      <CitiesStrip />

      {/* ------------------------------- blog ------------------------------ */}
      {posts.length > 0 && (
        <section className="section section--tint">
          <div className="shell">
            <div className="center">
              <Reveal>
                <span className="eyebrow eyebrow--center">Conteúdos</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="title">
                  Guias para
                  <span className="script">planejar sem sufoco</span>
                </h2>
              </Reveal>
            </div>

            <div className="post-grid" style={{ marginTop: 'clamp(36px,5vh,56px)' }}>
              {posts.map((p, i) => (
                <Reveal key={p.slug} delay={0.12 + i * 0.08}>
                  <Link href={`/conteudos/${p.slug}/`} className="post-card">
                    <div className="post-card__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt={p.coverAlt} loading="lazy" width={800} height={500} />
                    </div>
                    <div className="post-card__body">
                      <div className="post-card__meta">
                        <span>{p.category}</span>
                        <i className="dot" />
                        <span>{formatDate(p.date)}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <span className="post-card__more">Ler artigo →</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="center">
              <Reveal delay={0.3}>
                <div className="btn-row">
                  <Link href="/conteudos/" className="btn">
                    Ver todos os artigos
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <Faq tint={false} />
      <CtaSection />
    </>
  );
}
