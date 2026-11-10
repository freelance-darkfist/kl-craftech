import { company, faqs } from '#/data/site'

export const SITE_URL = company.url

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_URL).toString()
}

type SeoInput = {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
}

/**
 * Builds a consistent, crawlable head payload for every route:
 * title, description, canonical, Open Graph and Twitter cards.
 */
export function buildSeo({
  title,
  description,
  path,
  image = '/images/twisted-handle-bags-row.jpg',
  type = 'website',
}: SeoInput) {
  const url = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: company.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
      {
        property: 'og:image:alt',
        content: `${company.name} — ${company.positioning}`,
      },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

export const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': absoluteUrl('/#organisation'),
  name: company.name,
  legalName: company.legalName,
  description: company.description,
  url: SITE_URL,
  telephone: company.phone,
  email: company.email,
  image: absoluteUrl('/images/factory-warehouse.jpg'),
  logo: absoluteUrl('/images/twisted-handle-bags-row.jpg'),
  slogan: company.positioning,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Bank transfer, UPI, NEFT, RTGS',
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.addressLine,
    addressLocality: company.city,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: company.countryCode,
  },
  areaServed: {
    '@type': 'Country',
    name: company.country,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:30',
      closes: '19:00',
    },
  ],
  founder: {
    '@type': 'Person',
    name: company.contactPerson,
    jobTitle: company.contactRole,
  },
  knowsAbout: [
    'kraft paper bags',
    'custom printed paper bags',
    'twisted handle paper bags',
    'flat handle paper bags',
    'V-bottom paper bags',
    'sustainable packaging',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  url: SITE_URL,
  name: company.name,
  inLanguage: 'en-IN',
  publisher: { '@id': absoluteUrl('/#organisation') },
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function faqSchema(
  entries: ReadonlyArray<{ question: string; answer: string }> = faqs,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  }
}

export function jsonLdScript(schema: unknown) {
  return {
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  }
}
