import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MfPorciniCalc, { type PorciniRange } from '@/components/tools/g7/MfPorciniCalc'
import To from '@/components/tools/g5/To'
import { Section, H2, H3, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { usd } from '@/lib/money'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-porcini-prices.json'

/* Built by tools/gems7_mf_porcini.py in the content workspace. The research file (data/gems7/mf/porcini-prices-<date>.json) keeps the exact text each price was read from. */
type Form = 'fresh' | 'frozen' | 'dried'
type Listing = { seller: string; url: string; product: string; line: string; form: Form; pack: string; oz: number; price: number; perLb: number; inStock: boolean; origin: string | null; note: string | null }
type Unread = { seller: string; url: string; product: string; form: Form; low: number; high: number; inStock: boolean; origin: string | null }
type Counts = { months: number[]; total: number }
type Data = {
  checked: string
  rows: Listing[]
  unread: Unread[]
  water: { fresh: { water: number; sd: number; n: number; url: string }; driedMax: { pct: number; url: string }; usda: { words: string[]; hits: number; driedShiitake: { fdcId: number; water: number; url: string } } }
  sellerRatios: { seller: string; statement: string; low: number; high: number; url: string }[]
  seasonNotes: { seller: string; statement: string; about: string; url: string }[]
  inat: { fetched: string; species: ({ id: number; name: string; common: string } & Counts)[]; regions: ({ label: string; states: string[] } & Counts)[] }
}
const d = raw as unknown as Data

/* ── Numbers every sentence on this page is built from ── */
const CHECKED = d.checked
const checked = longDate(CHECKED)
const num = (n: number) => n.toLocaleString('en-US')
const pct = (n: number) => `${Math.round(n * 100)}%`
const money = (n: number) => usd(Math.round(n * 100) / 100)
const median = (v: number[]) => { const a = [...v].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 }
const rowsOf = (f: Form) => d.rows.filter((r) => r.form === f).sort((a, b) => a.perLb - b.perLb)
const FORMS: { form: Form; label: string }[] = [{ form: 'fresh', label: 'Fresh porcini' }, { form: 'frozen', label: 'Frozen porcini' }, { form: 'dried', label: 'Dried porcini' }]
const ranges: PorciniRange[] = FORMS.map(({ form, label }) => {
  const rows = rowsOf(form); const v = rows.map((r) => r.perLb)
  return { form, label, n: v.length, sellers: new Set(rows.map((r) => r.seller)).size, low: Math.min(...v), mid: median(v), high: Math.max(...v), inStock: rows.filter((r) => r.inStock).length }
})
const R = Object.fromEntries(ranges.map((r) => [r.form, r])) as Record<Form, PorciniRange>
const sellers = new Set(d.rows.map((r) => r.seller)).size

/* Fresh weight behind dried weight: the solids stay, the water goes. */
const solids = 100 - d.water.fresh.water
const ratio = { low: (100 - d.water.driedMax.pct) / solids, high: (100 - d.water.usda.driedShiitake.water) / solids }
const ratioMid = (ratio.low + ratio.high) / 2
const perFresh = (r: Listing) => r.perLb / ratioMid
const driedOzPerFreshLb = 16 / ratioMid

/* Same dried product from the same seller: smallest pack against the largest. */
const lines = Array.from(new Set(rowsOf('dried').map((r) => r.line)))
const pairs = lines
  .map((line) => { const rows = rowsOf('dried').filter((r) => r.line === line).sort((a, b) => a.oz - b.oz); return { line, n: rows.length, small: rows[0], big: rows[rows.length - 1], saving: 1 - rows[rows.length - 1].perLb / rows[0].perLb } })
  .filter((p) => p.n > 1)
  .sort((a, b) => b.saving - a.saving)
const cheaper = pairs.filter((p) => p.saving > 0.005)
const saveLow = Math.min(...pairs.map((p) => p.saving))
const saveHigh = Math.max(...pairs.map((p) => p.saving))

/* Dried against frozen, per pound of fresh mushroom. A frozen pound is counted as a fresh pound (assumption, stated on the page). */
const poundBags = rowsOf('dried').filter((r) => r.oz === 16)
const bagsBelowFrozen = poundBags.filter((r) => perFresh(r) < R.frozen.low).length
const smallPacks = rowsOf('dried').filter((r) => r.oz <= 2)
const smallAboveFrozen = smallPacks.filter((r) => perFresh(r) > R.frozen.low).length

/* Where the dried products say they come from. */
const regionOf = (o: string | null) => (!o ? 'no origin stated' : /Oregon|California|USA|Pacific Northwest|Cascade/.test(o) ? 'the United States' : /Italy|Europe|Serbia|France/.test(o) ? 'Europe' : o)
const origins = lines.map((line) => regionOf(rowsOf('dried').filter((r) => r.line === line).find((r) => r.origin)?.origin ?? null))
const originCount = (name: string) => origins.filter((o) => o === name).length

/* Season, from iNaturalist month counts. */
const peak = (m: number[]) => MONTHS[m.indexOf(Math.max(...m))]
const king = d.inat.species[0]
const spring = d.inat.species.find((s) => s.name === 'Boletus rex-veris') as Data['inat']['species'][number]
const region = (label: string) => d.inat.regions.find((r) => r.label === label) as Data['inat']['regions'][number]
const inatRead = longDate(d.inat.fetched)
const INAT_MONTHS = `https://api.inaturalist.org/v1/observations/histogram?taxon_id=${king.id}&place_id=1&quality_grade=research&date_field=observed&interval=month_of_year`
const INAT_DOCS = 'https://api.inaturalist.org/v1/docs/'
const FDC = 'https://fdc.nal.usda.gov/'

const DESC = `Porcini mushroom price per pound from ${d.rows.length} listings at ${sellers} US sellers, checked ${shortDate(CHECKED)}: fresh, frozen and dried, a fresh-equivalent calculator and the season.`

const faq: Faq[] = [
  { q: 'How much do porcini mushrooms cost per pound?', a: `It depends on the form. In our check of ${checked}, the middle dried listing cost about ${(R.dried.mid / R.frozen.mid).toFixed(1)} times as much per pound as the middle frozen listing${R.fresh.mid > R.frozen.mid && R.fresh.mid < R.dried.mid ? ', and fresh sat between the two' : ''}. The table on this page gives the lowest, middle and highest price per pound for all three forms, with the date they were read.` },
  { q: 'Why do dried porcini cost so much more per pound than fresh?', a: `Because the water is gone. A 2015 lab study measured ${d.water.fresh.water} g of water in 100 g of fresh king bolete. Dried mushrooms may hold at most ${d.water.driedMax.pct}% water under the Codex standard. One pound dried therefore holds the solids of about ${ratio.low.toFixed(1)} to ${ratio.high.toFixed(1)} pounds of fresh porcini.` },
  { q: 'How much dried porcini equals one pound of fresh?', a: `About ${driedOzPerFreshLb.toFixed(0)} ounces. That is one pound divided by the fresh to dried ratio of about ${ratioMid.toFixed(0)} to 1. The figure compares mushroom solids. It does not compare flavor. Far West Fungi notes on its listing that recipes typically need a smaller amount of dried porcini because the flavor is intense.` },
  { q: 'When are fresh porcini in season in the United States?', a: `King bolete records on iNaturalist are highest in ${peak(king.months)}, and the main months are ${monthSpan(king.months)}. Oregon and Washington are busiest in ${monthSpan(region('Oregon and Washington').months)}, California in ${monthSpan(region('California').months)}, and the Rocky Mountain states in ${monthSpan(region('Rocky Mountain states').months)}. The spring king bolete is recorded mostly in ${monthSpan(spring.months)}.` },
  { q: 'Can you buy fresh porcini in winter?', a: `Rarely. On ${checked}, ${R.fresh.inStock === 0 ? `all ${R.fresh.n} fresh listings at ${R.fresh.sellers} sellers were sold out` : `${R.fresh.inStock} of ${R.fresh.n} fresh listings were in stock`}, while ${R.frozen.inStock} of ${R.frozen.n} frozen and ${R.dried.inStock} of ${R.dried.n} dried listings were in stock. Frozen and dried porcini are the year-round forms.` },
  { q: 'Where do dried porcini sold in the US come from?', a: `Mostly Europe in our check. Of the ${lines.length} dried products we priced, ${originCount('Europe')} name Italy, Serbia, France or Europe as the origin, ${originCount('China')} names China, ${originCount('Canada')} names Canada and ${originCount('the United States')} names Oregon and California.` },
  { q: 'How current are these porcini prices?', a: `Every price was read from the seller's own shop data on ${checked}. Prices for wild mushrooms move with each harvest, so treat the ranges as a guide and not as a quote. Each row links to the seller's page.` },
]

export const porciniPriceMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

const detail = (r: { origin: string | null; note?: string | null }) => [r.origin, r.note].filter(Boolean).join(', ')
const stock = (on: boolean) => (on ? 'Yes' : 'Sold out')

const Listings = ({ rows, eq }: { rows: Listing[]; eq?: boolean }) => (
  <Table head={eq ? ['Seller', 'Product', 'Pack', 'Listed price', 'Per pound', 'Per pound of fresh it replaces', 'In stock'] : ['Seller', 'Product', 'Pack', 'Listed price', 'Per pound', 'In stock']}>
    {rows.map((r, i) => (
      <Row key={`${r.line}-${r.oz}-${i}`}>
        <td className={td} style={{ minWidth: 130 }}><A href={r.url}>{r.seller}</A></td>
        <td className={td} style={{ minWidth: 200 }}>{r.product}{detail(r) ? ` (${detail(r)})` : ''}</td>
        <td className={`${td} whitespace-nowrap`}>{r.pack}</td>
        <td className={`${td} whitespace-nowrap`}>{usd(r.price)}</td>
        <td className={`${td} whitespace-nowrap`} style={strong}>{usd(r.perLb)}</td>
        {eq && <td className={`${td} whitespace-nowrap`}>{money(perFresh(r))}</td>}
        <td className={`${td} whitespace-nowrap`}>{stock(r.inStock)}</td>
      </Row>
    ))}
  </Table>
)

export default function PorciniPricePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({
    slug, title, description: DESC, modified: CHECKED, crumb: 'Porcini Mushroom Price', faq,
    dataset: { name: 'Porcini mushroom prices in the United States', description: `${d.rows.length} listed prices for fresh, frozen and dried porcini at ${sellers} US sellers, read on ${checked}, with the fresh weight behind each dried pack and monthly king bolete records.`, variables: ['Listed price in US dollars', 'Pack size', 'Price per pound', 'Price per pound of fresh mushroom replaced', 'In stock on the check date', 'Records per month'], keywords: ['porcini mushroom price', 'fresh porcini mushroom', 'dried porcini price per pound', 'frozen porcini'] },
  })
  const app = { '@type': 'WebApplication', name: 'Porcini price and fresh-equivalent calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } }
  ;(schema['@graph'] as object[]).push(app)
  return (
    <ToolShell slug={slug} h1={title} crumb="Porcini Mushroom Price" badges={['Price Check', `Checked ${shortDate(CHECKED)}`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Porcini are sold fresh, frozen and dried, and on {checked} the middle dried listing cost about {(R.dried.mid / R.frozen.mid).toFixed(1)} times as much per pound as the middle frozen listing at US sellers.</B> We read {d.rows.length} listings at {sellers} sellers and worked each one out per pound. {R.fresh.inStock === 0 ? `All ${R.fresh.n} fresh listings were sold out that day` : `${R.fresh.inStock} of ${R.fresh.n} fresh listings were in stock that day`}, so frozen and dried were the forms a buyer could order. The calculator turns any weight into a price range and shows how much fresh mushroom a dried pack replaces.</P>

      <Section>
        <H2 id="calculator">Porcini Price Calculator</H2>
        <MfPorciniCalc ranges={ranges} ratio={ratio} checked={checked} />
      </Section>

      <Takeaways>
        <li><B>The check:</B> {d.rows.length} listings at {sellers} US sellers on {checked}: {R.fresh.n} fresh, {R.frozen.n} frozen and {R.dried.n} dried.</li>
        <li><B>Fresh:</B> {R.fresh.inStock === 0 ? `sold out at all ${R.fresh.sellers} sellers that list it` : `${R.fresh.inStock} of ${R.fresh.n} listings in stock`}. {R.frozen.inStock} of {R.frozen.n} frozen and {R.dried.inStock} of {R.dried.n} dried listings were in stock.</li>
        <li><B>Dried to fresh:</B> one pound of dried porcini holds the solids of about {ratio.low.toFixed(1)} to {ratio.high.toFixed(1)} pounds of fresh, because fresh king boletes are {d.water.fresh.water}% water.</li>
        <li><B>Pack size:</B> the largest pack cost {pct(saveLow)} to {pct(saveHigh)} less per pound than the smallest in {cheaper.length} of {pairs.length} dried product lines.</li>
        <li><B>Season:</B> king bolete records in the United States are highest in {peak(king.months)} ({num(Math.max(...king.months))} of {num(king.total)} records).</li>
      </Takeaways>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="per-pound">How Much Do Porcini Mushrooms Cost per Pound?</H2>
        <P><B>The table sums up every listing by form, as read on {checked}.</B> Price per pound is the listed price divided by the pack weight. Shipping is not included.</P>
        <Table head={['Form', 'Listings', 'Sellers', 'Lowest per pound', 'Middle', 'Highest per pound', 'In stock']}>
          {ranges.map((r) => (
            <Row key={r.form}>
              <td className={td} style={strong}>{r.label}</td>
              <td className={td}>{r.n}</td>
              <td className={td}>{r.sellers}</td>
              <td className={td}>{usd(r.low)}</td>
              <td className={td}>{money(r.mid)}</td>
              <td className={td}>{usd(r.high)}</td>
              <td className={`${td} whitespace-nowrap`}>{r.inStock} of {r.n}</td>
            </Row>
          ))}
        </Table>
        <P>Dried porcini look the most expensive, but a dried pound is about {ratioMid.toFixed(0)} fresh pounds with the water removed. Compare a dried pack by the fresh weight it replaces. The sections below give every listing.</P>
      </Section>

      <Section>
        <H2 id="fresh-frozen">What Do Fresh and Frozen Porcini Cost?</H2>
        <P><B>{R.fresh.sellers} sellers list fresh porcini and {R.frozen.sellers} list frozen.</B> The sellers describe fresh porcini as wild mushrooms picked in a short season, which is why a fresh listing can be sold out for months. We count a frozen pound as a fresh pound. That is an assumption: freezing removes no water, but no seller states how much ice a pack holds. Prices read on {checked}.</P>
        <H3>Fresh porcini</H3>
        <Listings rows={rowsOf('fresh')} />
        <H3>Frozen porcini</H3>
        <Listings rows={rowsOf('frozen')} />
      </Section>

      <Section>
        <H2 id="dried">What Do Dried Porcini Cost?</H2>
        <P><B>Dried porcini came from {R.dried.sellers} sellers in packs from under 1 ounce to 1 pound.</B> The last price column divides the price per pound by {ratioMid.toFixed(1)}, the fresh pounds behind one dried pound, so you can compare a dried pack with fresh or frozen. Prices read on {checked}.</P>
        <Listings rows={rowsOf('dried')} eq />
        <H3>Does a bigger pack cost less per pound?</H3>
        <P><B>Yes, in {cheaper.length} of {pairs.length} product lines, by {pct(saveLow)} to {pct(saveHigh)}.</B> The table compares the smallest and the largest pack of the same product from the same seller.</P>
        <Table head={['Product line', 'Smallest pack', 'Per pound', 'Largest pack', 'Per pound in that pack', 'Saving per pound']}>
          {pairs.map((p) => (
            <Row key={p.line}>
              <td className={td} style={{ ...strong, minWidth: 150 }}>{p.line}</td>
              <td className={`${td} whitespace-nowrap`}>{p.small.pack} at {usd(p.small.price)}</td>
              <td className={td}>{usd(p.small.perLb)}</td>
              <td className={`${td} whitespace-nowrap`}>{p.big.pack} at {usd(p.big.price)}</td>
              <td className={td}>{usd(p.big.perLb)}</td>
              <td className={td} style={strong}>{p.saving > 0.005 ? pct(p.saving) : 'None'}</td>
            </Row>
          ))}
        </Table>
        {d.unread.length > 0 && (
          <>
            <H3>More sellers, price range only</H3>
            <P>These {d.unread.length} products come in several pack sizes. On {checked} we could read only the lowest and highest pack price, not the size behind each, so they have no price per pound and are not in the figures above.</P>
            <Table head={['Seller', 'Product', 'Form', 'Lowest pack price', 'Highest pack price', 'In stock']}>
              {d.unread.map((u) => (
                <Row key={u.url}>
                  <td className={td} style={{ minWidth: 130 }}><A href={u.url}>{u.seller}</A></td>
                  <td className={td} style={{ minWidth: 180 }}>{u.product}{u.origin ? ` (${u.origin})` : ''}</td>
                  <td className={td}>{u.form}</td>
                  <td className={td}>{usd(u.low)}</td>
                  <td className={td}>{usd(u.high)}</td>
                  <td className={`${td} whitespace-nowrap`}>{stock(u.inStock)}</td>
                </Row>
              ))}
            </Table>
          </>
        )}
      </Section>

      <Section>
        <H2 id="fresh-equivalent">How Much Fresh Porcini Does a Pound of Dried Replace?</H2>
        <P><B>About {ratioMid.toFixed(0)} pounds: between {ratio.low.toFixed(1)} and {ratio.high.toFixed(1)}, depending on how dry the dried mushroom is.</B> Drying removes water and leaves the solids. So the fresh weight behind a dried weight is the share of solids in the dried mushroom divided by the share of solids in the fresh one.</P>
        <Table head={['Figure', 'Value', 'Source']}>
          <Row><td className={td} style={strong}>Water in fresh king bolete</td><td className={td}>{d.water.fresh.water} g per 100 g (plus or minus {d.water.fresh.sd}, {d.water.fresh.n} samples)</td><td className={td}><A href={d.water.fresh.url}>Jaworska and others, Journal of Food Science and Technology, 2015</A></td></Row>
          <Row><td className={td} style={strong}>Most water allowed in dried mushrooms</td><td className={td}>{d.water.driedMax.pct}%</td><td className={td}><A href={d.water.driedMax.url}>Codex Standard for Dried Edible Fungi</A>, section 3.2.2</td></Row>
          <Row><td className={td} style={strong}>Water in dried shiitake</td><td className={td}>{d.water.usda.driedShiitake.water} g per 100 g</td><td className={td}><A href={FDC}>USDA FoodData Central</A>, FDC ID {d.water.usda.driedShiitake.fdcId}</td></Row>
          <Row mark><td className={td} style={strong}>Fresh pounds behind 1 dried pound</td><td className={td} style={strong}>{ratio.low.toFixed(2)} to {ratio.high.toFixed(2)}</td><td className={td}>Our calculation: (100 minus water in dried) divided by (100 minus {d.water.fresh.water})</td></Row>
          <Row mark><td className={td} style={strong}>Dried ounces behind 1 fresh pound</td><td className={td} style={strong}>{(16 / ratio.high).toFixed(2)} to {(16 / ratio.low).toFixed(2)}</td><td className={td}>Our calculation: 16 divided by the ratio</td></Row>
        </Table>
        <P>USDA has no lab record for porcini. Searches for {d.water.usda.words.join(', ')} returned {d.water.usda.hits} foods in its lab-analyzed data on {checked}, so the fresh figure comes from the lab study and the dried shiitake record stands in for a well-dried mushroom.</P>
        <P>Soaking does not bring all of that weight back. {d.sellerRatios[0].seller} says on <A href={d.sellerRatios[0].url}>its dried porcini listing</A> that dried wild mushrooms yield about {d.sellerRatios[0].low} to {d.sellerRatios[0].high} times their dried weight once soaked. Our <To slug="/how-to-rehydrate-dried-mushrooms">rehydration tool</To> covers water and time, and our guide on <A href="/how-to-dry-mushrooms">how to dry mushrooms</A> covers the other direction.</P>
      </Section>

      <Section>
        <H2 id="better-buy">Is Dried or Frozen Porcini the Better Buy?</H2>
        <P><B>Per pound of mushroom, a one-pound bag of dried porcini was the cheaper buy: {bagsBelowFrozen} of the {poundBags.length} one-pound bags cost less per pound of fresh mushroom than the cheapest frozen listing.</B> Small packs turn that around. {smallAboveFrozen} of the {smallPacks.length} dried packs of 2 ounces or less cost more per pound of fresh mushroom than the cheapest frozen listing. Both results are from the prices of {checked}, before shipping.</P>
        <P>Price is one side only. The listings describe dried porcini as the strong-flavored form for soups, sauces and risotto, and frozen porcini as whole or cut mushrooms that go into the oven or pan still frozen. Pick the form by the dish, then use the tables to check the price.</P>
        <P>For other mushrooms see the <To slug="/morel-mushroom-price">morel price check</To>, the <To slug="/chanterelle-price">chanterelle price check</To>, <To slug="/truffle-price">truffle prices</To> and the <To slug="/mushroom-price-per-pound">price per pound of 8 types</To>.</P>
      </Section>

      <Section>
        <H2 id="season">When Is Fresh Porcini Season in the United States?</H2>
        <P><B>The main months for the king bolete are {monthSpan(king.months)}, with the most records in {peak(king.months)}.</B> That comes from {num(king.total)} confirmed photo records of <i>Boletus edulis</i> on iNaturalist, read on {inatRead}. Fresh porcini are sold when and where pickers find them, so the records show when to expect fresh listings.</P>
        <Table head={['Region (king bolete only)', 'Records', 'Busiest month', 'Main months']}>
          {d.inat.regions.map((r) => (
            <Row key={r.label}>
              <td className={td} style={{ ...strong, minWidth: 170 }}>{r.label}</td>
              <td className={td}>{num(r.total)}</td>
              <td className={td}>{peak(r.months)}</td>
              <td className={td}>{monthSpan(r.months)}</td>
            </Row>
          ))}
        </Table>
        <P>&quot;Main months&quot; hold at least half as many records as the busiest month. In January only California had records ({num(region('California').months[0])} of the {num(king.months[0])} in the country), which fits a sold-out fresh shelf on {checked}. The king bolete has close relatives in the same genus. The next table shows four of them under their iNaturalist names. The spring king bolete is recorded mostly in {monthSpan(spring.months)}, when the king bolete itself is scarce.</P>
        <Table head={['Species', 'Name on iNaturalist', 'Records', 'Busiest month', 'Main months']}>
          {d.inat.species.map((s) => (
            <Row key={s.id}>
              <td className={td} style={strong}><i>{s.name}</i></td>
              <td className={td}>{s.common}</td>
              <td className={td}>{num(s.total)}</td>
              <td className={td}>{peak(s.months)}</td>
              <td className={td}>{monthSpan(s.months)}</td>
            </Row>
          ))}
        </Table>
        <P>Sellers describe the same pattern on their listings:</P>
        <Bullets>
          {d.seasonNotes.map((n) => (<li key={n.seller}><B>{n.seller}</B> on {n.about}: &quot;{n.statement}&quot; (<A href={n.url}>listing</A>)</li>))}
        </Bullets>
      </Section>

      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Prices:</B> read from each seller&apos;s own shop data on {checked}. Every row links to the product page. They are listed prices on one day, without shipping, and not a quote.</li>
          <li><B>What we could not read:</B> {d.unread.length} products with several pack sizes gave only a price range, and shops that turned away automated reading were left out. The check covers {sellers} sellers, not the whole market.</li>
          <li><B>One matched pack:</B> the MycoLogical listing shows two sizes and two prices. We took the lower price as the 1 pound pack and the higher as the 2 pound pack.</li>
          <li><B>Water and ratio:</B> <A href={d.water.fresh.url}>Jaworska and others (2015)</A> for fresh king bolete, the <A href={d.water.driedMax.url}>Codex Standard for Dried Edible Fungi</A> for the water limit in dried mushrooms, and <A href={FDC}>USDA FoodData Central</A> for dried shiitake. The ratio compares solids. It does not measure flavor.</li>
          <li><B>Season:</B> research grade observations in the United States from the <A href={INAT_DOCS}>iNaturalist API</A>, all years, read on {inatRead} (<A href={INAT_MONTHS}>monthly counts for the king bolete</A>). Records follow where people take photos. They do not measure the harvest.</li>
        </Bullets>
      </Section>

      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>

      <P><B>Buying porcini is the simple way to get them. Picking your own needs a sure identification first.</B> Several boletes resemble the king bolete, so compare any find with our <A href="/boletus-edulis">king bolete guide</A> and the <To slug="/king-bolete-look-alikes">king bolete look-alikes</To>, run your photos through the <A href="/">free mushroom identifier</A>, and have a local expert confirm it in person. Two of the sellers above print the same advice on their listings: cook wild mushrooms before eating.</P>
    </ToolShell>
  )
}
