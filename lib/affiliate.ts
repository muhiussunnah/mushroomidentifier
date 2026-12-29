/**
 * Amazon Associates placements.
 *
 * One tag for the whole site; the `ascsubtag` parameter tells the placements
 * apart in Associates Central → Reports → Tracking → Sub tag. Books link by
 * ISBN-10 (Amazon treats it as the ASIN, checked live on 2026-11-01). Gear
 * links go to a search result so a discontinued listing never breaks a box.
 * Rules we follow: no prices in our copy, rel="sponsored nofollow", and the
 * disclosure line on every box.
 */

import { AMAZON_TAG, BOOKS, GEAR, amazonUrl, esc, type Product } from '@/lib/affiliate-products'
import { introItems, slotCardHtml, type SlotPlace } from '@/lib/affiliate-slots'

export { amazonUrl, type Product }

export type AffiliateContext =
  | 'psychedelic'
  | 'northeast'
  | 'midwest'
  | 'pnw'
  | 'rockies'
  | 'west'
  | 'southeast'
  | 'wood'
  | 'edible'
  | 'safety'
  | 'health'
  | 'books-us'
  | 'grow'
  | 'preserve'
  | 'scope'
  | 'confirm'
  | 'default'

type Box = { eyebrow: string; heading: string; items: Product[] }

const BOXES: Record<AffiliateContext, Box> = {
  psychedelic: { eyebrow: 'Books for this guide', heading: 'Identification references worth owning', items: [BOOKS.stamets, BOOKS.demystified, GEAR.loupe] },
  northeast: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.northeast, BOOKS.baroni, GEAR.knife] },
  midwest: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.upperMidwest, BOOKS.midwest, GEAR.knife] },
  pnw: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.pnw, BOOKS.rain, GEAR.knife] },
  rockies: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.rockies, BOOKS.rain, GEAR.knife] },
  west: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.rain, BOOKS.demystified, GEAR.knife] },
  southeast: { eyebrow: 'Field guides for this region', heading: 'Books that cover these species', items: [BOOKS.southeast, BOOKS.audubon, GEAR.knife] },
  wood: { eyebrow: 'Gear for wood-growing species', heading: 'Tools that make this identification easier', items: [GEAR.loupe, GEAR.oysterKit, GEAR.dehydrator] },
  edible: { eyebrow: 'Foraging kit', heading: 'What experienced foragers carry', items: [GEAR.knife, GEAR.bag, BOOKS.audubon] },
  health: { eyebrow: 'Identification references', heading: 'Books and tools for a safer check', items: [BOOKS.audubon, BOOKS.demystified, GEAR.loupe] },
  safety: { eyebrow: 'Identification references', heading: 'Books and tools for a safer check', items: [BOOKS.audubon, BOOKS.demystified, GEAR.loupe] },
  'books-us': { eyebrow: 'Field guides for the United States', heading: 'Start with the guide for your region', items: [BOOKS.audubon, BOOKS.demystified, BOOKS.upperMidwest, BOOKS.northeast, BOOKS.pnw, BOOKS.southeast] },
  grow: { eyebrow: 'Grow kits mentioned in this guide', heading: 'Kits that fruit on the counter', items: [GEAR.bttrOyster, GEAR.nsBlueOyster, GEAR.inbloomLions] },
  preserve: { eyebrow: 'Equipment for drying mushrooms', heading: 'Dehydrators and a pressure canner', items: [GEAR.cosori5ss, GEAR.cosori10, GEAR.prestoCanner] },
  confirm: { eyebrow: 'Before you trust any ID', heading: 'Check this result against a field guide', items: [BOOKS.audubon, GEAR.loupe, BOOKS.demystified] },
  scope: { eyebrow: 'Microscopes for mushroom identification', heading: 'Two ways to start looking at spores', items: [GEAR.microscope, GEAR.loupe] },
  default: { eyebrow: 'Forager’s kit', heading: 'Books and tools for identification', items: [BOOKS.audubon, GEAR.loupe, GEAR.knife] },
}

