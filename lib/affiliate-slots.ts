/**
 * Page-matched product cards. They fill the middle and end places where a Prime
 * banner used to sit (the top banner stays), and one higher place on pages whose
 * first product came late. The page's slug picks a topic, the topic lists products
 * in order, and products already shown on the page are skipped.
 */
import { BOOKS as B, GEAR as G, amazonUrl, esc, type Product } from '@/lib/affiliate-products'

export type SlotPlace = 'high' | 'mid' | 'end'

type Topic = {
  test: RegExp
  /** Heading of the high and middle card, then of the end card. */
  mid: string
  end: string
  items: Product[]
  /** Products for the picks grid after the intro, when the general three do not fit the page. */
  intro?: Product[]
  /** Never fill up from the general list, which holds foraging gear. */
  strict?: boolean
}

const REGION_BOOKS: Record<string, Product[]> = {
  northeast: [B.northeast, B.baroni],
  midwest: [B.upperMidwest, B.midwest],
  pnw: [B.pnw, B.rain],
  rockies: [B.rockies, B.rain],
  west: [B.rain, B.demystified],
  southeast: [B.southeast, B.audubon],
}

const GROW_KITS = [G.bttrOyster, G.nsBlueOyster, G.inbloomLions, G.goldenOyster]

/** In a damp room the same tool answers a different question. */
const HOUSE_HYGROMETER: Product = { ...G.hygrometer, note: 'Shows how damp a room is. Indoor mushrooms mean something is staying wet.' }

/** Growers use the same pressure canner to sterilize grain and sawdust. */
const GROW_CANNER: Product = { ...G.prestoCanner, note: 'Growers use a pressure canner to sterilize jars of grain and small bags of sawdust.' }

