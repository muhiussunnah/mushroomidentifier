import ToolShell from '@/components/tools/ToolShell'
import PriceCalc from '@/components/tools/PriceCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, H3, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { KIND, priceData, rowsOf, rangeOf, packGaps, type Form, type Range } from '@/lib/mushroom-prices'
import { usd, usdShort, spanShort } from '@/lib/money'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Topic = 'truffle' | 'chanterelle' | 'shiitake' | 'oyster' | 'lions-mane' | 'all'
const FORMS: Form[] = ['fresh', 'dried', 'frozen']
const TOPICS: Record<Topic, { kinds: string[]; subject: string; crumb: string; unit: string; page?: string }> = {
  truffle: { kinds: ['white-truffle', 'black-winter-truffle', 'burgundy-truffle', 'black-summer-truffle', 'oregon-truffle'], subject: 'truffles', crumb: 'Truffle Price', unit: 'oz' },
  chanterelle: { kinds: ['chanterelle'], subject: 'chanterelles', crumb: 'Chanterelle Price', unit: 'lb' },
  shiitake: { kinds: ['shiitake'], subject: 'shiitake mushrooms', crumb: 'Shiitake Price', unit: 'lb' },
  oyster: { kinds: ['oyster', 'king-oyster'], subject: 'oyster mushrooms', crumb: 'Oyster Mushroom Price', unit: 'lb' },
  'lions-mane': { kinds: ['lions-mane'], subject: "lion's mane mushrooms", crumb: "Lion's Mane Price", unit: 'lb' },
  all: { kinds: ['shiitake', 'oyster', 'king-oyster', 'lions-mane', 'maitake', 'chanterelle', 'matsutake', 'morel'], subject: 'specialty mushrooms', crumb: 'Mushroom Price per Pound', unit: 'lb' },
}
/** Which of our price pages covers a kind. */
const PAGE_OF: Record<string, string> = { chanterelle: '/chanterelle-price', shiitake: '/shiitake-mushroom-price', oyster: '/oyster-mushroom-price', 'king-oyster': '/oyster-mushroom-price', 'lions-mane': '/lions-mane-price', morel: '/morel-mushroom-price' }
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const pct = (n: number) => `${Math.round(n * 100)}%`
const titleCase = (s: string) => s.replace(/(^|[\s(])([a-z])/g, (m, a: string, b: string) => (m.trim() === 'a' ? m : a + b.toUpperCase())).replace(/ And /g, ' and ').replace(/ Of The /g, ' of the ')
const low = (s: string) => (/^(Oregon|Lion)/.test(s) ? s.replace(/^Lion/, 'lion') : s.charAt(0).toLowerCase() + s.slice(1))

function build(topic: Topic, slug: string) {
  const t = TOPICS[topic]
  const sum = t.kinds.flatMap((k) => FORMS.map((f) => ({ k, f, r: rangeOf(k, f) }))).filter((x): x is { k: string; f: Form; r: Range } => x.r !== null)
  const rows = priceData.rows.filter((r) => t.kinds.includes(r.kind))
  const sellers = new Set(rows.map((r) => r.seller)).size
  const checked = longDate(priceData.checked)
  const title = TOOL_TITLES[slug]
  const main = t.kinds[0]
  const fresh = rangeOf(main, 'fresh')
  const dried = rangeOf(main, 'dried')
  const gaps = packGaps(t.kinds).filter((g) => g.small.inStock !== null)
  const saves = gaps.filter((g) => g.saving > 0.005)
  const freshSorted = sum.filter((x) => x.f === 'fresh').sort((a, b) => b.r.mid - a.r.mid)
  const perOz = (n: number) => usd(Math.round((n / 16) * 100) / 100)
  const perG = (n: number) => usd(Math.round((n / 453.592) * 100) / 100)
  const few = (r: Range) => (r.sellers === 1 ? ' (one seller)' : '')

  let lead = ''
  let description = ''
  const faq: Faq[] = []
  if (topic === 'truffle') {
    const w = rangeOf('white-truffle', 'fresh') as Range
    const b = rangeOf('black-winter-truffle', 'fresh') as Range
    const s = rangeOf('black-summer-truffle', 'fresh') as Range
    lead = `On ${checked}, fresh white truffles were listed at ${perOz(w.low)} to ${perOz(w.high)} an ounce and fresh black winter truffles at ${perOz(b.low)} to ${perOz(b.high)} an ounce at US truffle sellers.`
    description = `Truffle price per ounce, gram and pound from ${rows.length} listings at ${sellers} US sellers, checked ${shortDate(priceData.checked)}. White, black winter, burgundy, summer and Oregon truffles.`
    faq.push(
      { q: 'How much does a truffle cost?', a: `It depends on the species. In our check of ${checked}, fresh white truffles were ${perOz(w.low)} to ${perOz(w.high)} an ounce, black winter truffles ${perOz(b.low)} to ${perOz(b.high)}, and black summer truffles ${perOz(s.low)} to ${perOz(s.high)}.` },
      { q: 'How much is a pound of truffles?', a: `Fresh white truffles worked out to ${spanShort(w)} a pound and black winter truffles to ${spanShort(b)} a pound. Most buyers buy by the ounce or half ounce.` },
      { q: 'How much are truffles per gram?', a: `White truffles were ${perG(w.low)} to ${perG(w.high)} a gram and black winter truffles ${perG(b.low)} to ${perG(b.high)} a gram.` },
      { q: 'Why are white truffles more expensive than black?', a: `In this check the middle price of white truffles was ${(w.mid / b.mid).toFixed(1)} times that of black winter truffles. Black winter truffles are grown in planted orchards in several countries, while white truffles are still mostly gathered wild in a short fall and early winter season.` },
      { q: 'What is the cheapest real truffle?', a: `Oregon truffles had the lowest fresh prices in the check, ${perOz((rangeOf('oregon-truffle', 'fresh') as Range).low)} to ${perOz((rangeOf('oregon-truffle', 'fresh') as Range).high)} an ounce at one seller. Among European types, black summer truffles were lowest.` },
    )
  } else if (topic === 'all') {
    const top = freshSorted[0]; const bottom = freshSorted[freshSorted.length - 1]
    lead = `On ${checked}, fresh specialty mushrooms were listed from ${usd(Math.min(...freshSorted.map((x) => x.r.low)))} to ${usd(Math.max(...freshSorted.map((x) => x.r.high)))} a pound at US sellers. ${KIND[bottom.k].name} had the lowest middle price at ${usd(bottom.r.mid)}, and ${low(KIND[top.k].name)} the highest at ${usd(top.r.mid)}.`
    description = `Mushroom price per pound for ${t.kinds.length} kinds, fresh and dried, from ${rows.length} listings at ${sellers} US sellers, checked ${shortDate(priceData.checked)}. Calculator and pack size savings.`
    faq.push(
      { q: 'How much do mushrooms cost per pound?', a: `Specialty mushrooms varied widely in our check of ${checked}: ${freshSorted.map((x) => `${low(KIND[x.k].name)} ${spanShort(x.r)}`).join(', ')} a pound fresh.` },
      { q: 'Which mushroom is the most expensive?', a: `Among the fresh mushrooms on this page, ${KIND[top.k].plural} had the highest middle price at ${usd(top.r.mid)} a pound. Truffles cost far more and have their own page.` },
      { q: 'Why do dried mushrooms cost more per pound?', a: 'Drying removes most of the weight. Sellers state that about 6 to 10 pounds of fresh mushrooms make one pound dried, so a dried pound holds many fresh pounds.' },
      { q: 'How much are hen of the woods mushrooms per pound?', a: `Fresh maitake, also sold as hen of the woods, was listed at ${spanShort(rangeOf('maitake', 'fresh') as Range)} a pound by ${(rangeOf('maitake', 'fresh') as Range).sellers} sellers. Dried maitake was ${spanShort(rangeOf('maitake', 'dried') as Range)} a pound.` },
      { q: 'How much are matsutake mushrooms per pound?', a: `Fresh matsutake was listed at ${spanShort(rangeOf('matsutake', 'fresh') as Range)} a pound, with the price set by grade. Many sizes were out of stock on the check date.` },
    )
  } else {
    const k = KIND[main]
    lead = `On ${checked}, ${[fresh ? `fresh ${k.plural} were listed at ${spanShort(fresh)} a pound${few(fresh)}` : '', dried ? `dried ${fresh ? 'ones' : k.plural} at ${spanShort(dried)} a pound${few(dried)}` : ''].filter(Boolean).join(' and ')} at US specialty sellers.`
    description = `${cap(k.plural)} price per pound, fresh and dried, from ${rows.length} listings at ${sellers} US sellers, checked ${shortDate(priceData.checked)}. Per ounce, per pack and a price calculator.`
    if (fresh) faq.push({ q: `How much are fresh ${k.plural} per pound?`, a: `${fresh.n} listing${fresh.n > 1 ? 's' : ''} from ${fresh.sellers} seller${fresh.sellers > 1 ? 's' : ''} came to ${spanShort(fresh)} a pound on ${checked}, with a middle price of ${usd(fresh.mid)}.${topic === 'chanterelle' ? '' : ' Many of these are case prices for several pounds, so a small pack at a store can cost more per pound.'}` })
    if (dried) faq.push({ q: `How much are dried ${k.plural} per pound?`, a: `${dried.n} dried listings from ${dried.sellers} seller${dried.sellers > 1 ? 's' : ''} worked out to ${spanShort(dried)} a pound, with a middle price of ${usd(dried.mid)}. A one ounce pack ran from ${spanShort({ low: Math.min(...rowsOf(main, 'dried').filter((r) => r.oz === 1).map((r) => r.price)), high: Math.max(...rowsOf(main, 'dried').filter((r) => r.oz === 1).map((r) => r.price)) })}.` })
    faq.push({ q: `Why do dried ${k.plural} cost more per pound than fresh?`, a: 'Drying removes most of the weight. Mushroom sellers state that about 6 to 10 pounds of fresh mushrooms make one pound dried, so the price per pound goes up with it.' })
    if (topic === 'oyster') { const ko = rangeOf('king-oyster', 'fresh') as Range; faq.push({ q: 'How much are king oyster mushrooms per pound?', a: `Fresh king oyster mushrooms, also sold as king trumpets, were listed at ${spanShort(ko)} a pound by ${ko.sellers} sellers.` }) }
    if (saves.length) faq.push({ q: 'Is it cheaper to buy a bigger pack?', a: `Usually. In ${saves.length} of ${gaps.length} products with more than one size, the largest pack cost less per pound than the smallest. The biggest gap was ${pct(saves[0].saving)}.` })
  }
  faq.push(
    { q: 'Does this page show Amazon or grocery store prices?', a: 'No. Amazon prices change by the hour, and grocery prices differ by store. This check uses specialty sellers that publish one price for the whole country, and each row links to the page it was read from.' },
    { q: 'How current are these prices?', a: `Every price was read from the seller's own page on ${checked}. Mushroom and truffle prices move with the season, so treat them as a guide and not as a quote.` },
  )
  return { t, sum, rows, sellers, checked, title, main, fresh, dried, gaps, saves, freshSorted, perOz, perG, lead, description, faq }
}

export const priceMetadata = (topic: Topic, slug: string) => { const d = build(topic, slug); return toolMetadata(slug, d.title, d.description) }

const Listing = ({ kind, form }: { kind: string; form: Form }) => (
  <Table head={['Seller', 'Product', 'Pack', 'Listed price', 'Per ounce', 'Per pound', 'In stock']}>
    {rowsOf(kind, form).map((r, i) => (
      <Row key={`${r.product}-${r.pack}-${i}`}>
        <td className={td}><A href={r.url}>{r.seller}</A></td>
        <td className={td}>{r.product}</td>
        <td className={`${td} whitespace-nowrap`}>{r.pack}</td>
        <td className={`${td} whitespace-nowrap`}>{usd(r.price)}</td>
        <td className={`${td} whitespace-nowrap`}>{usd(Math.round((r.perLb / 16) * 100) / 100)}</td>
        <td className={`${td} whitespace-nowrap`} style={strong}>{usd(r.perLb)}</td>
        <td className={td}>{r.inStock ? 'Yes' : r.inStock === false ? 'No' : 'Not shown'}</td>
      </Row>
    ))}
  </Table>
)

/** Prices with a grow kit guide of their own. */
const KITS: [string, string, string][] = [
  ['lions-mane', '/lions-mane-mushroom-grow-kit', 'lion’s mane mushroom grow kit guide'],
  ['shiitake', '/shiitake-mushroom-grow-kit', 'shiitake mushroom grow kit guide'],
  ['oyster', '/oyster-mushroom-grow-kit', 'oyster mushroom grow kit guide'],
]

export default function PricePage({ topic, slug }: { topic: Topic; slug: string }) {
  const d = build(topic, slug)
  const { t, sum } = d
  const truffle = topic === 'truffle'
  const all = topic === 'all'
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: priceData.checked, crumb: t.crumb, faq: d.faq,
    dataset: { name: `${cap(t.subject)} prices in the United States`, description: d.description, variables: ['Listed price in US dollars', 'Pack size', 'Price per pound', 'In stock on the check date'], keywords: [t.crumb.toLowerCase(), `${t.subject} price per pound`] },
  })
  const label = (k: string, f: Form) => `${KIND[k].name}, ${f}`
  const single = sum.filter((x) => x.r.sellers === 1)

  const kit = KITS.find(([word]) => slug.includes(word))
  return (
    <ToolShell slug={slug} h1={d.title} crumb={t.crumb} badges={['Price Check', `Checked ${shortDate(priceData.checked)}`]} updated={shortDate(priceData.checked)} schema={schema}>
      <P><B>{d.lead}</B> We read {d.rows.length} listed prices from {d.sellers} sellers&apos; own pages and worked each one out per ounce and per pound. The calculator turns any weight into a price range.</P>

      <Takeaways>
        {(all ? d.freshSorted.slice(0, 5) : sum).map((x) => (
          <li key={`${x.k}-${x.f}`}><B>{label(x.k, x.f)}:</B> {truffle ? (x.r.low === x.r.high ? `${d.perOz(x.r.low)} an ounce` : `${d.perOz(x.r.low)} to ${d.perOz(x.r.high)} an ounce, middle ${d.perOz(x.r.mid)}`) : `${spanShort(x.r)} a pound, middle ${usdShort(x.r.mid)}`}{x.r.sellers === 1 ? '. One seller only.' : `, from ${x.r.sellers} sellers.`}</li>
        ))}
        {d.saves.length > 0 && <li><B>Pack size:</B> the largest pack cost less per pound than the smallest in {d.saves.length} of {d.gaps.length} products, by up to {pct(d.saves[0].saving)}.</li>}
        <li>These are listed prices on one date, without shipping. They are not a quote.</li>
      </Takeaways>

      <Section>
        <H2 id="calculator">{all ? 'Mushroom Price Calculator' : `${t.crumb} Calculator`}</H2>
        <P><B>Pick a kind, type a weight and choose a unit.</B> The result shows the lowest, middle and highest listed price for that amount.</P>
        <PriceCalc title={all ? 'What would this much cost?' : `What do ${t.subject} cost?`} checked={d.checked} unit={t.unit} ranges={sum.map((x) => ({ id: `${x.k}-${x.f}`, label: label(x.k, x.f), n: x.r.n, sellers: x.r.sellers, low: x.r.low, mid: x.r.mid, high: x.r.high }))} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="summary">{truffle ? 'Truffle Price per Ounce, Gram and Pound by Type' : all ? 'Mushroom Price per Pound by Type' : `${t.crumb} per Pound and per Ounce`}</H2>
        <P><B>The middle column is the median, the price with half the listings above it and half below.</B> {single.length ? `${single.length === 1 ? 'One line comes' : `${single.length} lines come`} from a single seller, marked in the sellers column, so ${single.length === 1 ? 'it shows' : 'they show'} that shop's price and not a market range.` : 'Every line comes from at least two sellers.'}</P>
        <Table head={truffle ? ['Type', 'Per ounce', 'Middle per ounce', 'Per gram', 'Per pound', 'Sellers'] : ['Type', 'Lowest per pound', 'Middle', 'Highest per pound', 'Middle per ounce', 'Listings', 'Sellers']}>
          {sum.map((x) => (
            <Row key={`${x.k}-${x.f}`}>
              <td className={td} style={strong}>{all && PAGE_OF[x.k] && liveToolTitle(PAGE_OF[x.k]) ? <A href={PAGE_OF[x.k]}>{label(x.k, x.f)}</A> : label(x.k, x.f)}{truffle ? <span className="block text-xs italic" style={{ fontWeight: 400 }}>{KIND[x.k].latin}</span> : null}</td>
              {truffle ? (<>
                <td className={`${td} whitespace-nowrap`}>{x.r.low === x.r.high ? d.perOz(x.r.low) : `${d.perOz(x.r.low)} to ${d.perOz(x.r.high)}`}</td>
                <td className={`${td} whitespace-nowrap`} style={strong}>{d.perOz(x.r.mid)}</td>
                <td className={`${td} whitespace-nowrap`}>{x.r.low === x.r.high ? d.perG(x.r.low) : `${d.perG(x.r.low)} to ${d.perG(x.r.high)}`}</td>
                <td className={`${td} whitespace-nowrap`}>{spanShort(x.r)}</td>
              </>) : (<>
                <td className={td}>{usd(x.r.low)}</td>
                <td className={td} style={strong}>{usd(x.r.mid)}</td>
                <td className={td}>{usd(x.r.high)}</td>
                <td className={td}>{d.perOz(x.r.mid)}</td>
                <td className={td}>{x.r.n}</td>
              </>)}
              <td className={td}>{x.r.sellers}</td>
            </Row>
          ))}
        </Table>
      </Section>

      {truffle && (
        <Section>
          <H2 id="season">When Are Truffles in Season, and Does It Change the Price?</H2>
          <P><B>Each truffle has its own harvest season, and a shop can only sell fresh ones while it lasts.</B> The stock column in the tables below shows it: on {d.checked}, {rowsOf('white-truffle', 'fresh').filter((r) => r.inStock).length} of {rowsOf('white-truffle', 'fresh').length} white truffle sizes and {rowsOf('black-winter-truffle', 'fresh').filter((r) => r.inStock).length} of {rowsOf('black-winter-truffle', 'fresh').length} black winter truffle sizes were in stock, against {rowsOf('burgundy-truffle', 'fresh').filter((r) => r.inStock).length} of {rowsOf('burgundy-truffle', 'fresh').length} burgundy sizes and {rowsOf('black-summer-truffle', 'fresh').filter((r) => r.inStock).length} of {rowsOf('black-summer-truffle', 'fresh').length} summer sizes.</P>
          <P>Out of season, frozen truffles are the cheaper choice. Frozen black winter truffles had a middle price of {d.perOz((rangeOf('black-winter-truffle', 'frozen') as Range).mid)} an ounce, against {d.perOz((rangeOf('black-winter-truffle', 'fresh') as Range).mid)} fresh.</P>
        </Section>
      )}

      {!all && t.kinds.map((k) => (
        <Section key={k}>
          <H2 id={k}>{t.kinds.length > 1 ? `${titleCase(KIND[k].name)} Prices` : `All ${titleCase(t.subject)} Listings`}</H2>
          {FORMS.filter((f) => rangeOf(k, f)).map((f) => {
            const r = rangeOf(k, f) as Range
            return (
              <div key={f}>
                <H3>{cap(f)}</H3>
                <P><B>{cap(f)} {KIND[k].plural} ran from {usdShort(r.low)} to {usdShort(r.high)} a pound</B> across {r.n} listed size{r.n > 1 ? 's' : ''} from {r.sellers} seller{r.sellers > 1 ? 's' : ''}.</P>
                <Listing kind={k} form={f} />
              </div>
            )
          })}
        </Section>
      ))}

      {d.gaps.length > 2 && (
        <Section>
          <H2 id="pack-size">Does a Bigger Pack Cost Less per Pound?</H2>
          <P><B>In {d.saves.length} of {d.gaps.length} products, yes.</B> The table compares the smallest and largest size of the same product from the same seller{d.gaps.length > 12 ? ', and shows the twelve biggest savings' : ''}.</P>
          <Table head={['Product', 'Seller', 'Smallest pack', 'Per pound', 'Largest pack', 'Per pound now', 'Saving']}>
            {d.gaps.slice(0, 12).map((g) => (
              <Row key={`${g.small.seller}-${g.small.product}-${g.small.form}`}>
                <td className={td} style={strong}>{g.small.product}</td>
                <td className={td}>{g.small.seller}</td>
                <td className={`${td} whitespace-nowrap`}>{g.small.pack}</td>
                <td className={td}>{usd(g.small.perLb)}</td>
                <td className={`${td} whitespace-nowrap`}>{g.large.pack}</td>
                <td className={td}>{usd(g.large.perLb)}</td>
                <td className={td} style={strong}>{g.saving > 0.005 ? pct(g.saving) : g.saving < -0.005 ? `${pct(-g.saving)} more` : 'None'}</td>
              </Row>
            ))}
          </Table>
        </Section>
      )}

      {kit && <P>Eat them often? You can grow your own. See our <A href={kit[1]}>{kit[2]}</A>.</P>}

      <Section>
        <H2 id="method">How Was This Price Check Done?</H2>
        <Bullets>
          <li><B>Source:</B> each seller&apos;s own product page, read on {d.checked}. Every size is its own row.</li>
          <li><B>Math:</B> listed price divided by the pack weight. Gram packs are converted at 28.35 g to the ounce.</li>
          <li><B>Left out:</B> Amazon and other marketplaces, powders, oils, gift kits, and any size whose weight the page did not state.</li>
          <li><B>Not in the price:</B> shipping, which can be large for fresh mushrooms and truffles sent overnight.</li>
          <li><B>Weighting:</B> a seller with many sizes has more rows, which pulls the middle price toward that seller.</li>
          <li><B>Listed is not sold:</B> the tables show what sellers ask, not what buyers paid.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>

      {(topic === 'chanterelle' || all || truffle) && (
        <Section>
          <H2 id="safety">Final Safety Reminder</H2>
          <P>A price tag never proves what a wild mushroom is. If you found yours in the woods, run photos through the <A href="/">free mushroom identifier</A>, check the look-alikes in a field guide, and have a local expert confirm it before anyone eats or sells it.</P>
        </Section>
      )}
    </ToolShell>
  )
}
