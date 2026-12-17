import {
  baseURL,
  businessId,
  defaultStructuredData,
  websiteId,
} from '@/app/metadata'
import type { PageMetadata } from '@/utils/page-helpers'

/** A page's name without what follows it in the title: "Portfolio | Speedwell". */
function shortName(title: string): string {
  return title.split(/\s+[|–-]\s+/)[0] ?? title
}

/**
 * The page's schema.org graph, made from its metadata: the business and the
 * site, then the page itself, where it sits, and the post or service it is
 * about. A page adds anything else through `structuredData`.
 */
export function pageStructuredData(metadata?: PageMetadata): object {
  const graph = [...defaultStructuredData]
  const path = metadata?.alternates?.canonical

  if (metadata?.title && path) {
    const url = path === '/' ? baseURL : baseURL + path
    const name = shortName(metadata.title)
    const isPost = path.startsWith('/post/')
    const image = metadata.featuredImage?.url ?? metadata.openGraph?.image?.url
    const published = metadata.publishDate ?? metadata.date
    const modified = metadata.modifiedDate ?? published

    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: metadata.title,
      description: metadata.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
      ...(image && { primaryImageOfPage: image }),
      ...(published && { datePublished: published }),
      ...(modified && { dateModified: modified }),
    })

    if (path !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseURL },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      })
    }

    if (isPost) {
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        headline: name,
        description: metadata.description,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        ...(image && { image }),
        ...(published && { datePublished: published }),
        ...(modified && { dateModified: modified }),
        ...(metadata.categories && { articleSection: metadata.categories }),
        author: metadata.authors?.map((author) => ({
          '@type': 'Organization',
          ...author,
        })) ?? { '@id': businessId },
        publisher: { '@id': businessId },
      })
    }

    if (metadata.service) {
      graph.push({
        '@type': 'Service',
        '@id': `${url}#service`,
        name: metadata.service,
        serviceType: metadata.service,
        description: metadata.description,
        url,
        ...(image && { image }),
        provider: { '@id': businessId },
      })
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [...graph, ...(metadata?.structuredData ?? [])],
  }
}