/** First match wins, so narrow topics come before broad ones. */
const TOPICS: Topic[] = [
  { test: /^(cream-of-mushroom-soup-(substitute|calories)|mushroom-substitute|how-long-to-cook-mushrooms|canned-mushrooms|types-of-edible-mushrooms|mushrooms-and-gout)$/, mid: 'Weigh it, or grow your own', end: 'More for the kitchen', items: [G.scale, G.bttrOyster, G.nsBlueOyster, G.cosori5ss] },
  { test: /^can-you-freeze-mushrooms$/, mid: 'For the freezer', end: 'More for the kitchen', items: [G.vacuumSealer, G.scale, G.cosori5ss, G.bttrOyster] },
  { test: /^how-to-rehydrate-dried-mushrooms$/, mid: 'Dry your own', end: 'More for the kitchen', items: [G.cosori5ss, G.vacuumSealer, G.scale, G.bttrOyster] },
  { test: /^(masters-mix|mushroom-substrate|grain-spawn)$/, mid: 'For mixing and sterilizing', end: 'More for the grow room', items: [G.scale, GROW_CANNER, B.ggm, G.hygrometer] },
  { test: /^mushroom-life-cycle$/, mid: 'Watch it happen at home', end: 'For a closer look', items: [G.bttrOyster, G.nsBlueOyster, G.loupe, B.entangled] },
  { test: /^wine-cap-mushroom-spawn$/, mid: 'For the wine cap bed', end: 'Other species to try outdoors', items: [G.wineCap, B.ggm, G.shiitakePlugs, G.lionsPlugs] },
  { test: /^(reishi-supplements|mushroom-complex)$/, mid: 'The mushroom itself, at home', end: 'Read more about fungi', items: [G.inbloomLions, G.bttrOyster, B.entangled, B.demystified] },
  { test: /^mushroom-tracker$/, mid: 'For the walk to your spot', end: 'For keeping and learning', items: [G.forageKit, B.dk, G.loupe, B.audubon, G.cosori5ss, B.dying] },
  { test: /^(mycelium|mycelium-or-mold|trichoderma|cobweb-mold|liquid-culture|martha-tent|how-to-sell-mushrooms)$/, mid: 'For a clean grow', end: 'When you are ready for more', items: [G.hygrometer, GROW_CANNER, G.scale, B.ggm, G.bttrOyster, G.goldenOyster] },
  { test: /^(are-mushrooms-(vegetables|keto|low-fodmap)|can-you-eat-raw-mushrooms|moldy-mushrooms|what-do-mushrooms-taste-like|pickled-mushrooms|mushroom-allergy|how-to-cook-(lions-mane|enoki-mushrooms)|shiitake-mushroom-powder|mushroom-powder)$/, mid: 'For the kitchen', end: 'More for the kitchen', items: [G.scale, G.cosori5ss, G.vacuumSealer, G.bttrOyster] },
  { test: /^(mushroom-leather|mycelium-network|national-mushroom-day|do-deer-eat-mushrooms|ghost-pipe)$/, mid: 'Read more about fungi', end: 'For your next walk', items: [B.entangled, B.demystified, G.forageKit, B.audubon] },
  { test: /^fairy-ring$/, mid: 'For the lawn, and for the ID', end: 'Know what is coming up', items: [G.aerator, G.loupe, B.audubon, B.dk] },
  { test: /^(mushroom-look-alikes|(chicken-of-the-woods|oyster-mushroom|hen-of-the-woods|lions-mane|puffball-mushroom|honey-mushroom|matsutake|turkey-tail|shaggy-mane|lobster-mushroom|king-bolete|dryads-saddle|chaga)-look-alikes|false-chanterelle-vs-chanterelle|hen-of-the-woods-vs-chicken-of-the-woods)$/, mid: 'For a second check', end: 'For your next walk', items: [G.loupe, B.audubon, G.forageKit, B.dying] },
  { test: /compost-for-lawns/, mid: 'For topdressing a lawn', end: 'More for the lawn', items: [G.spreader, G.compostBag, G.aerator, G.cart] },
  { test: /mushroom-compost/, mid: 'For buying and moving compost', end: 'More for the beds', items: [G.compostBag, G.cart, G.spreader, G.wineCap] },
  { test: /in-grass|get-rid-of-mush|lawn/, mid: 'For the lawn, and for the ID', end: 'Know what is coming up', items: [G.aerator, G.loupe, B.audubon, B.dk] },
  { test: /in-house|indoors/, mid: 'Check the damp first', end: 'Know what is coming up', items: [HOUSE_HYGROMETER, G.loupe, B.audubon, B.dk] },
  { test: /slime-mold|stinkhorn/, mid: 'Read more about fungi', end: 'Know what is coming up', items: [B.entangled, B.dk, B.audubon, G.loupe] },
  { test: /yard|growing-in-m|mulch|potted-plant|artillery-fungus/, mid: 'Know what is coming up', end: 'For a closer look', items: [B.audubon, B.dk, G.loupe, B.dying] },
  { test: /conversion/, mid: 'For exact amounts', end: 'More for the kitchen', items: [G.scale, G.cosori5ss, G.vacuumSealer, G.bttrOyster] },
  { test: /lions-mane.*(nutrition|price)/, mid: 'Weigh it, or grow your own', end: 'More for the kitchen', items: [G.scale, G.inbloomLions, G.lionsPlugs, G.cosori5ss] },
  { test: /shiitake.*(nutrition|price)/, mid: 'Weigh it, or grow your own', end: 'More for the kitchen', items: [G.scale, G.shiitakePlugs, G.logWax, G.cosori5ss] },
  { test: /oyster.*(nutrition|price)/, mid: 'Weigh it, or grow your own', end: 'More kits for the counter', items: [G.scale, G.bttrOyster, G.nsBlueOyster, G.goldenOyster] },
  { test: /(morel|chanterelle|porcini).*(nutrition|price)/, mid: 'For the pickers', end: 'For keeping a good haul', items: [G.scale, G.forageKit, G.cosori5ss, G.vacuumSealer] },
  { test: /truffle/, mid: 'For serving truffles', end: 'Read more about fungi', items: [G.truffleSlicer, G.scale, B.entangled, B.demystified] },
  { test: /price-per-pound|calories|nutrition|carbs-in|protein-in|vitamin-d|potassium-in|fiber-in|glycemic/, mid: 'Weigh it, or grow your own', end: 'More for the kitchen', items: [G.scale, G.bttrOyster, G.nsBlueOyster, G.cosori5ss] },
  { test: /how-long-do|store-mush|mushrooms-last/, mid: 'For keeping mushrooms longer', end: 'More for the kitchen', items: [G.vacuumSealer, G.cosori5ss, G.cosoriBudget, G.bttrOyster] },
  { test: /mushroom-logs/, mid: 'What a log needs', end: 'Other species to try outdoors', items: [G.shiitakePlugs, G.logWax, G.lionsPlugs, G.wineCap] },
  { test: /growing-temperature/, mid: 'Check your room, then choose a kit', end: 'More kits for the counter', items: [G.hygrometer, G.bttrOyster, G.goldenOyster, G.inbloomLions] },
  { test: /mushroom-farms|mushroom-recall/, mid: 'Grow your own at home', end: 'More kits for the counter', items: GROW_KITS },
  { test: /gummies|coffee|ryze|matcha|-tea$|functional-mushrooms|chaga-benefits|lions-mane-(powder|side-effects)/, mid: 'The mushroom itself, at home', end: 'Read more about fungi', items: [G.inbloomLions, G.bttrOyster, B.entangled, B.audubon] },
  { test: /bioluminescent|glow/, mid: 'For a night walk', end: 'Read more about fungi', items: [G.headlamp, B.entangled, B.demystified, G.loupe] },
  { test: /pronunciation|state-mushrooms|largest-mushroom/, mid: 'Read more about fungi', end: 'For your next walk', items: [B.entangled, B.demystified, G.forageKit, B.audubon] },
  { test: /dogs|dog-ate|can-cats/, mid: 'Know what grows in your yard', end: 'More references', items: [B.audubon, G.loupe, B.demystified, B.dk] },
  { test: /festival/, mid: 'For your first foray', end: 'Take these along', items: [G.forageKit, B.dying, B.audubon, G.loupe] },
  { test: /psychedelic|psilocyb/, mid: 'References for a second check', end: 'Read more about fungi', items: [B.audubon, B.entangled, B.dk, B.dying, G.loupe], strict: true },
  { test: /poison|red-mushroom-with-white-spots|death-cap|destroying-an|amanita|deadly|toxic|lepiota|cortinarius|galerina|omphalotus|scleroderma|chlorophyllum|xanthodermus|gyromitra|false-morel|fasciculare/, mid: 'Check it against a book', end: 'For a careful first season', items: [B.dying, B.dk, B.withoutFear, G.loupe, B.demystified], strict: true },
  { test: /grow-kit|growing-kit|grow-mushrooms|how-to-grow|grow-your-own|grow-bags|all-in-one/, mid: 'Check your room before you order', end: 'When you are ready for more', items: [G.hygrometer, G.goldenOyster, G.wineCap, B.ggm, G.shiitakePlugs, G.lionsPlugs] },
  { test: /dry-mush|dehydrat|preserv|freeze-dr/, mid: 'Store them airtight', end: 'For the next haul', items: [G.vacuumSealer, G.cosoriBudget, G.forageKit, G.scale] },
  { test: /golden-oyster/, mid: 'Grow oysters at home', end: 'For your next find', items: [G.nsBlueOyster, G.hygrometer, G.cosori5ss, B.audubon], intro: [G.goldenOyster, G.bttrOyster, G.loupe] },
  { test: /oyster|pleurotus/, mid: 'Grow oysters at home', end: 'For your next find', items: [G.goldenOyster, G.hygrometer, G.cosori5ss, B.audubon, G.nsBlueOyster], intro: [G.bttrOyster, G.nsBlueOyster, G.loupe] },
  { test: /lions-mane|hericium|coral-tooth/, mid: 'After the harvest', end: 'For your next find', items: [G.cosori5ss, G.hygrometer, B.audubon, G.knife], intro: [G.inbloomLions, G.lionsPlugs, G.loupe] },
  { test: /shiitake|lentinula/, mid: 'Other species for a log', end: 'After the harvest', items: [G.lionsPlugs, G.wineCap, G.cosori5ss, B.audubon], intro: [G.shiitakePlugs, G.logWax, G.loupe] },
  { test: /wine-cap/, mid: 'Grow it or go and find it', end: 'After the harvest', items: [G.shiitakePlugs, G.forageKit, G.cosori5ss, B.audubon], intro: [G.wineCap, G.loupe, G.knife] },
  { test: /morel|morchella|chanterelle|cantharellus|chicken-of-the-woods|hen-of-the-woods|season/, mid: 'For the basket', end: 'For keeping a good haul', items: [G.forageKit, G.loupe, G.cosori5ss, G.vacuumSealer, B.dk], intro: [G.knife, G.forageKit, G.cosori5ss] },
  { test: /polypore|conk|bracket|reishi|ganoderma|turkey-tail|trametes|chaga|inonotus|tree-fung/, mid: 'For telling shelf fungi apart', end: 'Read more about fungi', items: [B.audubon, B.dk, B.entangled, G.bttrOyster], intro: [G.knife, G.loupe, B.demystified] },
  { test: /parts-explained|parts-of|gills|spore|microscope/, mid: 'Practice on a real find', end: 'For your next walk', items: [B.dk, G.forageKit, B.entangled, B.demystified, G.microscope] },
  { test: /book|field-guide/, mid: 'To use with the book', end: 'More for the walk', items: [G.loupe, G.forageKit, G.knife, G.headlamp] },
]

