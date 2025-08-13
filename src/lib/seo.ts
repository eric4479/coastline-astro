// SEO & Structured Data helpers
import { site } from '../config/site';
// Types from astro:content (may need astro sync). Suppress transient editor error if present.
// @ts-ignore
import type { CollectionEntry } from 'astro:content';

export interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string; // future social image
  type?: string; // article, website, etc.
  canonical?: string;
  noindex?: boolean;
  breadcrumbs?: { name: string; url: string }[];
  services?: CollectionEntry<'services'>[];
  faqs?: CollectionEntry<'faqs'>[];
  article?: {
    headline: string;
    description: string;
    datePublished?: string;
    dateModified?: string;
    author?: string;
    tags?: string[];
  };
}

export function buildTitle(custom?: string) {
  return custom ? `${custom} | ${site.name}` : `${site.name}`;
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: site.tagline,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Florida',
      addressRegion: 'FL',
      addressCountry: 'US'
    }
  };
}

export function servicesJsonLd(services: CollectionEntry<'services'>[]) {
  if (!services?.length) return undefined;
  return services.map(s => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.data.title,
    description: s.data.summary || undefined,
    provider: { '@type': 'LocalBusiness', name: site.name }
  }));
}

export function faqJsonLd(faqs: CollectionEntry<'faqs'>[]) {
  if (!faqs?.length) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.data.question,
      acceptedAnswer: { '@type': 'Answer', text: f.data.answer }
    }))
  };
}

// ItemList (e.g., benefits/features)
export function itemListJsonLd(items: { name: string; description?: string }[], name = 'Benefits') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: name,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.description ? { description: item.description } : {})
    }))
  };
}

// HowTo (process steps)
export function howToJsonLd(steps: { title: string; description?: string }[], name = 'Process') {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: name,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      ...(s.description ? { description: s.description } : {})
    }))
  };
}

export function breadcrumbsJsonLd(crumbs: { name: string; url: string }[]) {
  if (!crumbs?.length) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, name: c.name, item: c.url
    }))
  };
}

export function websiteJsonLd(options?: { potentialAction?: boolean }) {
  const base: any = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url
  };
  if (options?.potentialAction) {
    base.potentialAction = {
      '@type': 'SearchAction',
      target: `${site.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    };
  }
  return base;
}

export function articleJsonLd(article: SEOProps['article']) {
  if (!article) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description,
    author: article.author ? { '@type': 'Person', name: article.author } : undefined,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    keywords: article.tags?.join(', '),
    publisher: { '@type': 'Organization', name: site.name }
  };
}

export function serializeJsonLd(nodes: any[]) {
  return nodes.filter(Boolean).map(n => JSON.stringify(n)).join('\n');
}