/** States follow the area each book says it covers. Texas is in none of them, so it keeps the general picks. */
const REGION: Array<[RegExp, AffiliateContext]> = [
  [/-(pa|pennsylvania|new-york|new-jersey|ohio|massachusetts|connecticut|maine|vermont|new-hampshire|delaware)$/, 'northeast'],
  [/-(michigan|minnesota|wisconsin|illinois|indiana|iowa|missouri)$|poisonous-mushrooms-iowa/, 'midwest'],
  [/pacific-northwest|-(alaska|washington|oregon)$|washington-state/, 'pnw'],
  [/-(utah|new-mexico|colorado|idaho|montana|wyoming)$/, 'rockies'],
  [/-(georgia|florida|north-carolina|south-carolina|alabama|tennessee|virginia|kentucky|louisiana|arkansas|mississippi|maryland)$/, 'southeast'],
  [/-california$/, 'west'],
]

const regionFor = (slug: string): AffiliateContext | undefined => REGION.find(([re]) => re.test(slug))?.[1]

export function affiliateContextFor(slug: string, category?: string | null): AffiliateContext {
  const s = slug.replace(/^\//, '').toLowerCase()
  if (/gummies|mushroom-coffee/.test(s)) return 'health'
  if (/identifier-book|mushroom-book|mushrooms-books|field-guide/.test(s)) return 'books-us'
  if (/grow-kit|growing-kit|grow-your-own|grow-mushrooms|how-to-grow|grow-bags/.test(s)) return 'grow'
  if (/dry-mushrooms|dehydrat|preserv|freeze-dr|store-mushrooms/.test(s)) return 'preserve'
  if (/microscope|spore-print|spores-under/.test(s)) return 'scope'
  if (/psychedelic|psilocyb/.test(s)) return 'psychedelic'
  const region = regionFor(s)
  if (region) return region
  if (/tree|turkey|trametes|oyster|pleurotus|hericium|lions-mane|reishi|ganoderma|chaga|inonotus|laetiporus|lentinus|hypholoma|galerina|honey-mushroom|stinkhorn/.test(s)) return 'wood'
  if (/chanterelle|cantharellus|boletus|morchella|morel|puffball|inky-cap|agaricus-campestris|agaricus-arvensis|edible|wild-mushroom|how-to-identify|photograph|parts-explained|gills/.test(s)) return 'edible'
  if (/death-cap|amanita|poison|toxic|dog-ate|white-poisonous|small-brown|gyromitra|cortinarius|lepiota|chlorophyllum|omphalotus|scleroderma|can-two|deadly|safely/.test(s)) return 'safety'
  if (category === 'Safety') return 'safety'
  return 'default'
}

export const BOUNTY = {
  prime: `https://www.amazon.com/tryprimefree?tag=${AMAZON_TAG}`,
  audible: `https://www.amazon.com/dp/B00NB86OYE?tag=${AMAZON_TAG}`,
  kindleUnlimited: `https://www.amazon.com/kindle-dbs/hz/signup?tag=${AMAZON_TAG}`,
}

const DISCLOSURE = 'As an Amazon Associate, Mushroom Identifiers earns from qualifying purchases. Prices and availability are shown on Amazon. Gear pictures are illustrations of the product type; book covers are the real covers.'

function item(p: Product, subtag: string): string {
  const thumb = p.image ? `<a class="mi-aff-thumb" href="${amazonUrl(p, subtag)}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1"><img src="${p.image}" alt="" width="72" height="96" loading="lazy"></a>` : ''
  return `<li class="mi-aff-item">${thumb}<div class="mi-aff-text"><strong>${esc(p.title)}</strong><span class="mi-aff-by">${esc(p.by)}</span><span class="mi-aff-note">${esc(p.note)}</span></div><a class="mi-aff-btn" href="${amazonUrl(p, subtag)}" target="_blank" rel="sponsored nofollow noopener">See on Amazon</a></li>`
}

export function affiliateBoxHtml(context: AffiliateContext, placement: string): string {
  const box = BOXES[context] || BOXES.default
  const subtag = `${placement}-${context}`.replace(/[^a-z0-9-]/gi, '').slice(0, 40)
  return `<aside class="mi-aff" data-ctx="${context}"><div class="mi-aff-head"><span class="mi-aff-eyebrow">${esc(box.eyebrow)}</span><strong class="mi-aff-title">${esc(box.heading)}</strong></div><ul class="mi-aff-list">${box.items.map((p) => item(p, subtag)).join('')}</ul><p class="mi-aff-foot">Shipping these fast? <a href="${BOUNTY.prime}" target="_blank" rel="sponsored nofollow noopener">Try Prime free for 30 days</a>. ${DISCLOSURE}</p></aside>`
}

export function affiliateKitHtml(): string {
  const items = [GEAR.loupe, GEAR.knife, BOOKS.audubon]
  return `<aside class="mi-aff mi-aff-kit"><div class="mi-aff-head"><span class="mi-aff-eyebrow">Forager’s kit</span><strong class="mi-aff-title">Three things worth carrying</strong></div><ul class="mi-aff-list">${items.map((p) => `<li class="mi-aff-item">${p.image ? `<a class="mi-aff-thumb" href="${amazonUrl(p, 'sidebar-kit')}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1"><img src="${p.image}" alt="" width="56" height="72" loading="lazy"></a>` : ''}<div class="mi-aff-text"><strong>${esc(p.title)}</strong><span class="mi-aff-note">${esc(p.note)}</span></div><a class="mi-aff-btn" href="${amazonUrl(p, 'sidebar-kit')}" target="_blank" rel="sponsored nofollow noopener">Amazon</a></li>`).join('')}</ul><p class="mi-aff-foot"><a href="${BOUNTY.prime}" target="_blank" rel="sponsored nofollow noopener">Try Prime free for 30 days</a> for fast shipping. <a href="/mushroom-identifier-book">Compare field guides by region</a>. ${DISCLOSURE}</p></aside>`
}

/**
 * Pages where the product picks are the whole point, so nothing else is advertised:
 * no Prime banner here, and Ezoic ads are off in Ezoic > Ads > Ad restrictions >
 * Page and placement rules (one URL rule per page). To bring ads back, change both.
 */
export const PICKS_ONLY_PAGES = new Set(['mushroom-grow-kit-for-beginners'])

/** Prime free-trial link. The subtag separates the bar from the banners in reports. */
export function primeUrl(sub: string): string {
  return `${BOUNTY.prime}&ascsubtag=${encodeURIComponent(sub)}`
}

/**
 * Amazon's Black Friday Week and Cyber Monday run November 19 to 30, 2026. The bar and
 * the banners point at the deals page for that window and go back to Prime afterwards.
 * The end is midnight Pacific at the close of November 30.
 */
export const BLACK_FRIDAY = { start: Date.UTC(2026, 10, 18, 0, 0), end: Date.UTC(2026, 11, 1, 8, 0) }

export function isBlackFriday(now = Date.now()): boolean {
  return now >= BLACK_FRIDAY.start && now < BLACK_FRIDAY.end
}

/** Black Friday deals page with a bf- subtag, so the report separates it from Prime. */
export function blackFridayUrl(sub: string): string {
  return `https://www.amazon.com/blackfriday?tag=${AMAZON_TAG}&ascsubtag=${encodeURIComponent(`bf-${sub}`.slice(0, 40))}`
}

function blackFridayBannerHtml(sub: string): string {
  const u = blackFridayUrl(sub)
  return `<aside class="mi-prime mi-bf"><a class="mi-prime-img mi-bf-badge" href="${u}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1"><span class="mi-bf-badge-top">Black Friday</span><span class="mi-bf-badge-mid">Deals</span><span class="mi-bf-badge-tag">Limited time</span></a><div class="mi-prime-text"><span class="mi-prime-eyebrow"><span class="mi-bf-dot"></span>Black Friday deals are live on Amazon</span><strong class="mi-prime-title">Hurry, grab them before they’re gone</strong><span class="mi-prime-sub">Limited-time discounts. See today’s prices on kits and gear.</span></div><a class="mi-prime-btn" href="${u}" target="_blank" rel="sponsored nofollow noopener">Grab the deals</a></aside>`
}

/**
 * In-content landscape banner, 728x90 on desktop. Part of the article flow. Only the
 * top place shows Prime: a `mid-` or `end-` sub returns a product card for that page.
 */
export function primeBannerHtml(sub: string): string {
  const place = sub.match(/^(high|mid|end)-(.+)$/)
  if (place) return slotCardHtml(place[1] as SlotPlace, place[2], affiliateContextFor(place[2]))
  if (isBlackFriday()) return blackFridayBannerHtml(sub)
  const u = primeUrl(sub)
  return `<aside class="mi-prime"><a class="mi-prime-img" href="${u}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1"><img src="/affiliate/prime.webp" alt="" width="160" height="90" loading="lazy"></a><div class="mi-prime-text"><span class="mi-prime-eyebrow">Free for 30 days</span><strong class="mi-prime-title">Try Amazon Prime free</strong><span class="mi-prime-sub">Fast delivery on field guides, kits and gear.</span></div><a class="mi-prime-btn" href="${u}" target="_blank" rel="sponsored nofollow noopener">Start free trial</a></aside>`
}

function gridItem(p: Product, rank: number, sub: string): string {
  const u = amazonUrl(p, sub)
  return `<li class="mi-grid-item"><span class="mi-grid-rank">${rank}</span><a class="mi-grid-img" href="${u}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1"><img src="${p.image || ''}" alt="${esc(p.title)}" width="240" height="180" loading="lazy"></a><span class="mi-grid-tag">${esc(p.by)}</span><a class="mi-grid-name" href="${u}" target="_blank" rel="sponsored nofollow noopener">${esc(p.title)}</a><a class="mi-grid-btn" href="${u}" target="_blank" rel="sponsored nofollow noopener">See it on Amazon</a></li>`
}

/** Three-card "Our picks at a glance" row, placed right after the intro. */
export function picksGridHtml(context: AffiliateContext, slug = ''): string {
  const items = (context === 'wood' || context === 'edible' || context === 'default') && introItems(slug)
  const list = items || (BOXES[context] || BOXES.default).items
  const sub = `intro-${context}`.replace(/[^a-z0-9-]/gi, '').slice(0, 40)
  return `<aside class="mi-grid"><p class="mi-grid-title">Our picks at a glance</p><ol class="mi-grid-list">${list.slice(0, 3).map((p, i) => gridItem(p, i + 1, sub)).join('')}</ol></aside>`
}

/**
 * Roundups show three cards after the intro. This adds every other reviewed product as a
 * compact row under them, so the whole list is on the first screens. Name, "Best for"
 * line, score and link are read from each product's own box further down the page (the
 * `entry-` links), so the rows can never disagree with the review. Phones show the short
 * name from the sidebar list where there is one. The subtag of a row starts with `rows-`.
 */
export function addPickRows(html: string): string {
  const data = html.match(/<!--MI-PICKS:(\[[\s\S]*?\])-->/)
  const gridAt = html.indexOf('<aside class="mi-grid">')
  if (!data || gridAt < 0 || html.includes('mi-rows-foot')) return html
  const asinOf = (text = '') => text.match(/\/dp\/([A-Z0-9]{10})/)?.[1] || ''
  const short = new Map<string, string>()
  try {
    for (const p of JSON.parse(data[1]) as { n: string; u: string }[]) short.set(asinOf(p.u), p.n)
  } catch {
    return html
  }
  const gridEnd = html.indexOf('</aside>', gridAt)
  const cards = html.slice(gridAt, gridEnd).match(/<li class="mi-grid-item">[\s\S]*?<\/li>/g) || []
  const seen = new Set(cards.map(asinOf))
  const rows: string[] = []
  for (const box of html.slice(gridEnd).match(/<aside class="mi-aff">[\s\S]*?<\/aside>/g) || []) {
    const pick = (re: RegExp) => box.match(re)?.[1] || ''
    const asin = asinOf(box)
    const href = pick(/href="([^"]*ascsubtag=entry-[^"]*)"/).replace('ascsubtag=entry-', 'ascsubtag=rows-')
    const name = pick(/<strong>([\s\S]*?)<\/strong>/)
    const image = pick(/<img src="([^"]+)"/)
    if (!asin || seen.has(asin) || !href || !name || !image) continue
    seen.add(asin)
    const by = pick(/mi-aff-by">([\s\S]*?)<\/span>/)
    const score = pick(/mi-aff-note">Our score: ([\d.]+)\/10/)
    const small = short.has(asin) ? esc(short.get(asin) as string) : name
    rows.push(`<li class="mi-rows-item"><a class="mi-row" href="${href}" target="_blank" rel="sponsored nofollow noopener"><span class="mi-row-rank">${cards.length + rows.length + 1}</span><span class="mi-row-img"><img src="${image}" alt="" width="88" height="66" loading="lazy"></span><span class="mi-row-text"><span class="mi-row-name">${name}</span><span class="mi-row-name mi-row-short">${small}</span><span class="mi-row-by">${by}${score ? `<span class="mi-row-score"> · Our score ${score}/10</span>` : ''}</span></span><span class="mi-row-btn">Check it</span></a></li>`)
  }
  const list = rows.length ? `<ol class="mi-rows" start="${cards.length + 1}">${rows.join('')}</ol>` : ''
  const foot = '<span class="mi-rows-foot">As an Amazon Associate, we earn from qualifying purchases. Gear pictures show the product type.</span>'
  return html.slice(0, gridEnd) + list + foot + html.slice(gridEnd)
}

/**
 * Prime banner after the intro, then two product cards matched to the page: before
 * the section nearest the middle, and at the end. The subtag shows which place earns.
 */
function addBanners(html: string, tag: string, slug: string): string {
  const first = html.search(/<h[23][\s>]/i)
  const faq = html.search(/<h2[^>]*>[^<]*Frequently Asked Questions/i)
  const stop = faq > 0 ? faq : html.length
  const centre = (Math.max(first, 0) + stop) / 2
  const heads = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index as number).filter((i) => i > first && i < stop)
  const mid = heads.length ? heads.reduce((a, b) => (Math.abs(b - centre) < Math.abs(a - centre) ? b : a)) : -1
  const midCard = mid > 0 ? slotCardHtml('mid', slug, tag, html) : ''
  let out = html + slotCardHtml('end', slug, tag, html + midCard)
  if (mid > 0) out = out.slice(0, mid) + midCard + out.slice(mid)
  if (PICKS_ONLY_PAGES.has(slug)) return out
  const top = primeBannerHtml(`top-${tag}`.slice(0, 40))
  return first > 0 ? out.slice(0, first) + top + out.slice(first) : top + out
}

/**
 * Article placements. Right after the intro: the picks grid, then the Prime
 * banner. Two product cards follow, in the middle and at the end. Long articles add one box before the FAQ. Poison and safety pages
 * keep the products lower down, so the warning comes first. Pages with
 * hand-placed cards keep those and only gain what they lack.
 */
export function injectAffiliateBoxes(html: string, context: AffiliateContext, slug = ''): string {
  if (!html) return html
  html = addPickRows(html)
  const hasGrid = html.includes('class="mi-grid')
  const handPlaced = hasGrid || html.includes('class="mi-aff')
  const tag = context.replace(/[^a-z0-9-]/gi, '')
  const page = slug.replace(/^\//, '').toLowerCase() || tag
  const h2s = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index as number)

  if (context === 'safety' || context === 'health') {
    if (handPlaced) return addBanners(html, tag, page)
    const main = affiliateBoxHtml(context, 'article')
    if (h2s.length < 4) return addBanners(html + main, tag, page)
    return addBanners(html.slice(0, h2s[2]) + main + html.slice(h2s[2]), tag, page)
  }

  const first = html.search(/<h[23][\s>]/i)
  const grid = hasGrid ? '' : picksGridHtml(context, page)
  let out = first > 0 ? html.slice(0, first) + grid + html.slice(first) : grid + html
  if (!handPlaced && h2s.length >= 8) {
    const faq = out.search(/<h2[^>]*>[^<]*(Frequently Asked Questions|Final Safety)/i)
    if (faq > 0) out = out.slice(0, faq) + affiliateBoxHtml(context === 'edible' ? 'default' : 'edible', 'article-end') + out.slice(faq)
  }
  return addBanners(out, tag, page)
}

/** List of the other grow pages, placed before the FAQ. The pillar comes first. */
export function addGrowGuides(html: string, guides: { slug: string; title: string }[]): string {
  if (!html || !guides.length) return html
  const sorted = [...guides].sort((a, b) => Number(b.slug === '/mushroom-grow-kits') - Number(a.slug === '/mushroom-grow-kits') || a.title.localeCompare(b.title))
  const items = sorted.map((g) => `<li><a href="https://mushroomidentifiers.com${g.slug}">${esc(g.title.replace(/\s*\(.*?\)\s*$/, ''))}</a></li>`).join('')
  const list = `<aside class="mi-guides"><div class="mi-guides-title">More grow guides</div><ul>${items}</ul></aside>`
  const faq = html.search(/<h2[^>]*>[^<]*Frequently Asked Questions/i)
  return faq > 0 ? html.slice(0, faq) + list + html.slice(faq) : html + list
}

/** One product per context for the sticky sidebar card. */
const PICK: Record<AffiliateContext, { product: Product; tag: string; image: string; alt: string }> = {
  psychedelic: { product: BOOKS.stamets, tag: 'The reference for this guide', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  northeast: { product: BOOKS.northeast, tag: 'Field guide for your region', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  midwest: { product: BOOKS.upperMidwest, tag: 'Field guide for your region', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  pnw: { product: BOOKS.pnw, tag: 'Field guide for your region', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  rockies: { product: BOOKS.rockies, tag: 'Field guide for your region', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  west: { product: BOOKS.rain, tag: 'Pocket guide for the West', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  southeast: { product: BOOKS.southeast, tag: 'Field guide for your region', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  wood: { product: GEAR.knife, tag: 'The one tool every forager carries', image: '/affiliate-pick-knife.webp', alt: 'Curved mushroom knife with a brush beside a basket of mushrooms, illustration' },
  edible: { product: GEAR.knife, tag: 'The one tool every forager carries', image: '/affiliate-pick-knife.webp', alt: 'Curved mushroom knife with a brush beside a basket of mushrooms, illustration' },
  health: { product: BOOKS.audubon, tag: 'The first book to own', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  safety: { product: BOOKS.audubon, tag: 'The first book to own', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  'books-us': { product: BOOKS.demystified, tag: 'The reference experts use', image: '/affiliate-pick-books.webp', alt: 'Stack of mushroom field guides with a hand lens, illustration' },
  grow: { product: GEAR.bttrOyster, tag: 'Beginner kit for this guide', image: '/affiliate/oysterKit.webp', alt: 'Oyster mushroom grow kit' },
  preserve: { product: GEAR.cosori5ss, tag: 'Dehydrator for this guide', image: '/affiliate/dehydrator.webp', alt: 'Food dehydrator' },
  confirm: { product: BOOKS.audubon, tag: 'The first book to own', image: '/affiliate/audubon.webp', alt: 'Field guide' },
  scope: { product: GEAR.microscope, tag: 'For looking at spores', image: '/affiliate/microscope.webp', alt: 'Compound microscope' },
  default: { product: GEAR.knife, tag: 'The one tool every forager carries', image: '/affiliate-pick-knife.webp', alt: 'Curved mushroom knife with a brush beside a basket of mushrooms, illustration' },
}

export function affiliatePickHtml(context: AffiliateContext = 'default'): string {
  const pick = PICK[context] || PICK.default
  const p = pick.product
  const url = amazonUrl(p, `sidebar-pick-${context}`)
  return `<aside class="mi-aff mi-pick"><span class="mi-pick-tag">Editor’s pick</span><a class="mi-pick-img" href="${url}" target="_blank" rel="sponsored nofollow noopener"><img src="${p.image || pick.image}" alt="${esc(p.title)}" width="320" height="240" loading="lazy"></a><p class="mi-pick-eyebrow">${esc(pick.tag)}</p><strong class="mi-pick-title">${esc(p.title)}</strong><span class="mi-aff-by">${esc(p.by)}</span><span class="mi-aff-note">${esc(p.note)}</span><a class="mi-aff-btn mi-pick-btn" href="${url}" target="_blank" rel="sponsored nofollow noopener">Check price on Amazon</a><p class="mi-aff-foot">${DISCLOSURE}</p></aside>`
}
