import Link from 'next/link';
import { Reveal } from './Reveal';
import { cities } from '@/lib/cities';
import {
  IconCalm,
  IconChecklist,
  IconClock,
  IconDiamond,
  IconHeart,
  IconLeaf,
  IconPeople,
  IconShield,
  IconStopwatch,
} from './Icons';

/* ----------------------------------- pilares ---------------------------- */

const pillars = [
  { Icon: IconHeart, name: 'Paixão', desc: 'que me move' },
  { Icon: IconChecklist, name: 'Organização', desc: 'que transforma' },
  { Icon: IconPeople, name: 'Experiência', desc: 'que acolhe' },
  { Icon: IconLeaf, name: 'Leveza', desc: 'que permanece' },
];

export function Pillars() {
  return (
    <section className="section section--tint">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">O que me guia</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Quatro pilares
            <span className="script">em cada evento</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">Cada detalhe nasce de um jeito de cuidar.</p>
        </Reveal>

        <div className="grid-4" style={{ marginTop: 'clamp(40px,6vh,64px)' }}>
          {pillars.map(({ Icon, name, desc }, i) => (
            <Reveal key={name} direction="zoom" delay={0.2 + i * 0.08}>
              <div className="pillar">
                <div className="pillar__icon" style={{ animationDelay: `${i * 0.5}s` }}>
                  <Icon aria-hidden="true" />
                </div>
                <div className="pillar__name">{name}</div>
                <div className="pillar__desc">{desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- benefícios --------------------------- */

const benefits = [
  { Icon: IconCalm, name: 'Menos estresse', desc: 'Mais tranquilidade' },
  { Icon: IconClock, name: 'Mais tempo', desc: 'Para o que importa' },
  { Icon: IconShield, name: 'Resultado impecável', desc: 'Do início ao fim' },
];

export function Benefits() {
  return (
    <section className="section">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">O que você ganha</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Você vive o dia
            <span className="script">nós cuidamos do resto</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">
            Bastidores organizados para que a sua única lembrança do dia seja a emoção.
          </p>
        </Reveal>

        <div className="grid-3" style={{ marginTop: 'clamp(40px,6vh,64px)' }}>
          {benefits.map(({ Icon, name, desc }, i) => (
            <Reveal key={name} delay={0.2 + i * 0.08}>
              <div className="pillar">
                <Icon aria-hidden="true" style={{ width: 30, height: 30, color: 'var(--terra)', margin: '0 auto 16px' }} />
                <div className="pillar__name">{name}</div>
                <div className="pillar__desc">{desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- serviços ----------------------------- */

export const services = [
  {
    slug: 'cerimonial-do-dia',
    Icon: IconStopwatch,
    name: 'Cerimonial do dia',
    summary:
      'Ideal para quem já contratou os fornecedores e deseja ter a tranquilidade de uma profissional no dia do evento, coordenando tudo com excelência.',
    items: [
      'Reunião de alinhamento',
      'Cronograma do dia',
      'Coordenação da equipe e fornecedores',
      'Gestão de imprevistos',
    ],
  },
  {
    slug: 'assessoria-parcial',
    Icon: IconChecklist,
    name: 'Assessoria parcial',
    summary:
      'Acompanhamento desde o início do planejamento até os últimos detalhes antes do grande dia, com olhar estratégico em cada etapa.',
    items: [
      'Planejamento estratégico',
      'Indicação de fornecedores',
      'Acompanhamento das contratações',
      'Organização e cronograma',
      'Coordenação no dia do evento',
    ],
  },
  {
    slug: 'assessoria-completa',
    Icon: IconDiamond,
    name: 'Assessoria completa',
    summary:
      'Do sonho à realização. Cuidamos de cada etapa para que seu evento seja perfeito em todos os detalhes, do primeiro encontro ao último abraço.',
    items: [
      'Planejamento completo',
      'Gestão de fornecedores e contratos',
      'Coordenação total do evento',
      'Acompanhamento exclusivo',
    ],
  },
];

export function Services({ tint = false }: { tint?: boolean }) {
  return (
    <section className={`section ${tint ? 'section--tint' : ''}`} id="servicos">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">Como funciona</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Nossos
            <span className="script">serviços</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">Cada evento tem o seu ritmo. Cada noiva, o seu momento.</p>
        </Reveal>

        <div className="grid-3" style={{ marginTop: 'clamp(40px,6vh,64px)', textAlign: 'left' }}>
          {services.map(({ Icon, name, summary, items, slug }, i) => (
            <Reveal key={slug} delay={0.2 + i * 0.1}>
              <article className="card" id={slug}>
                <div className="card__icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{name}</h3>
                <p>{summary}</p>
                <ul className="checks">
                  {items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <div className="ribbon">Serviços personalizados para o seu evento dos sonhos</div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- galeria ------------------------------ */

const gallery = [
  { src: '/images/equipe.jpg', alt: 'Equipe da CN Assessoria diante da decoração floral do evento' },
  { src: '/images/debutante.jpg', alt: 'Debutante de vestido azul ao lado da cerimonialista' },
  { src: '/images/debutante-danca.jpg', alt: 'Cerimonialista conduzindo a debutante para a valsa' },
  { src: '/images/equipe-completa.jpg', alt: 'Equipe completa e fornecedores no salão decorado' },
];

export function Gallery() {
  return (
    <section className="section section--tint">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">Bastidores</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Momentos que
            <span className="script">já cuidamos</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">
            Casamentos, debutantes e celebrações — equipe presente do início ao fim.
          </p>
        </Reveal>

        <div className="gallery">
          {gallery.map((g, i) => (
            <Reveal key={g.src} direction="zoom" delay={0.2 + i * 0.08}>
              <figure className={`photo ${i % 2 === 0 ? 'photo--arch-soft' : 'photo--rounded'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="lazy" width={720} height={960} />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- cidades ------------------------------- */

export function CitiesStrip() {
  return (
    <section className="section">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">Onde atendemos</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Curitiba, região
            <span className="script">e onde seu evento for</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">
            A base é Curitiba e a região metropolitana. Para destination weddings — litoral,
            Santa Catarina, serra ou a fazenda da família — a CN viaja com o casal, com deslocamento
            e diárias combinados no orçamento.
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
  );
}

/* ----------------------------------- FAQ -------------------------------- */

export const homeFaqs = [
  {
    q: 'Qual a diferença entre cerimonial e assessoria?',
    a: 'O cerimonial do dia atua na reta final: alinhamento, cronograma e coordenação total no dia do evento, para quem já contratou os fornecedores. A assessoria acompanha o planejamento antes disso — parcial, a partir de um ponto do processo; completa, do primeiro encontro ao último abraço.',
  },
  {
    q: 'Com quanto tempo de antecedência devo contratar a assessoria?',
    a: 'Para assessoria completa, o ideal é de 10 a 12 meses antes. Para assessoria parcial, entre 4 e 6 meses. O cerimonial do dia pode ser fechado com 60 a 90 dias, desde que a agenda da data ainda esteja livre — datas de outubro a março costumam fechar primeiro.',
  },
  {
    q: 'Vocês atendem eventos fora de Curitiba?',
    a: 'Sim. A base é Curitiba e a região metropolitana, mas atendemos litoral do Paraná, Santa Catarina e destination weddings em outros estados. Nesses casos, deslocamento, hospedagem e diárias da equipe entram no orçamento e a agenda é limitada por mês.',
  },
  {
    q: 'A assessoria substitui a decoração ou o buffet?',
    a: 'Não. A assessoria coordena todos os fornecedores — decoração, buffet, foto, som, cerimonial religioso — mas não executa esses serviços. Indicamos profissionais já testados em evento real e acompanhamos as contratações.',
  },
  {
    q: 'Quanto custa contratar uma assessoria de eventos?',
    a: 'O valor depende do formato (cerimonial, parcial ou completa), do número de convidados, da cidade e da data. O orçamento é sempre personalizado — chame no WhatsApp com a data e o local do evento e retornamos com a proposta.',
  },
];

export function Faq({ faqs = homeFaqs, tint = true }: { faqs?: { q: string; a: string }[]; tint?: boolean }) {
  return (
    <section className={`section ${tint ? 'section--tint' : ''}`}>
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">Dúvidas frequentes</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            Perguntas que
            <span className="script">sempre chegam</span>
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
  );
}
