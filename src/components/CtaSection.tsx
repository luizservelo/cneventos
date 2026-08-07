import Link from 'next/link';
import { Reveal } from './Reveal';
import { WhatsAppButton } from './WhatsAppButton';
import { site } from '@/lib/site';

export function CtaSection({
  eyebrow = 'Vamos conversar',
  title = 'Vamos realizar',
  script = 'seu evento?',
  text = 'Será um prazer fazer parte deste momento único e transformá-lo em memórias que ficarão para sempre. Conte comigo para transformar sonhos em experiências inesquecíveis.',
  message,
}: {
  eyebrow?: string;
  title?: string;
  script?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="cta">
      <div className="shell center">
        <Reveal>
          <span className="eyebrow eyebrow--center">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="title">
            {title}
            <span className="script">{script}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">{text}</p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="btn-row">
            <WhatsAppButton message={message}>Chamar no WhatsApp</WhatsAppButton>
            <Link href="/servicos/" className="btn btn--ghost-light">
              Ver os serviços
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.32}>
          <p className="handle handle--light">
            {site.phone} · {site.instagramHandle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