const GENERAL: Topic = {
  test: /./,
  mid: 'For the next walk',
  end: 'For keeping and learning',
  items: [G.forageKit, B.dk, G.loupe, G.cosori5ss, B.dying, G.bttrOyster],
}

const POISON = TOPICS.find((t) => t.test.test('poison')) as Topic

/** A safety page with no topic of its own gets references, never foraging gear. */
const topicFor = (slug: string, context = '') => TOPICS.find((t) => t.test.test(slug)) || (context === 'safety' ? POISON : GENERAL)

/** Gear pictures fill the square. Book covers are shown whole. */
const GEAR_PICTURES = new Set<Product>([...Object.values(G), HOUSE_HYGROMETER, GROW_CANNER])

const key = (p: Product) => p.dp || p.search || p.title

/** Products that lead the page's own list, best match first. */
function candidates(slug: string, context: string): Product[] {
  const topic = topicFor(slug, context)
  const books = REGION_BOOKS[context] || []
  if (!books.length) return topic.strict ? topic.items : [...topic.items, ...GENERAL.items]
  // A state page leads with the book for that state, next to the topic's own first item.
  const [first, ...rest] = topic.items
  return [books[0], first, ...rest, books[1], ...(topic.strict ? [] : GENERAL.items)]
}

/** Intro grid products for slugs where the general three are off topic. */
export function introItems(slug: string): Product[] | undefined {
  return topicFor(slug).intro
}

