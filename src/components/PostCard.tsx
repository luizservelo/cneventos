import Link from 'next/link';
import { formatDate, type PostMeta } from '@/lib/posts';

/** Card de artigo usado em todas as listagens de /conteudos/ e na home. */
export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  const Heading = featured ? 'h2' : 'h3';
  return (
    <Link href={`/conteudos/${post.slug}/`} className={`post-card${featured ? ' post-card--featured' : ''}`}>
      <div className="post-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.cover}
          alt={post.coverAlt}
          loading={featured ? undefined : 'lazy'}
          width={featured ? 900 : 800}
          height={featured ? 600 : 500}
        />
      </div>
      <div className="post-card__body">
        <div className="post-card__meta">
          {featured && (
            <>
              <span>Em destaque</span>
              <i className="dot" />
            </>
          )}
          <span>{post.draft ? 'Rascunho' : post.category}</span>
          <i className="dot" />
          <span>{featured ? `${post.readingTime} min de leitura` : formatDate(post.updated ?? post.date)}</span>
        </div>
        <Heading>{post.title}</Heading>
        <p>{post.description}</p>
        <span className="post-card__more">Ler artigo →</span>
      </div>
    </Link>
  );
}
