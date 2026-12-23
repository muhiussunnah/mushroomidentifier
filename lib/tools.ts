/**
 * Tool and data pages that live in code, not in the CMS. One list feeds the
 * sitewide links block, the all-guides index, the sitemap and the
 * "More identification charts" boxes, so a new tool is linked everywhere at once.
 */
export type ToolPage = { slug: string; title: string; short: string; updated: string }

export const TOOL_PAGES: ToolPage[] = [
  { slug: '/morel-mushroom-map', title: 'Morel Mushroom Map: Sightings and Season by State', short: 'Morel mushroom map', updated: '2026-12-23' },
  { slug: '/morel-mushroom-price', title: 'Morel Mushroom Price per Pound: Price Check and Calculator', short: 'Morel price calculator', updated: '2026-12-23' },
  { slug: '/mushroom-identification-quiz', title: 'Mushroom Identification Quiz', short: 'Mushroom identification quiz', updated: '2026-03-31' },
]

export const TOOL_TITLES: Record<string, string> = Object.fromEntries(TOOL_PAGES.map((t) => [t.slug, t.title]))
