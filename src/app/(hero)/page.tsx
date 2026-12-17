import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Spotlight from './_blocks/spotlight'
import Highlights from './_blocks/highlights'
import Services from './_blocks/services'
import Archive from './_blocks/archive'

function Content() {
  return (
    <>
      <Hero />
      <Spotlight />
      <Highlights />
      <Services />
      <Archive />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Speedwell | Premium Next.js Website Template',
  description:
    'An elegant Next.js website template for small businesses that win clients on taste. Strong design, structured data on every page, and a codebase made to be changed with AI.',
  keywords: [
    'next.js template',
    'react template',
    'website template',
    'tailwind css',
    'typescript',
    'landing page',
    'business template',
    'startup template',
    'agency template',
    'modern web design',
    'responsive design',
    'seo optimized',
  ],
  publishDate: '2024-01-01T00:00:00Z',
  modifiedDate: '2026-12-17T00:00:00Z',
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Gallop Software' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Speedwell',
    title: 'Speedwell | Premium Next.js Website Template',
    description:
      'A complete small business website with custom-looking design, built to be found by Google and AI assistants, and made yours by describing what you want.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/banner-lg.jpg',
      width: 1400,
      height: 840,
      alt: 'Speedwell Next.js Template Preview',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speedwell | Premium Next.js Website Template',
    description:
      'A complete small business website with custom-looking design, built to be found and easy to change with AI.',
    image: 'https://speedwell-cdn.gallop.software/images/banner-lg.jpg',
  },
  category: 'Web Development',
  applicationName: 'Speedwell',
}

export const generateMetadata = () => generatePageMetadata(metadata)
export default function Page() {
  return (
    <PageWrapper metadata={metadata}>
      <Content />
    </PageWrapper>
  )
}
