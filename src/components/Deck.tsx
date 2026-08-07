'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { WhatsAppButton } from './WhatsAppButton';
import {
  IconArrow,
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
import { site } from '@/lib/site';

const pillars = [
  { Icon: IconHeart, name: 'Paixão', desc: 'que me move' },
  { Icon: IconChecklist, name: 'Organização', desc: 'que transforma' },
  { Icon: IconPeople, name: 'Experiência', desc: 'que acolhe' },
  { Icon: IconLeaf, name: 'Leveza', desc: 'que permanece' },
];

const benefits = [
  { Icon: IconCalm, name: 'Menos estresse', desc: 'Mais tranquilidade' },
  { Icon: IconClock, name: 'Mais tempo', desc: 'Para o que importa' },
  { Icon: IconShield, name: 'Resultado impecável', desc: 'Do início ao fim' },
];

const services = [
  {
    Icon: IconStopwatch,
    name: 'Cerimonial do dia',
    summary:
      'Para quem já contratou os fornecedores e quer a tranquilidade de uma profissional no dia do evento.',
    items: ['Reunião de alinhamento', 'Cronograma do dia', 'Coordenação da equipe', 'Gestão de imprevistos'],
  },
  {
    Icon: IconChecklist,
    name: 'Assessoria parcial',
    summary:
      'Acompanhamento do início do planejamento aos últimos detalhes, com olhar estratégico em cada etapa.',
    items: [
      'Planejamento estratégico',
      'Indicação de fornecedores',
      'Acompanhamento das contratações',
      'Coordenação no dia',
    ],
  },
  {
    Icon: IconDiamond,
    name: 'Assessoria completa',
    summary: 'Do sonho à realização. Cada etapa cuidada, do primeiro encontro ao último abraço.',
    items: [
      'Planejamento completo',
      'Gestão de fornecedores e contratos',
      'Coordenação total do evento',
      'Acompanhamento exclusivo',
    ],
  },
];

const gallery = [
  { src: '/images/equipe.jpg', alt: 'Equipe da CN Assessoria diante da decoração floral do evento' },
  { src: '/images/debutante.jpg', alt: 'Debutante de vestido azul ao lado da cerimonialista' },
  { src: '/images/debutante-danca.jpg', alt: 'Cerimonialista conduzindo a debutante para a valsa' },
  { src: '/images/equipe-completa.jpg', alt: 'Equipe completa e fornecedores no salão decorado' },
];

const slideLabels = [
  'Capa',
  'Quem sou eu',
  'Pilares',
  'Por que assessoria',
  'O que você ganha',
  'Serviços',
  'Bastidores',
  'Vamos conversar',
];

const LogoMark = () => (
  <div className="logo-mark">
    <div className="logo-mark__cn">
      C<span>N</span>
    </div>
    <div className="logo-mark__under">Assessoria de Eventos</div>
    <div className="logo-mark__rule" />
  </div>
);

export function Deck() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduced = useReducedMotion();
  const touchX = useRef<number | null>(null);
  const total = slideLabels.length;

  const go = useCallback(
    (n: number) => {
      const next = Math.max(0, Math.min(total - 1, n));
      setDir(next >= i ? 1 : -1);
      setI(next);
    },
    [i, total],
  );

  /* deck ocupa a tela inteira: esconde header, footer e botão flutuante */
  useEffect(() => {
    document.documentElement.classList.add('deck-mode');
    return () => document.documentElement.classList.remove('deck-mode');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) go(i + 1);
      if (['ArrowLeft', 'PageUp'].includes(e.key)) go(i - 1);
      if (e.key === 'Home') go(0);
      if (e.key === 'End') go(total - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, i, total]);

  /* animação de entrada, escalonada por elemento */
  const item = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 0.7, 0.28, 1] as const },
        };

  const media = (delay: number, from: 'left' | 'right' = 'right') =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, x: from === 'right' ? 40 : -40 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 0.7, 0.28, 1] as const },
        };

  const slides = [
    /* 1 — capa */
    <div className="deck__slide deck__slide--hero" key="capa">
      <div className="deck__hero-text">
        <motion.div {...item(0.05)}>
          <LogoMark />
        </motion.div>
        <motion.h1 className="deck__h1" {...item(0.18)}>
          Transformo sonhos em
          <span className="script">experiências memoráveis</span>
        </motion.h1>
        <motion.p className="deck__lead" {...item(0.32)}>
          Assessoria e cerimonial para casamentos, debutantes e eventos corporativos em{' '}
          {site.region}. Do primeiro encontro ao último abraço.
        </motion.p>
        <motion.p className="handle" {...item(0.44)}>
          {site.instagramHandle} · {site.phone}
        </motion.p>
      </div>
      <motion.div className="deck__hero-media" {...media(0.1)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-noiva.jpg" alt="Cerimonialista da CN Assessoria segurando o buquê da noiva" />
      </motion.div>
    </div>,

    /* 2 — quem sou eu */
    <div className="deck__slide deck__slide--split" key="quem">
      <div className="deck__text">
        <motion.span className="eyebrow" {...item(0.05)}>
          Quem sou eu
        </motion.span>
        <motion.h2 className="deck__h2" {...item(0.12)}>
          Olá, me chamo
          <span className="script">Camilli</span>
        </motion.h2>
        <motion.p className="deck__lead" {...item(0.24)}>
          Atuo na área de eventos há pouco mais de um ano, mas desde muito antes dos 20 anos sempre
          fui apaixonada por organização de eventos — corporativos, sociais e familiares.
        </motion.p>
        <motion.p className="deck__lead" {...item(0.32)}>
          Sempre estive envolvida em toda a parte de organização e execução, e foi essa paixão que me
          levou a transformar o que era hobby em profissão.
        </motion.p>
        <motion.p className="deck__lead" {...item(0.4)}>
          Hoje é a profissão que me realiza e pela qual sou completamente apaixonada.
        </motion.p>
      </div>
      <motion.figure className="deck__photo deck__photo--arch" {...media(0.18)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/quem-sou-eu.jpg" alt="Camilli, cerimonialista da CN Assessoria, ao lado da noiva" />
      </motion.figure>
    </div>,

    /* 3 — pilares */
    <div className="deck__slide deck__slide--center" key="pilares">
      <motion.span className="eyebrow eyebrow--center" {...item(0.05)}>
        O que me guia
      </motion.span>
      <motion.h2 className="deck__h2" {...item(0.12)}>
        Quatro pilares
        <span className="script">em cada evento</span>
      </motion.h2>
      <motion.p className="deck__lead deck__lead--center" {...item(0.22)}>
        Cada detalhe nasce de um jeito de cuidar.
      </motion.p>
      <div className="deck__grid deck__grid--4">
        {pillars.map(({ Icon, name, desc }, k) => (
          <motion.div
            className="pillar"
            key={name}
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.5, delay: 0.3 + k * 0.08, ease: [0.22, 0.7, 0.28, 1] as const },
                })}
          >
            <div className="pillar__icon" style={{ animationDelay: `${k * 0.5}s` }}>
              <Icon aria-hidden="true" />
            </div>
            <div className="pillar__name">{name}</div>
            <div className="pillar__desc">{desc}</div>
          </motion.div>
        ))}
      </div>
    </div>,

    /* 4 — por que contratar */
    <div className="deck__slide deck__slide--split deck__slide--reverse" key="porque">
      <div className="deck__text">
        <motion.span className="eyebrow" {...item(0.05)}>
          Por que contratar uma
        </motion.span>
        <motion.h2 className="deck__h2" {...item(0.12)}>
          Assessoria
          <span className="script">de eventos?</span>
        </motion.h2>
        <motion.p className="deck__lead" {...item(0.24)}>
          Seu evento é único e merece ser vivido com tranquilidade, sem preocupações e sem imprevistos.
        </motion.p>
        <motion.p className="deck__lead" {...item(0.32)}>
          A assessoria existe para cuidar de cada detalhe, antecipar soluções e garantir que tudo
          aconteça como deve ser: com organização, bom gosto e segurança.
        </motion.p>
        <motion.blockquote className="quote" {...item(0.42)}>
          Sua única preocupação será ser feliz.
        </motion.blockquote>
      </div>
      <div className="deck__stack">
        <motion.figure className="deck__photo deck__photo--arch-soft" {...media(0.18, 'left')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/chegada-noiva.jpg" alt="Assessora ajudando a noiva na chegada ao espaço do casamento" />
        </motion.figure>
        <motion.figure className="deck__photo deck__photo--rounded deck__photo--short" {...media(0.28, 'left')}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/abraco.jpg" alt="Noiva emocionada abraçando a cerimonialista" />
        </motion.figure>
      </div>
    </div>,

    /* 5 — benefícios */
    <div className="deck__slide deck__slide--center" key="beneficios">
      <motion.span className="eyebrow eyebrow--center" {...item(0.05)}>
        O que você ganha
      </motion.span>
      <motion.h2 className="deck__h2" {...item(0.12)}>
        Você vive o dia
        <span className="script">nós cuidamos do resto</span>
      </motion.h2>
      <motion.p className="deck__lead deck__lead--center" {...item(0.22)}>
        Bastidores organizados para que a sua única lembrança seja a emoção.
      </motion.p>
      <div className="deck__grid deck__grid--3 deck__grid--divided">
        {benefits.map(({ Icon, name, desc }, k) => (
          <motion.div className="pillar" key={name} {...item(0.3 + k * 0.08)}>
            <Icon aria-hidden="true" style={{ width: 30, height: 30, color: 'var(--terra)', margin: '0 auto 14px' }} />
            <div className="pillar__name">{name}</div>
            <div className="pillar__desc">{desc}</div>
          </motion.div>
        ))}
      </div>
    </div>,

    /* 6 — serviços */
    <div className="deck__slide deck__slide--center" key="servicos">
      <motion.span className="eyebrow eyebrow--center" {...item(0.05)}>
        Como funciona
      </motion.span>
      <motion.h2 className="deck__h2" {...item(0.12)}>
        Nossos
        <span className="script">serviços</span>
      </motion.h2>
      <motion.p className="deck__lead deck__lead--center" {...item(0.22)}>
        Cada evento tem o seu ritmo. Cada noiva, o seu momento.
      </motion.p>
      <div className="deck__grid deck__grid--3">
        {services.map(({ Icon, name, summary, items }, k) => (
          <motion.article className="card deck__card" key={name} {...item(0.3 + k * 0.09)}>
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
          </motion.article>
        ))}
      </div>
      <motion.div className="ribbon" {...item(0.62)}>
        Serviços personalizados para o seu evento dos sonhos
      </motion.div>
    </div>,

    /* 7 — bastidores */
    <div className="deck__slide deck__slide--center" key="bastidores">
      <motion.span className="eyebrow eyebrow--center" {...item(0.05)}>
        Bastidores
      </motion.span>
      <motion.h2 className="deck__h2" {...item(0.12)}>
        Momentos que
        <span className="script">já cuidamos</span>
      </motion.h2>
      <motion.p className="deck__lead deck__lead--center" {...item(0.22)}>
        Casamentos, debutantes e celebrações — equipe presente do início ao fim.
      </motion.p>
      <div className="deck__gallery">
        {gallery.map((g, k) => (
          <motion.figure
            className={`deck__photo ${k % 2 === 0 ? 'deck__photo--arch-soft' : 'deck__photo--rounded'}`}
            key={g.src}
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.92 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.6, delay: 0.3 + k * 0.08, ease: [0.22, 0.7, 0.28, 1] as const },
                })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.src} alt={g.alt} />
          </motion.figure>
        ))}
      </div>
    </div>,

    /* 8 — fechamento */
    <div className="deck__slide deck__slide--hero" key="fim">
      <div className="deck__hero-text">
        <motion.div {...item(0.05)}>
          <LogoMark />
        </motion.div>
        <motion.h2 className="deck__h1" {...item(0.18)}>
          Vamos realizar
          <span className="script">seu evento?</span>
        </motion.h2>
        <motion.p className="deck__lead" {...item(0.3)}>
          Será um prazer fazer parte deste momento único e transformá-lo em memórias que ficarão para
          sempre.
        </motion.p>
        <motion.blockquote className="quote" {...item(0.38)}>
          Conte comigo para transformar sonhos em experiências inesquecíveis.
        </motion.blockquote>
        <motion.div className="btn-row" {...item(0.48)}>
          <WhatsAppButton message="Olá, Camilli! Vi a apresentação da CN Assessoria e quero falar sobre o meu evento.">
            Vamos conversar
          </WhatsAppButton>
        </motion.div>
        <motion.p className="handle" {...item(0.58)}>
          {site.phone} · {site.instagramHandle}
        </motion.p>
      </div>
      <motion.div className="deck__hero-media" {...media(0.12)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/abraco.jpg" alt="Abraço entre noiva e cerimonialista" />
      </motion.div>
    </div>,
  ];

  return (
    <div
      className="deck"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* progresso */}
      <div className="deck__progress" aria-hidden="true">
        <span style={{ width: `${((i + 1) / total) * 100}%` }} />
      </div>

      <Link href="/" className="deck__back">
        <IconArrow aria-hidden="true" style={{ transform: 'rotate(180deg)' }} />
        Voltar ao site
      </Link>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={i}
          initial={reduced ? false : { opacity: 0, x: dir * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: dir * -30 }}
          transition={{ duration: 0.45, ease: [0.22, 0.7, 0.28, 1] }}
          className="deck__stage"
          aria-live="polite"
        >
          {slides[i]}
        </motion.section>
      </AnimatePresence>

      {/* dots verticais flutuantes à direita */}
      <nav className="deck-dots" aria-label="Navegação dos slides">
        <button className="deck-dots__arrow" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Slide anterior">
          ‹
        </button>

        {slideLabels.map((label, k) => (
          <button
            key={label}
            className={`deck-dot ${k === i ? 'is-active' : ''}`}
            onClick={() => go(k)}
            aria-label={`Ir para o slide ${k + 1}: ${label}`}
            aria-current={k === i}
          >
            <span className="deck-dot__tip">{label}</span>
          </button>
        ))}

        <button
          className="deck-dots__arrow"
          onClick={() => go(i + 1)}
          disabled={i === total - 1}
          aria-label="Próximo slide"
        >
          ›
        </button>

        <span className="deck-dots__counter">
          {String(i + 1).padStart(2, '0')}
          <i />
          {String(total).padStart(2, '0')}
        </span>
      </nav>

      <span className="deck__hint">← → para navegar</span>
    </div>
  );
}
