import type { Metadata } from 'next';
import { absoluteUrl, site } from './site';

/** Metadata padrão de página interna, já com canonical e OG resolvidos. */
export function pageMeta({
  title,
  description,
  path,
  image = '/images/og-default.jpg',
  keywords,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article';
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

/** JSON-LD do negócio local — a peça mais importante do SEO local. */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#business`,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    image: absoluteUrl('/images/og-default.jpg'),
    logo: absoluteUrl('/images/logo-cn.png'),
    sameAs: [site.instagram],
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: [
      { '@type': 'City', name: 'Curitiba' },
      { '@type': 'City', name: 'São José dos Pinhais' },
      { '@type': 'City', name: 'Pinhais' },
      { '@type': 'City', name: 'Colombo' },
      { '@type': 'City', name: 'Araucária' },
      { '@type': 'State', name: 'Paraná' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    founder: { '@id': `${site.url}/#camilli` },
    knowsLanguage: 'pt-BR',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de assessoria e cerimonial',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cerimonial do dia' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Assessoria parcial' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Assessoria completa' } },
      ],
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** A Camilli como autora — referenciada por @id em artigos e no negócio. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#camilli`,
    name: site.owner,
    jobTitle: 'Cerimonialista',
    worksFor: { '@id': `${site.url}/#business` },
    url: absoluteUrl('/sobre/'),
    image: absoluteUrl('/images/quem-sou-eu.jpg'),
    sameAs: [site.instagram],
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  updated?: string;
  cover: string;
  keywords: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.cover),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      '@type': 'Person',
      '@id': `${site.url}/#camilli`,
      name: site.owner,
      url: absoluteUrl('/sobre/'),
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: absoluteUrl('/images/logo-cn.png') },
    },
    keywords: post.keywords.join(', '),
    isPartOf: { '@id': `${site.url}/#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/conteudos/${post.slug}/`) },
    inLanguage: 'pt-BR',
  };
}

export function definedTermSetSchema(terms: { slug: string; term: string; definition: string }[]) {
  const url = absoluteUrl('/conteudos/glossario/');
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${url}#glossario`,
    name: `Glossário de eventos — ${site.name}`,
    url,
    inLanguage: 'pt-BR',
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.definition,
      url: `${url}#${t.slug}`,
      inDefinedTermSet: `${url}#glossario`,
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${site.url}/#business` },
  };
}
