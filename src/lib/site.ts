/**
 * Configuração central do site.
 * Ao registrar o domínio definitivo, troque apenas `url` aqui —
 * canonical, sitemap, Open Graph e JSON-LD leem tudo deste arquivo.
 */
export const site = {
  name: 'CN Assessoria de Eventos',
  shortName: 'CN Assessoria',
  legalName: 'CN - Assessoria Cerimonial',
  // TODO: trocar quando o domínio for registrado.
  url: 'https://www.cnassessoriaeventos.com.br',
  description:
    'Assessoria e cerimonial de casamentos, debutantes e eventos corporativos em Curitiba e região. Você vive o dia, a CN cuida de todo o resto.',
  tagline: 'Transformo sonhos em experiências memoráveis',
  owner: 'Camilli',
  locale: 'pt_BR',
  phone: '+55 41 99755-4452',
  phoneRaw: '5541997554452',
  instagram: 'https://www.instagram.com/cnevento',
  instagramHandle: '@cnevento',
  email: 'contato@cnassessoriaeventos.com.br',
  city: 'Curitiba',
  state: 'PR',
  region: 'Curitiba e Região Metropolitana',
  geo: { lat: -25.4284, lng: -49.2733 },
  priceRange: '$$',
} as const;

/** Monta um link de WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message?: string) {
  const text =
    message ??
    'Olá, Camilli! Vi o site da CN Assessoria e gostaria de saber mais sobre a assessoria para o meu evento.';
  return `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString();
}
