/**
 * Tool and data pages that live in code, not in the CMS. One list feeds the
 * sitewide links block, the all-guides index, the sitemap and the
 * "More identification charts" boxes, so a new tool is linked everywhere at once.
 *
 * Scheduled pages come from lib/data/tool-pages.json (written by the content
 * workspace's tools/gems4_build.py). A page with a publishAt in the future is
 * built but hidden: middleware.ts answers 404 for it, and every list below
 * leaves it out until its time comes.
 */
import scheduled from '@/lib/data/tool-pages.json'

export type ToolPage = { slug: string; title: string; short: string; updated: string; publishAt?: string; group?: string }

const BASE: ToolPage[] = [
  { slug: '/morel-mushroom-map', title: 'Morel Mushroom Map: Sightings and Season by State', short: 'Morel mushroom map', updated: '2026-12-23', group: 'Maps and seasons' },
  { slug: '/morel-mushroom-price', title: 'Morel Mushroom Price per Pound: Price Check and Calculator', short: 'Morel price calculator', updated: '2026-12-23', group: 'Prices' },
  { slug: '/mushroom-identification-quiz', title: 'Mushroom Identification Quiz', short: 'Mushroom identification quiz', updated: '2026-03-31', group: 'Quizzes' },
]

export const TOOL_PAGES: ToolPage[] = [...BASE, ...(scheduled as ToolPage[])]

export const isLive = (t: ToolPage, now = Date.now()) => !t.publishAt || Date.parse(t.publishAt) <= now

/** Tool pages that are published at this moment. */
export const liveTools = (now = Date.now()) => TOOL_PAGES.filter((t) => isLive(t, now))

/** Newest first: scheduled pages by their publish time, the older fixed ones after them. */
export const newestTools = (count: number, now = Date.now()) =>
  [...liveTools(now)].sort((a, b) => (b.publishAt ?? b.updated).localeCompare(a.publishAt ?? a.updated)).slice(0, count)

const BY_SLUG = new Map(TOOL_PAGES.map((t) => [t.slug, t]))

/** Title of a tool page, only once it is live. */
export const liveToolTitle = (slug: string, now = Date.now()) => {
  const t = BY_SLUG.get(slug)
  return t && isLive(t, now) ? t.title : undefined
}

export const TOOL_TITLES: Record<string, string> = Object.fromEntries(TOOL_PAGES.map((t) => [t.slug, t.title]))
