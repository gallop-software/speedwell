import type { ReactNode } from 'react'
import type { PageMetadata } from '@/utils/page-helpers'
import { pageStructuredData } from '@/utils/structured-data'

interface PageWrapperProps {
  children: ReactNode
  metadata?: PageMetadata
}

export function PageWrapper({ children, metadata }: PageWrapperProps) {
  return (
    <>
      {/* A plain script tag, so the structured data is in the HTML itself.
          next/script adds it only once the page's JavaScript runs, and many
          crawlers, AI ones especially, never run it. */}
      <script
        id="schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData(metadata)).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />
      <main className="[&>.content-wrapper]:px-6 [&>.content-wrapper]:lg:px-8 [&>.content-wrapper]:mx-auto [&>.content-wrapper]:max-w-3xl [&>.aligncontent]:px-6 [&>.aligncontent]:lg:px-8 [&>.aligncontent]:mx-auto [&>.aligncontent]:max-w-3xl [&>*:last-child:not(div):not(section)]:mb-40 [&>*:last-child:is(.content-wrapper)]:mb-40">
        {children}
      </main>
    </>
  )
}
