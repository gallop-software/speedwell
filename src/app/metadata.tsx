export const baseURL =
  process.env.NEXT_PUBLIC_PRODUCTION_URL || 'http://localhost:3000'

// Default social-share image: URL, width and height from _data/_studio.json
export const defaultOGImage = {
  url: 'https://speedwell-cdn.gallop.software/images/banner-lg.jpg',
  width: 1400,
  height: 840,
}

export const defaultSEOConfig = {
  creator: 'Speedwell',
  publisher: 'Speedwell',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': 30,
      'max-image-preview': 'large' as const,
      'max-snippet': 160,
    },
  },
}

/** What the other structured data points at, so that it is all one business. */
export const businessId = `${baseURL}/#business`
export const websiteId = `${baseURL}/#website`

/**
 * The business, as Google and AI assistants read it, on every page.
 *
 * These are the demo's details. Replace every one with your own, and make them
 * match your Google Business Profile exactly. Choose the closest `@type` at
 * https://schema.org/LocalBusiness (Dentist, Attorney, Restaurant, Plumber...).
 *
 * Only state what is true and visible on the site. Ratings and reviews are left
 * out on purpose: Google does not accept a business's own markup for them.
 */
export const defaultStructuredData: object[] = [
  {
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId,
    name: 'Timmerman Interior Designer',
    description:
      'An interior design studio for residential and commercial spaces, from color consultation and space planning to full renovations.',
    url: baseURL,
    image: defaultOGImage.url,
    telephone: '+1-555-123-4567',
    email: 'me@your-company.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main Street',
      addressLocality: 'Your City',
      addressRegion: 'TX',
      postalCode: '00000',
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '16:00',
      },
    ],
    priceRange: '$$',
    areaServed: { '@type': 'City', name: 'Your City' },
    sameAs: [
      'https://www.facebook.com/speedwell',
      'https://instagram.com/speedwell',
    ],
  },
  {
    '@type': 'WebSite',
    '@id': websiteId,
    name: 'Speedwell',
    url: baseURL,
    publisher: { '@id': businessId },
  },
]
