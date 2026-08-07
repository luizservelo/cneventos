import { whatsappLink } from '@/lib/site';
import { IconWhatsApp } from './Icons';

/**
 * Botão de WhatsApp reutilizável.
 * `message` permite rastrear a origem do lead pelo texto da mensagem.
 */
export function WhatsAppButton({
  children = 'Falar no WhatsApp',
  message,
  variant = 'whats',
  className = '',
}: {
  children?: React.ReactNode;
  message?: string;
  variant?: 'whats' | 'solid' | 'ghost' | 'ghost-light';
  className?: string;
}) {
  const variantClass =
    variant === 'whats'
      ? 'btn--whats'
      : variant === 'solid'
        ? 'btn--solid'
        : variant === 'ghost-light'
          ? 'btn--ghost-light'
          : '';

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variantClass} ${className}`.trim()}
      data-cta="whatsapp"
    >
      <IconWhatsApp aria-hidden="true" />
      {children}
    </a>
  );
}
