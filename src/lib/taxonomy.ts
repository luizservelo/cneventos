/** Estágios do funil e tipos de evento usados na área de conteúdos. */

export type Stage = 'inspiracao' | 'planejamento' | 'decisao';
export type EventType = 'casamento' | '15-anos' | 'corporativo' | 'destination' | 'geral';

export const STAGES: { slug: Stage; label: string; description: string }[] = [
  {
    slug: 'inspiracao',
    label: 'Inspiração',
    description: 'Para quem está sonhando: ideias, estilos e histórias de bastidor.',
  },
  {
    slug: 'planejamento',
    label: 'Planejamento',
    description: 'Para quem está pesquisando: guias, cronogramas, checklists e custos.',
  },
  {
    slug: 'decisao',
    label: 'Decisão',
    description: 'Para quem está com o evento no gatilho: como escolher e o que esperar da assessoria.',
  },
];

export const EVENT_TYPES: { slug: EventType; label: string; description: string }[] = [
  { slug: 'casamento', label: 'Casamento', description: 'Planejamento, cronograma e bastidores do grande dia.' },
  { slug: '15-anos', label: '15 anos', description: 'Festa de debutante: roteiro, valsa e cerimonial.' },
  { slug: 'corporativo', label: 'Corporativo', description: 'Confraternizações, lançamentos e eventos de empresa.' },
  { slug: 'destination', label: 'Destination wedding', description: 'Casar fora de Curitiba: litoral, serra e outros estados.' },
  { slug: 'geral', label: 'Geral', description: 'Assessoria e cerimonial para qualquer tipo de evento.' },
];

export const isStage = (v: unknown): v is Stage => STAGES.some((s) => s.slug === v);
export const isEventType = (v: unknown): v is EventType => EVENT_TYPES.some((t) => t.slug === v);
