import Link from 'next/link';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function NotFound() {
  return (
    <section className="pagehead" style={{ minHeight: '70svh', display: 'grid', placeItems: 'center' }}>
      <div className="shell center">
        <span className="eyebrow eyebrow--center">Erro 404</span>
        <h1 className="title">
          Essa página
          <span className="script">saiu do roteiro</span>
        </h1>
        <p className="lead">
          O link que você abriu não existe mais. Mas o cronograma continua de pé — escolha por onde
          seguir.
        </p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn">
            Voltar ao início
          </Link>
          <WhatsAppButton>Falar no WhatsApp</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
