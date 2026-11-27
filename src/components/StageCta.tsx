import Link from 'next/link';
import { WhatsAppButton } from './WhatsAppButton';
import { site } from '@/lib/site';
import type { Stage } from '@/lib/taxonomy';

/** Chamada de fim de artigo, adequada ao estágio do leitor no funil. */
export function StageCta({ stage, postTitle }: { stage: Stage; postTitle: string }) {
  const message = `Olá, Camilli! Li o artigo "${postTitle}" e quero falar sobre o meu evento.`;

  const copy = {
    inspiracao: {
      title: 'Quer mais inspiração',
      script: 'de bastidor?',
      text: 'No Instagram eu mostro eventos reais, da montagem ao último abraço. E quando o sonho virar data, é só me chamar.',
    },
    planejamento: {
      title: 'Planejando agora?',
      script: 'Leve isso com você.',
      text: 'Checklists e modelos prontos para imprimir — e, se quiser alguém cuidando de tudo isso por você, me chama.',
    },
    decisao: {
      title: 'Quer isso tudo',
      script: 'feito pra você?',
      text: 'A CN Assessoria monta o roteiro, alinha os fornecedores e coordena o dia inteiro — para você só precisar viver a festa.',
    },
  }[stage];

  return (
    <aside className="stage-cta">
      <h2>
        {copy.title} <span className="script">{copy.script}</span>
      </h2>
      <p className="lead">{copy.text}</p>
      <div className="btn-row" style={{ justifyContent: 'center' }}>
        {stage === 'inspiracao' && (
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn" data-cta="instagram-artigo">
            Seguir {site.instagramHandle}
          </a>
        )}
        {stage === 'planejamento' && (
          <Link href="/conteudos/materiais/" className="btn">
            Ver materiais para imprimir
          </Link>
        )}
        <WhatsAppButton message={message} variant={stage === 'decisao' ? 'whats' : 'ghost'}>
          Falar com a Camilli
        </WhatsAppButton>
      </div>
    </aside>
  );
}
