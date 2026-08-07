/**
 * Estratégia de SEO local escalável.
 *
 * Cada cidade vira uma landing page estática em /assessoria-de-eventos/[slug]/
 * com conteúdo ÚNICO (bairros, locais reais, particularidades logísticas).
 * Nunca duplique texto entre cidades — o Google trata página de cidade
 * clonada como "doorway page" e derruba o domínio inteiro.
 *
 * Base = Curitiba e RMC. As praças marcadas com `expansion: true` são
 * destinos atendidos com deslocamento (destination wedding).
 */

export type City = {
  slug: string;
  name: string;
  state: string;
  /** Usado em <title> e H1 */
  headline: string;
  intro: string;
  /** Diferenciais reais daquela praça — o que impede conteúdo duplicado */
  highlights: string[];
  venues: string[];
  neighborhoods?: string[];
  expansion?: boolean;
  travelNote?: string;
};

export const cities: City[] = [
  {
    slug: 'curitiba',
    name: 'Curitiba',
    state: 'PR',
    headline: 'Assessoria e cerimonial de casamento em Curitiba',
    intro:
      'Base da CN Assessoria. Conhecemos o trânsito da cidade, o tempo real de deslocamento entre igreja e recepção e a rotina de montagem dos principais espaços curitibanos — o cronograma nasce com margem para o que Curitiba costuma cobrar: chuva de última hora e Linha Verde parada.',
    highlights: [
      'Cronograma com janela extra para deslocamento entre bairros em horário de pico',
      'Plano B de chuva definido na visita técnica, não no dia',
      'Rede de fornecedores locais testados em evento real, não indicação de catálogo',
    ],
    venues: ['Espaços no Batel e Água Verde', 'Chácaras na região do Cabral e Santa Felicidade', 'Igrejas do Centro Cívico e Juvevê'],
    neighborhoods: ['Batel', 'Água Verde', 'Santa Felicidade', 'Juvevê', 'Cabral', 'Centro Cívico'],
  },
  {
    slug: 'sao-jose-dos-pinhais',
    name: 'São José dos Pinhais',
    state: 'PR',
    headline: 'Assessoria de eventos em São José dos Pinhais',
    intro:
      'Cidade de chácaras e espaços ao ar livre, com boa parte dos eventos acontecendo em área rural. A assessoria aqui exige atenção redobrada a energia elétrica, acesso de caminhão de estrutura e sinal de celular fraco em alguns pontos — tudo mapeado antes na visita técnica.',
    highlights: [
      'Checagem de gerador e carga elétrica antes da montagem',
      'Orientação de rota e estacionamento para os convidados que vêm de Curitiba',
      'Cronograma ajustado ao pôr do sol para as fotos em área externa',
    ],
    venues: ['Chácaras e espaços rurais', 'Salões de recepção próximos ao Centro', 'Igrejas da região do Afonso Pena'],
    neighborhoods: ['Centro', 'Afonso Pena', 'Colônia Rio Grande'],
  },
  {
    slug: 'pinhais',
    name: 'Pinhais',
    state: 'PR',
    headline: 'Cerimonial e assessoria de casamento em Pinhais',
    intro:
      'Colada em Curitiba, Pinhais concentra espaços de festa com ótima relação custo-benefício e acesso rápido pela BR-116. É a praça ideal para quem quer economia sem abrir mão de estrutura — e onde a coordenação de horário faz toda a diferença por causa da proximidade com o Centro.',
    highlights: [
      'Coordenação de fornecedores que vêm de Curitiba com margem de trânsito',
      'Acompanhamento da montagem em espaços com janela curta de acesso',
      'Roteiro enxuto para eventos de meio-período',
    ],
    venues: ['Buffets e salões do Centro', 'Espaços às margens do Rio Iraí'],
  },
  {
    slug: 'colombo',
    name: 'Colombo',
    state: 'PR',
    headline: 'Assessoria de eventos em Colombo',
    intro:
      'Forte tradição de festas familiares e italianas, com muitos eventos em espaços de médio porte e cantinas. Aqui o cerimonial trabalha muito a costura entre família, cozinha e cronograma — quem já viveu um jantar italiano sabe que a hora do prato principal manda no roteiro.',
    highlights: [
      'Alinhamento fino com a cozinha para não atrasar a valsa',
      'Gestão do fluxo de convidados em espaços com salão único',
      'Apoio direto às famílias durante toda a celebração',
    ],
    venues: ['Cantinas e salões de festa', 'Igrejas da região do Centro e Guaraituba'],
  },
  {
    slug: 'araucaria',
    name: 'Araucária',
    state: 'PR',
    headline: 'Cerimonial de casamento em Araucária',
    intro:
      'Cidade com forte presença de espaços ao ar livre e distância relevante do centro de Curitiba. O ponto crítico é logística de fornecedores: quem vem da capital precisa sair mais cedo e o cronograma tem que assumir isso desde o primeiro rascunho.',
    highlights: [
      'Cronograma que absorve o deslocamento dos fornecedores da capital',
      'Visita técnica com checagem de infraestrutura e banheiros de apoio',
      'Coordenação de transporte para convidados quando necessário',
    ],
    venues: ['Chácaras e espaços de eventos', 'Salões paroquiais e igrejas locais'],
  },
  {
    slug: 'litoral-do-parana',
    name: 'Litoral do Paraná',
    state: 'PR',
    headline: 'Assessoria para casamento no litoral do Paraná',
    intro:
      'Guaratuba, Matinhos, Caiobá, Pontal do Paraná, Morretes e Antonina. Casamento na praia ou na serra exige um tipo de planejamento diferente: vento, maré, umidade, fornecedores que vêm de fora e alta temporada mudando preço e disponibilidade.',
    highlights: [
      'Planejamento de plano B coberto — vento e chuva são regra, não exceção',
      'Hospedagem e logística da equipe na véspera do evento',
      'Negociação com fornecedores de Curitiba que atendem o litoral',
    ],
    venues: ['Casas de praia e resorts em Caiobá', 'Pousadas em Morretes e Antonina', 'Espaços à beira-mar em Pontal'],
    expansion: true,
    travelNote: 'Atendimento com deslocamento e pernoite inclusos no orçamento.',
  },
  {
    slug: 'balneario-camboriu',
    name: 'Balneário Camboriú',
    state: 'SC',
    headline: 'Assessoria de casamento em Balneário Camboriú',
    intro:
      'Destino cada vez mais escolhido por casais de Curitiba. A CN acompanha o casal daqui, faz a ponte com os fornecedores locais e viaja para a visita técnica e para o evento — o casal não precisa gerenciar nada à distância.',
    highlights: [
      'Curadoria e negociação com fornecedores catarinenses',
      'Viagem para visita técnica e para os dias do evento',
      'Ponte entre o casal em Curitiba e a produção em Santa Catarina',
    ],
    venues: ['Rooftops e espaços na Barra Sul', 'Casas de evento na Praia dos Amores', 'Resorts na região'],
    expansion: true,
    travelNote: 'Destination wedding com deslocamento, hospedagem e diária de equipe orçados à parte.',
  },
  {
    slug: 'campos-do-jordao-e-serra',
    name: 'Serra e destinos fora do PR',
    state: 'BR',
    headline: 'Destination wedding: assessoria CN onde o seu evento for',
    intro:
      'Gramado, Campos do Jordão, Chapada, praia no Nordeste ou a fazenda da família no interior. Se o evento sai de Curitiba, a CN vai junto: planejamento à distância com visita técnica presencial e equipe no local nos dias decisivos.',
    highlights: [
      'Planejamento remoto com reuniões quinzenais em vídeo',
      'Ao menos uma visita técnica presencial antes do evento',
      'Equipe no destino desde a montagem até o desmonte',
    ],
    venues: ['Fazendas e vinícolas', 'Pousadas de serra', 'Resorts de praia'],
    expansion: true,
    travelNote: 'Orçamento inclui passagens, hospedagem e diárias da equipe. Agenda limitada por mês.',
  },
];

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}
