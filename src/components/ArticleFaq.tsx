import type { FaqItem } from '@/lib/posts';

/** FAQ de fim de artigo. O JSON-LD FAQPage é emitido pela página. */
export function ArticleFaq({ faq }: { faq: FaqItem[] }) {
  if (faq.length === 0) return null;
  return (
    <section className="article-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Perguntas frequentes</h2>
      {faq.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}
