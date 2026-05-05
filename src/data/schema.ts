import type { Location } from './locations';
import { locations } from './locations';
import { services } from './services';
import { reviews, averageRating, reviewCount } from './reviews';
import { faqs } from './faqs';
import { SITE_URL, FACEBOOK_URL, INSTAGRAM_URL, BRAND_NAME } from './nav';

const SAME_AS = [FACEBOOK_URL, INSTAGRAM_URL];

// TODO: Confirm openingHoursSpecification with confirmed hours for each location
const DEFAULT_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '19:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Saturday',
    opens: '09:00',
    closes: '17:00',
  },
];

export function barberShopSchema(loc: Location) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: `${BRAND_NAME} — ${loc.name}`,
    image: `${SITE_URL}${loc.image}`,
    url: `${SITE_URL}/${loc.slug}/`,
    telephone: loc.phoneTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.street2 ? `${loc.street}, ${loc.street2}` : loc.street,
      addressLocality: loc.city,
      addressRegion: loc.state,
      postalCode: loc.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: loc.lat,
      longitude: loc.lng,
    },
    openingHoursSpecification: DEFAULT_HOURS,
    priceRange: '$$',
    hasMap: loc.mapDirectionsUrl,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: averageRating.toFixed(1),
      reviewCount: String(reviewCount),
    },
    sameAs: SAME_AS,
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-color.jpg`,
    sameAs: SAME_AS,
    contactPoint: locations.map((l) => ({
      '@type': 'ContactPoint',
      telephone: l.phoneTel,
      contactType: 'customer service',
      areaServed: `${l.city}, ${l.state}`,
    })),
  };
}

export function servicesItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: s.name,
        description: s.description,
        offers: {
          '@type': 'Offer',
          price: s.price,
          priceCurrency: 'USD',
        },
        provider: {
          '@type': 'Organization',
          name: BRAND_NAME,
        },
      },
    })),
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function breadcrumbSchema(crumbs: { label: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.label,
      item: c.url.startsWith('http') ? c.url : `${SITE_URL}${c.url}`,
    })),
  };
}

export function reviewSchemaList() {
  return reviews.map((r) => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: r.rating,
      bestRating: 5,
    },
    author: { '@type': 'Person', name: r.name },
    reviewBody: r.text,
    name: r.title,
  }));
}