/** The two products for one place. `html` is the page so far: anything it already links is skipped. */
export function slotProducts(place: SlotPlace, slug: string, context = '', html = ''): Product[] {
  if (place === 'high' && /parts-explained/.test(slug)) return [G.loupe, B.audubon]
  const seen = new Set<string>()
  const list = candidates(slug, context).filter((p) => {
    const k = key(p)
    if (seen.has(k) || (p.dp && html.includes(`/dp/${p.dp}`)) || (p.search && html.includes(`k=${encodeURIComponent(p.search)}&`))) return false
    seen.add(k)
    return true
  })
  // With no page HTML to look at, the end card simply takes the next two.
  return place === 'end' && !html ? list.slice(2, 4) : list.slice(0, 2)
}

/** Two product tiles. Spans only: the ad splitter cuts article HTML at every closing p tag. */
export function slotCardHtml(place: SlotPlace, slug: string, context = '', html = ''): string {
  const s = slug.replace(/^\//, '').toLowerCase()
  const items = slotProducts(place, s, context, html)
  if (!items.length) return ''
  const topic = topicFor(s, context)
  const sub = `${place}-${s}`.replace(/[^a-z0-9-]/g, '').slice(0, 40)
  const tiles = items
    .map(
      (p) =>
        `<a class="mi-slot-card" href="${amazonUrl(p, sub)}" target="_blank" rel="sponsored nofollow noopener"><span class="mi-slot-img${GEAR_PICTURES.has(p) ? ' mi-slot-gear' : ''}"><img src="${p.image || ''}" alt="" width="104" height="104" loading="lazy"></span><span class="mi-slot-text"><strong class="mi-slot-name">${esc(p.title)}</strong><span class="mi-slot-by">${esc(p.by)}</span><span class="mi-slot-note">${esc(p.note)}</span></span><span class="mi-slot-btn">See on Amazon</span></a>`,
    )
    .join('')
  const heading = place === 'high' ? 'See these parts up close' : place === 'mid' ? topic.mid : topic.end
  return `<aside class="mi-slot" data-place="${place}"><span class="mi-slot-title">${esc(heading)}</span><span class="mi-slot-row">${tiles}</span><span class="mi-slot-foot">As an Amazon Associate, we earn from qualifying purchases. Gear pictures show the product type.</span></aside>`
}
