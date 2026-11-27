import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { cities } from '@/lib/cities';
import { IconInstagram, IconWhatsApp } from './Icons';

export function Footer() {
  const year = 2026;

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <div className="logo">
              <span className="logo__cn">
                C<span style={{ color: 'var(--rose-soft)' }}>N</span>
              </span>
              <span className="logo__under">Assessoria de Eventos</span>
            </div>
            <p style={{ marginTop: 18, maxWidth: 330, lineHeight: 1.8 }}>
              Assessoria e cerimonial para casamentos, debutantes e eventos corporativos em{' '}
              {site.region}. Do primeiro encontro ao último abraço.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                data-cta="whatsapp-footer"
                style={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(252,250,247,.25)' }}
              >
                <IconWhatsApp style={{ width: 18, height: 18 }} aria-hidden="true" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(252,250,247,.25)' }}
              >
                <IconInstagram style={{ width: 18, height: 18 }} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul>
              <li>
                <Link href="/">Início</Link>
              </li>
              <li>
                <Link href="/sobre/">Sobre a Camilli</Link>
              </li>
              <li>
                <Link href="/servicos/">Serviços</Link>
              </li>
              <li>
                <Link href="/conteudos/">Conteúdos</Link>
              </li>
              <li>
                <Link href="/contato/">Contato</Link>
              </li>
              <li>
                <Link href="/seja-parceiro/">Seja fornecedor parceiro</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Onde atendemos</h4>
            <ul>
              {cities.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/assessoria-de-eventos/${c.slug}/`}>{c.name}</Link>
                </li>
              ))}
              <li style={{ marginTop: 8 }}>
                <a href={whatsappLink('Olá! Meu evento é fora de Curitiba. Vocês atendem nessa região?')} target="_blank" rel="noopener noreferrer">
                  Outras cidades →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {site.legalName} · {site.phone}
          </span>
          <span>{site.instagramHandle}</span>
        </div>
      </div>
    </footer>
  );
}
