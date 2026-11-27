import { includeDrafts } from './drafts';
import { getAllPosts } from './posts';

/**
 * Materiais para imprimir / salvar em PDF (páginas HTML com CSS de impressão).
 * O material é publicado quando o artigo relacionado é publicado. Use `draft: true`
 * no material só para escondê-lo mesmo com o artigo publicado.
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
    // Sem `draft` próprio: o material segue o estado do artigo (um interruptor só).
    draft: false,
    sections: [
      {
        heading: '12 meses antes',
        items: [
          'Definir o orçamento total e quem participa dele (casal, famílias)',
          'Fazer a primeira lista de convidados, mesmo que aproximada',
          'Escolher o estilo do casamento: dia ou noite, campo ou cidade, grande ou intimista',
          'Definir a época e duas ou três datas possíveis',
          'Visitar e reservar o espaço da recepção',
          'Reservar a igreja ou definir o local da cerimônia',
          'Decidir se vai contratar assessoria e qual formato',
        ],
      },
      {
        heading: '11 e 10 meses antes',
        items: [
          'Contratar buffet (degustação incluída)',
          'Contratar fotógrafo e filmagem',
          'Contratar decoração e flores',
          'Contratar música: DJ, banda ou músicos da cerimônia',
          'Definir padrinhos e madrinhas',
          'Criar uma planilha de controle de pagamentos',
        ],
      },
      {
        heading: '9 e 8 meses antes',
        items: [
          'Escolher e encomendar o vestido (prazo de confecção costuma ser longo)',
          'Definir o traje do noivo',
          'Enviar o save the date, principalmente se houver convidados de fora',
          'Contratar cabelo e maquiagem',
          'Pesquisar e reservar hospedagem para convidados de outras cidades, se for o caso',
          'Começar a pensar na lua de mel',
        ],
      },
      {
        heading: '7 e 6 meses antes',
        items: [
          'Contratar doces e bolo',
          'Definir convites e papelaria',
          'Escolher lembrancinhas',
          'Contratar iluminação e estrutura extra, se o espaço não oferecer',
          'Definir transporte dos noivos (e dos convidados, se necessário)',
          'Revisar o orçamento: o que já foi gasto e o que ainda falta',
        ],
      },
      {
        heading: '5 e 4 meses antes',
        items: [
          'Verificar os documentos do casamento civil no cartório',
          'Fazer o curso de noivos, se a paróquia exigir',
          'Definir o celebrante e conversar sobre o roteiro da cerimônia',
          'Escolher as músicas da cerimônia',
          'Contratar as alianças',
          'Fazer a primeira prova do vestido',
        ],
      },
      {
        heading: '3 e 2 meses antes',
        items: [
          'Enviar os convites oficiais, com prazo de confirmação de presença',
          'Dar entrada no casamento civil (de 30 a 90 dias antes)',
          'Montar o primeiro rascunho do cronograma do dia',
          'Fazer o teste de cabelo e maquiagem',
          'Definir o cortejo: quem entra, em que ordem',
          'Agendar a visita técnica com os principais fornecedores',
          'Definir o plano B para chuva, se houver área externa',
        ],
      },
      {
        heading: '1 mês antes',
        items: [
          'Fechar a lista de presença confirmada',
          'Montar o mapa de mesas',
          'Passar o número final para o buffet',
          'Fazer a última prova do vestido',
          'Fechar o cronograma final e enviar para todos os fornecedores',
          'Confirmar pagamentos pendentes e o que precisa ser pago no dia',
          'Definir quem coordena o dia — e não deve ser você',
        ],
      },
      {
        heading: 'A semana do casamento',
        items: [
          'Confirmar por escrito horário de chegada e local com cada fornecedor',
          'Fazer o ensaio de cerimônia',
          'Separar documentos, alianças e pagamentos em um só lugar',
          'Montar o kit de emergência: agulha, linha, alfinete, fita dupla face, tira-manchas, analgésico',
          'Entregar lembrancinhas, itens de decoração pessoal e lista de fotos para quem vai cuidar',
          'Dormir. Sério.',
        ],
      },
      {
        heading: 'O dia seguinte',
        items: [
          'Devolver itens alugados (trajes, decoração)',
          'Recolher presentes e itens pessoais do espaço',
          'Quitar o que ficou pendente',
          'Agradecer fornecedores e, se gostou do trabalho, deixar uma avaliação para eles',
        ],
      },
    ],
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
