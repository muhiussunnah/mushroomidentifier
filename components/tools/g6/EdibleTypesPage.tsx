import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import EdibleFinder, { type Card } from '@/components/tools/g6/EdibleFinder'
import { EDIBLE, busy, monthsText, MON, type Edible } from '@/components/tools/g6/edible'
import { SRC } from '@/components/tools/g6/swaps'
import { usd } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { rangeOf, priceData } from '@/lib/mushroom-prices'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import season from '@/lib/data/g6-edible-season.json'

const CHECKED = '2027-01-01'
const S = season.species as unknown as Record<string, { id: number; m: number[] }>
const months = (e: Edible) => (e.inat && S[e.inat] ? busy(S[e.inat].m) : [])
const total = (e: Edible) => (e.inat && S[e.inat] ? S[e.inat].m.reduce((a, b) => a + b, 0) : 0)
const peak = (e: Edible) => { const m = S[e.inat as string].m; return MON[m.indexOf(Math.max(...m))] }
const price = (e: Edible) => { const r = e.price ? rangeOf(e.price, 'fresh') : null; return r ? `${usd(r.mid)} a pound` : '' }
const CMS = new Set(['/mushroom-calories', '/portobello-mushroom-nutrition-facts', '/oyster-mushroom-identification-guide', '/how-to-grow-king-oyster-mushrooms', '/how-to-grow-enoki-mushrooms', '/hen-of-the-woods-mushroom', '/hericium-erinaceus-lions-mane-mushroom', '/wood-ear-mushroom', '/jelly-fungus', '/morchella-esculenta', '/cantharellus-cibarius', '/black-trumpet-mushroom', '/hedgehog-mushroom', '/boletus-edulis', '/laetiporus-sulphureus', '/honey-mushroom-identification-guide', '/blewit-mushroom', '/inky-cap-mushroom', '/pheasant-back-mushroom', '/puffball-mushroom', '/agaricus-campestris', '/truffle-price'])
const href = (p?: string) => (p && (CMS.has(p) || liveToolTitle(p)) ? p : '')
const wild = EDIBLE.filter((e) => e.from !== 'farmed'), farmed = EDIBLE.filter((e) => e.from === 'farmed'), both = EDIBLE.filter((e) => e.from === 'both')
const records = wild.reduce((a, e) => a + total(e), 0)
const DESC = `Compare ${EDIBLE.length} edible mushrooms by taste, use, season and price: ${EDIBLE.length - wild.length + both.length} sold from farms, ${wild.length} found wild. Seasons from ${records.toLocaleString('en-US')} US records.`
const faq: Faq[] = [
  { q: 'What are the most common edible mushrooms?', a: 'White button, cremini and portobello. All three are the same species, Agaricus bisporus. Shiitake, oyster, enoki, king oyster, beech and maitake are the next ones you will see in US stores.' },
  { q: 'Which edible mushrooms taste the best?', a: "That depends on the dish. America's Test Kitchen describes morels as rich and nutty, chanterelles as nutty and almost fruity, and king oyster as very savory. White button and enoki are the mildest." },
  { q: 'Which mushrooms can you eat raw?', a: 'White, cremini and portobello are the ones commonly served raw. Morels, honey mushrooms and all other wild kinds should be cooked. FDA tells people who are pregnant, 65 or older, or have a weak immune system not to eat raw enoki.' },
  { q: 'What is the easiest wild mushroom to recognize?', a: 'No wild mushroom is foolproof. The Missouri Department of Conservation says to be absolutely sure of the identification, to cook every wild mushroom, and to try only a small amount the first time.' },
  { q: 'Which edible mushrooms look like poisonous ones?', a: "Meadow mushrooms and young puffballs can be confused with the deadly destroying angel, honey mushrooms with deadly galerina, chanterelles with the jack-o'-lantern, and morels with false morels." },
  { q: 'What is the most expensive edible mushroom?', a: `Truffles. Oregon truffles listed at ${price(EDIBLE.find((e) => e.k === 'truffle') as Edible)} in our price check, and European white truffles run into the thousands. Among ordinary mushrooms, fresh morels were highest at ${price(EDIBLE.find((e) => e.k === 'morel') as Edible)}.` },
]
export const edibleTypesMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function EdibleTypesPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Edible Mushroom Types', faq, dataset: { name: 'Edible mushrooms by flavor, use, season and price', description: DESC, variables: ['Flavor', 'Texture', 'Farmed or wild', 'Months with most US records', 'Price per pound'], keywords: ['types of edible mushrooms', 'edible mushrooms list', 'edible wild mushrooms'], creditTo: 'https://www.inaturalist.org/' } })
  const cards: Card[] = EDIBLE.map((e) => ({ k: e.k, name: e.name, latin: e.latin, from: e.from, taste: e.taste, flavor: e.flavor, texture: e.texture, use: e.use, months: months(e), season: monthsText(months(e)), price: price(e) ? `About ${price(e)} fresh` : '', href: href(e.page), look: e.look ?? '', by: e.by.l, u: e.by.u }))
  const Name = ({ e }: { e: Edible }) => (href(e.page) ? <A href={e.page as string}>{e.name}</A> : <>{e.name}</>)
  return (
    <ToolShell slug={slug} h1={title} crumb="Edible Mushroom Types" badges={['Finder', `${EDIBLE.length} mushrooms`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>The main edible mushrooms in US stores are white button, cremini, portobello, shiitake, oyster, king oyster, enoki, beech and maitake.</B> Foragers add morels, chanterelles, porcini, chicken of the woods and many more. This page compares {EDIBLE.length} of them: {farmed.length} only farmed, {wild.length - both.length} only gathered wild, and {both.length} that are both.</P>
      <Takeaways>
        <li><B>Mildest:</B> white button and enoki.</li>
        <li><B>Most like meat:</B> portobello, king oyster and chicken of the woods.</li>
        <li><B>Like seafood:</B> lion&apos;s mane, coral tooth and lobster mushroom.</li>
        <li><B>For dessert:</B> candy cap, which smells of maple syrup when dried.</li>
        <li><B>Wild ones:</B> never eat one that an expert has not confirmed.</li>
      </Takeaways>
      <Section><H2 id="finder">Which Edible Mushroom Fits Your Dish?</H2><EdibleFinder cards={cards} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="store">Edible Mushrooms You Can Buy All Year</H2>
        <P><B>These are farmed, so season does not matter.</B> Three of them, white, cremini and portobello, are one species at different ages and colors.</P>
        <Table head={['Mushroom', 'Flavor', 'Texture', 'Middle price, fresh', 'Described by']}>{[...farmed, ...both].map((e) => (<Row key={e.k}><td className={td} style={strong}><Name e={e} /></td><td className={td} style={{ minWidth: 150 }}>{e.flavor}</td><td className={td}>{e.texture}</td><td className={td}>{price(e) || 'not in our list'}</td><td className={td}><A href={e.by.u}>{e.by.l}</A></td></Row>))}</Table>
        <P>Prices are the middle listing from online sellers, checked {longDate(priceData.checked)}. See <To slug="/mushroom-price-per-pound">mushroom price per pound</To> for every listing.</P>
      </Section>
      <Section>
        <H2 id="wild">Edible Wild Mushrooms in the US: Season and Look-Alikes</H2>
        <P><B>Read the last column first: every wild mushroom here has a look-alike or a catch.</B> The month column counts {records.toLocaleString('en-US')} confirmed US sightings on iNaturalist. It shows the busiest months across the whole country, so your state may run earlier or later.</P>
        <Table head={['Mushroom', 'Flavor', 'Busiest months', 'Peak', 'Watch out for']}>{wild.map((e) => (<Row key={e.k}><td className={td} style={{ ...strong, minWidth: 130 }}><Name e={e} /><span className="block text-xs italic font-normal" style={{ color: 'var(--text-muted)' }}>{e.latin}</span></td><td className={td} style={{ minWidth: 130 }}>{e.flavor}</td><td className={td} style={{ minWidth: 120 }}>{e.inat ? monthsText(months(e)) || 'spread over the year' : 'not counted'}</td><td className={td}>{e.inat ? peak(e) : 'not counted'}</td><td className={td} style={{ minWidth: 220 }}>{e.look}</td></Row>))}</Table>
        <P>For the full list of pairs, counted and ranked, see our <To slug="/mushroom-look-alikes">mushroom look-alikes index</To>.</P>
        <P>Left out on purpose: wild velvet foot, the wild relative of enoki. Missouri&apos;s conservation department does not recommend eating it, because it is easily confused with the <A href="/galerina-marginata">deadly galerina</A>.</P>
      </Section>
      <Section>
        <H2 id="rules">How Do You Know a Wild Mushroom Is Edible?</H2>
        <P><B>You need a full identification by someone who knows the species. There is no test at home.</B> Color, smell, peeling caps and animals eating it prove nothing.</P>
        <Bullets>
          <li>Check gills or pores, stem base, spore color, and what it grows on. Our <A href="/edible-mushroom-identification">identification guide</A> walks through each part.</li>
          <li>Compare it with the <A href="/poisonous-vs-edible-mushrooms">poisonous look-alikes</A> before anything else.</li>
          <li>Cook it. FDA says that for morels even cooking is no guarantee.</li>
          <li>Eat a small amount the first time, and keep one raw mushroom in the fridge in case someone falls ill.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Flavor and texture:</B> <A href={SRC.ATK.u}>America&apos;s Test Kitchen</A>, <A href={SRC.MC.u}>Mushroom Council</A>, Oregon Mushrooms product pages and the <A href="https://mdc.mo.gov/discover-nature/field-guide">Missouri Department of Conservation field guide</A>. Seller descriptions are meant to sell. &quot;Not described&quot; means our source gives no flavor.</li>
          <li><B>Look-alikes:</B> Missouri Department of Conservation species pages, and our own guides.</li>
          <li><B>Season:</B> <A href="https://www.inaturalist.org/">iNaturalist</A> research-grade records in the United States, all years, read on {longDate(CHECKED)}. We list months with at least half the records of the best month. The counts show when people upload photos, which is not quite the same as when mushrooms grow.</li>
          <li><B>Prices:</B> our own check of online sellers on {longDate(priceData.checked)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>If anyone feels ill after eating a wild mushroom,</B> call Poison Control at <A href="tel:18002221222">1-800-222-1222</A> right away, even if hours have passed.</P>
    </ToolShell>
  )
}
