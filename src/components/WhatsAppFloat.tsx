'use client';

import { useEffect, useState } from 'react';
import { whatsappLink } from '@/lib/site';
import { IconWhatsApp } from './Icons';

/** Botão flutuante, aparece após o primeiro scroll para não competir com o hero. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink('Olá, Camilli! Vim pelo site e quero falar sobre o meu evento.')}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Falar com a CN Assessoria no WhatsApp"
      data-cta="whatsapp-float"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity .45s var(--ease), transform .45s var(--ease)',
      }}
    >
      <IconWhatsApp aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
