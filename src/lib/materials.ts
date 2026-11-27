import { includeDrafts } from './drafts';
import { getAllPosts } from './posts';

/**
 * Materiais para imprimir / salvar em PDF (páginas HTML com CSS de impressão).
 * Um material só é publicado quando ele E o artigo relacionado não são rascunho.
 */
export type Material = {
  slug: string;
  title: string;
  description: string;
  /** slug do artigo em /conteudos/ que o material acompanha */
  relatedPost: string;
  draft: boolean;
  sections: { heading: string; items: string[] }[];
};

const MATERIALS: Material[] = [
  {
    slug: 'modelo-cronograma-casamento',
    title: 'Modelo de cronograma de casamento hora a hora',
    description:
      'O roteiro do dia inteiro, da montagem ao desmonte, para preencher com os seus horários e entregar a todos os fornecedores.',
    relatedPost: 'cronograma-de-casamento-modelo-hora-a-hora',
    draft: false,
    sections: [
      {
        heading: 'Montagem e preparação',
        items: [
          '08h00 — Início da montagem: estrutura, som, iluminação',
          '12h00 — Decoração assume o espaço',
          '13h00 — Início do make e cabelo da noiva e das madrinhas',
          '15h00 — Buffet começa a montar cozinha e salão',
          '16h30 — Fotógrafo chega no making of',
          '17h30 — Noivo pronto e a caminho',
          '18h00 — Checklist final da assessoria: som testado, cadeiras, velas, plano de chuva',
        ],
      },
      {
        heading: 'Cerimônia',
        items: [
          '18h30 — Convidados começam a chegar',
          '18h50 — Noiva a caminho, noivo já posicionado',
          '19h00 — Entrada da cerimônia',
          '19h50 — Saída dos noivos e cumprimentos',
        ],
      },
      {
        heading: 'Recepção e festa',
        items: [
          '20h20 — Abertura do salão e serviço de jantar',
          '21h30 — Valsa e homenagens',
          '22h00 — Abertura da pista',
          '23h30 — Corte do bolo e bem-casado',
          '01h00 — Encerramento do bar',
          '01h30 — Fim da festa',
          '02h00 — Desmonte',
        ],
      },
      {
        heading: 'Além dos horários',
        items: [
          'Responsável (nome) ao lado de cada etapa',
          'Telefone de todos os fornecedores na mesma folha',
          'Plano de chuva com horário-limite da decisão (normalmente 4h antes da cerimônia)',
          'Ponto de encontro da equipe e horário de chegada de cada um',
        ],
      },
    ],
  },
  {
    slug: 'checklist-casamento-12-meses',
    title: 'Checklist de casamento em 12 meses',
    description: 'Mês a mês, do primeiro passo ao dia seguinte da festa — para imprimir e ir riscando.',
    relatedPost: 'checklist-casamento-12-meses',
    draft: true,
    // Conteúdo final escrito junto com o artigo (Task 8 do plano).
    sections: [{ heading: '12 meses antes', items: ['Definir orçamento e número de convidados'] }],
  },
];

/** Material é tratado como rascunho se ele ou seu artigo forem rascunho. */
export function isMaterialDraft(m: Material): boolean {
  if (m.draft) return true;
  const post = getAllPosts({ includeDrafts: true }).find((p) => p.slug === m.relatedPost);
  return !post || post.draft;
}

/** Materiais visíveis neste build (rascunhos só com INCLUDE_DRAFTS / dev). */
export function getMaterials(): Material[] {
  return MATERIALS.filter((m) => includeDrafts() || !isMaterialDraft(m));
}

/** Materiais publicados de verdade — use em sitemap e llms.txt. */
export function getPublishedMaterials(): Material[] {
  return MATERIALS.filter((m) => !isMaterialDraft(m));
}
