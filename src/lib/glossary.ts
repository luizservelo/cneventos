/**
 * Glossário de termos de eventos. Definições genéricas da profissão —
 * nada aqui afirma fatos específicos da CN (preço, nº de eventos etc.).
 * Respostas curtas e diretas: é o formato que buscadores e IAs mais citam.
 */
export type GlossaryTerm = {
  slug: string;
  term: string;
  definition: string;
  /** Caminho interno para aprofundar o assunto. */
  related?: string;
};

const TERMS: GlossaryTerm[] = [
  {
    slug: 'assessoria-completa',
    term: 'Assessoria completa',
    definition:
      'Acompanhamento do evento desde o início do planejamento: definição de orçamento, pesquisa e contratação de fornecedores, cronograma, visitas técnicas e coordenação no dia. Indicada para quem quer delegar o processo inteiro e costuma ser contratada com muitos meses de antecedência.',
    related: '/conteudos/cerimonial-assessoria-parcial-ou-completa/',
  },
  {
    slug: 'assessoria-parcial',
    term: 'Assessoria parcial',
    definition:
      'Formato intermediário em que os noivos ou a família já contrataram parte dos fornecedores e a assessoria entra para organizar o restante, revisar contratos, montar o cronograma e coordenar o dia. Costuma começar alguns meses antes do evento.',
    related: '/conteudos/cerimonial-assessoria-parcial-ou-completa/',
  },
  {
    slug: 'cerimonial',
    term: 'Cerimonial',
    definition:
      'Coordenação do evento no dia: conduzir o roteiro, alinhar fornecedores, organizar entradas e garantir que cada etapa aconteça na hora certa. O termo também é usado para a equipe que executa esse trabalho. Diferente da assessoria, não inclui o planejamento dos meses anteriores.',
    related: '/conteudos/cerimonial-assessoria-parcial-ou-completa/',
  },
  {
    slug: 'cerimonial-do-dia',
    term: 'Cerimonial do dia',
    definition:
      'Contratação apenas da coordenação no dia do evento, para quem já tem todos os fornecedores fechados. Normalmente inclui reuniões prévias para entender o roteiro, contato com os fornecedores nas semanas anteriores e a execução no dia.',
    related: '/servicos/',
  },
  {
    slug: 'cerimonialista',
    term: 'Cerimonialista',
    definition:
      'Profissional responsável por conduzir o cerimonial de um evento. Atua nos bastidores coordenando fornecedores, horários e protocolo, e é o ponto de contato para resolver imprevistos sem que os anfitriões precisem se envolver.',
    related: '/sobre/',
  },
  {
    slug: 'cortejo',
    term: 'Cortejo',
    definition:
      'Sequência de entrada das pessoas na cerimônia: padrinhos, pais, daminhas, pajens e, por fim, a noiva ou o noivo. A ordem varia conforme a tradição e o tipo de cerimônia, e é definida antes, no roteiro e no ensaio.',
  },
  {
    slug: 'cronograma',
    term: 'Cronograma do evento',
    definition:
      'Documento que define o que acontece em cada horário do dia, do making of ao desmonte, e quem é responsável por cada etapa. É distribuído a todos os fornecedores e serve como referência única para que ninguém trabalhe com horários diferentes.',
    related: '/conteudos/cronograma-de-casamento-modelo-hora-a-hora/',
  },
  {
    slug: 'destination-wedding',
    term: 'Destination wedding',
    definition:
      'Casamento realizado fora da cidade onde o casal mora, geralmente em praia, serra ou outro estado, com convidados que viajam para o evento. Exige planejamento à distância, logística de hospedagem e fornecedores locais ou deslocados.',
    related: '/assessoria-de-eventos/campos-do-jordao-e-serra/',
  },
  {
    slug: 'desmonte',
    term: 'Desmonte',
    definition:
      'Retirada de decoração, estrutura, som e demais itens ao fim do evento. Muitos espaços têm horário-limite para o desmonte, e ultrapassá-lo pode gerar cobrança extra — por isso ele também entra no cronograma.',
  },
  {
    slug: 'ensaio-de-cerimonia',
    term: 'Ensaio de cerimônia',
    definition:
      'Repetição da entrada e das posições da cerimônia com as pessoas do cortejo, geralmente na véspera ou alguns dias antes. Serve para alinhar ordem, ritmo da caminhada e marcações, e reduz a ansiedade no dia.',
  },
  {
    slug: 'hora-extra',
    term: 'Hora extra',
    definition:
      'Tempo além do contratado com espaço ou fornecedores, normalmente cobrado por hora. Vale conferir em contrato o valor e quem precisa autorizar a extensão antes do evento, para a decisão não ser tomada no meio da festa.',
  },
  {
    slug: 'making-of',
    term: 'Making of',
    definition:
      'Momento de preparação antes da cerimônia — cabelo, maquiagem, vestir a roupa — que costuma ser registrado por foto e vídeo. É uma das etapas que mais atrasam quando o tempo de cada profissional não é calculado com margem.',
  },
  {
    slug: 'mapa-de-mesas',
    term: 'Mapa de mesas',
    definition:
      'Distribuição dos convidados nas mesas da recepção. Facilita a acomodação, evita mesas vazias ou lotadas e ajuda o buffet no serviço. Pode ser indicado por lista na entrada, cartões ou plaquinhas nas mesas.',
  },
  {
    slug: 'plano-b',
    term: 'Plano B',
    definition:
      'Alternativa definida com antecedência para o caso de chuva, vento, atraso ou falha de fornecedor — por exemplo, uma área coberta para a cerimônia ao ar livre. Um bom plano B tem gatilho de decisão (hora e critério) combinado antes do dia.',
    related: '/conteudos/casar-em-curitiba-guia-completo/',
  },
  {
    slug: 'roteiro-de-cerimonia',
    term: 'Roteiro de cerimônia',
    definition:
      'Sequência dos momentos da cerimônia: entradas, falas, leituras, votos, alianças, músicas e saída. Diferente do cronograma, que cobre o dia inteiro, o roteiro detalha só a cerimônia e é combinado com o celebrante.',
  },
  {
    slug: 'taxa-de-rolha',
    term: 'Taxa de rolha',
    definition:
      'Valor cobrado pelo espaço ou buffet quando o anfitrião leva as próprias bebidas. Pode ser por garrafa ou fixo. Convém confirmar na negociação se existe, quanto custa e quais bebidas abrange.',
  },
  {
    slug: 'valsa',
    term: 'Valsa',
    definition:
      'Dança tradicional dos noivos ou da debutante, em geral abrindo a pista. Na festa de 15 anos costuma envolver trocas de par com pai, padrinhos e amigos, e precisa de ensaio e de alinhamento com o DJ ou a banda.',
    related: '/conteudos/roteiro-festa-de-15-anos/',
  },
  {
    slug: 'visita-tecnica',
    term: 'Visita técnica',
    definition:
      'Visita ao local do evento antes do dia para conferir acessos, pontos de energia, áreas de apoio, rota dos fornecedores e opções de plano B. É nela que se descobrem os problemas que, no dia, viram atraso.',
    related: '/conteudos/imprevistos-que-atrasam-o-casamento/',
  },
];

export const GLOSSARY: GlossaryTerm[] = [...TERMS].sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'));
