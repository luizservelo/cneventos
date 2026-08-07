import type { Metadata } from 'next';
import { Deck } from '@/components/Deck';
import { absoluteUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Apresentação comercial',
  description: `Apresentação da ${site.name}: quem somos, formatos de assessoria e como conduzimos cada evento.`,
  alternates: { canonical: absoluteUrl('/apresentacao/') },
  // Material comercial de apoio — não deve competir com a home na busca.
  robots: { index: false, follow: true },
};

export default function ApresentacaoPage() {
  return <Deck />;
}
