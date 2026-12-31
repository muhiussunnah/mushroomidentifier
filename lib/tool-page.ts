import type { Metadata } from 'next'
import { TOOL_PAGES } from '@/lib/tools'

const SITE = 'https://mushroomidentifiers.com'
const ORG_ID = `${SITE}/#organization`
const ORG = { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers', url: `${SITE}/` }

export const longDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
export const shortDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** The day a tool page went (or goes) live, from the registry. */
export const publishedOn = (slug: string, fallback: string) => (TOOL_PAGES.find((t) => t.slug === slug)?.publishAt ?? fallback).slice(0, 10)

export function toolMetadata(slug: string, title: string, description: string): Metadata {
  const url = `${SITE}${slug}`
  return { title, description, alternates: { canonical: url }, openGraph: { type: 'article', title, description, url, images: [`${SITE}/mushroom-fungi-identifier.webp`] } }
}

type SchemaInput = {
  slug: string
  title: string
  description: string
  /** Date the data was read or last checked (YYYY-MM-DD). */
  modified: string
  crumb: string
  faq: { q: string; a: string }[]
  dataset?: { name: string; description: string; variables: string[]; keywords: string[]; creditTo?: string }
}

/** Article + Dataset + Breadcrumb + FAQ, the same graph the morel pages use. */
export function toolSchema(i: SchemaInput) {
  const url = `${SITE}${i.slug}`
  const published = publishedOn(i.slug, i.modified)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article', '@id': `${url}#article`, url, headline: i.title, description: i.description,
      datePublished: published, dateModified: i.modified > published ? i.modified : published, inLanguage: 'en-US',
      author: ORG, publisher: ORG, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: i.crumb, item: url },
      ],
    },
    {
      '@type': 'FAQPage', '@id': `${url}#faq`,
      mainEntity: i.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  if (i.dataset) {
    graph.push({
      '@type': 'Dataset', '@id': `${url}#dataset`, name: i.dataset.name, description: i.dataset.description, url,
      creator: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers' }, dateModified: i.modified,
      spatialCoverage: { '@type': 'Place', name: 'United States' }, variableMeasured: i.dataset.variables, keywords: i.dataset.keywords,
      ...(i.dataset.creditTo ? { isBasedOn: i.dataset.creditTo } : {}),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
