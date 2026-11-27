/**
 * Formulário "Seja parceiro": monta a mensagem que abre no WhatsApp da Camilli.
 * Módulo puro (sem imports) para ser testado direto no Node: scripts/check-partner.mjs.
 */

export const PARTNER_CATEGORIES = [
  'Fotografia',
  'Filmagem',
  'Buffet',
  'Decoração',
  'Flores',
  'Doces e bolo',
  'Música / DJ / Banda',
  'Espaço / Local',
  'Beleza (make e cabelo)',
  'Convites / Papelaria',
  'Iluminação / Estrutura',
  'Outro',
];

export type PartnerInput = {
  name: string;
  company?: string;
  category: string;
  city: string;
  portfolio: string;
  yearsInMarket?: string;
  howYouWork?: string;
};

const FIELDS: [keyof PartnerInput, string][] = [
  ['name', 'Nome'],
  ['company', 'Empresa'],
  ['category', 'Categoria'],
  ['city', 'Cidade/região'],
  ['portfolio', 'Instagram/portfólio'],
  ['yearsInMarket', 'Tempo de mercado'],
  ['howYouWork', 'Como trabalho'],
];

export function buildPartnerMessage(input: PartnerInput): string {
  const lines = ['Olá, Camilli! Sou fornecedor e quero ser parceiro da CN.', ''];
  for (const [key, label] of FIELDS) {
    const value = (input[key] ?? '').trim();
    if (value) lines.push(`*${label}:* ${value}`);
  }
  return lines.join('\n');
}

export function partnerWhatsappLink(input: PartnerInput, phoneRaw: string): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(buildPartnerMessage(input))}`;
}
