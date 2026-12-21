import { site } from '@/config/site';
import { activePlans } from '@/config/pricing';

export const slugOf = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

export function buildMetadata({ path, title, description, noindex }) {
  const url = site.url + path;
  const og = `${site.url}/og/osiris-${slugOf(path)}.png`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description,
      url,
      locale: 'fr_FR',
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: [...site.alternateNames, site.domain],
  url: site.url + '/',
  logo: `${site.url}/icon.svg`,
  description: 'Osiris IPTV vend un abonnement IPTV unique aux foyers francophones de France et de Belgique, avec une, deux ou trois écrans par formule, pour remplacer le cumul des abonnements TV et streaming.',
  areaServed: ['FR', 'BE', 'Europe'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url + '/',
  name: site.name,
  alternateName: site.alternateNames,
  publisher: { '@id': ORG_ID },
  inLanguage: 'fr-FR',
});

export const webpage = ({ path, title, description }, type = 'WebPage') => ({
  '@type': type,
  '@id': `${site.url}${path}#webpage`,
  url: site.url + path,
  name: title,
  description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: 'fr-FR',
  dateModified: site.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: site.url + c.href,
  })),
});

const prices = () => activePlans.flatMap((p) => Object.values(p.prices));
export const service = () => ({
  '@type': 'Service',
  '@id': `${site.url}/#service`,
  name: 'Abonnement IPTV Osiris IPTV',
  serviceType: 'Abonnement IPTV',
  provider: { '@id': ORG_ID },
  areaServed: ['FR', 'BE', 'Europe'],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'EUR',
    lowPrice: Math.min(...prices()),
    highPrice: Math.max(...prices()),
    offerCount: prices().length,
  },
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.plain || i.a },
  })),
});

export const howTo = ({ name, description, steps }) => ({
  '@type': 'HowTo',
  name,
  description,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.plain || s.body })),
});

export const blogPosting = (post, path) => ({
  '@type': 'BlogPosting',
  '@id': `${site.url}${path}#article`,
  headline: post.h1,
  description: post.description,
  datePublished: post.published,
  dateModified: post.updated,
  mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
  author: { '@type': 'Organization', name: 'Équipe d’assistance Osiris IPTV', url: `${site.url}/a-propos/` },
  publisher: { '@id': ORG_ID },
  image: `${site.url}/og/osiris-${slugOf(path)}.png`,
  inLanguage: 'fr-FR',
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
