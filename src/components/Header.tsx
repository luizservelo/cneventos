'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { whatsappLink } from '@/lib/site';
import { IconWhatsApp } from './Icons';

const links = [
  { href: '/', label: 'Início' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/servicos/', label: 'Serviços' },
  { href: '/conteudos/', label: 'Conteúdos' },
  { href: '/contato/', label: 'Contato' },
  { href: '/seja-parceiro/', label: 'Seja parceiro' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''));

  return (
    <header className={`header ${scrolled || open ? 'header--scrolled' : ''}`}>
      <div className="shell">
        <Link href="/" className="logo" aria-label="CN Assessoria de Eventos — página inicial">
          <span className="logo__cn">
            C<span>N</span>
          </span>
          <span className="logo__under">Assessoria de Eventos</span>
        </Link>

        <nav className="nav" aria-label="Navegação principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href} data-active={isActive(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--whats"
          data-cta="whatsapp-header"
        >
          <IconWhatsApp aria-hidden="true" />
          WhatsApp
        </a>

        <button
          className="burger"
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 0.7, 0.28, 1] }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'rgba(245,240,234,.97)',
              backdropFilter: 'blur(12px)',
              borderTop: '1px solid var(--line)',
              borderBottom: '1px solid var(--line)',
              padding: '22px clamp(20px,5vw,48px) 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontSize: 13,
                  letterSpacing: 2.6,
                  textTransform: 'uppercase',
                  color: isActive(l.href) ? 'var(--terra)' : 'var(--ink)',
                }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whats"
              style={{ marginTop: 4 }}
              data-cta="whatsapp-menu"
            >
              <IconWhatsApp aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
