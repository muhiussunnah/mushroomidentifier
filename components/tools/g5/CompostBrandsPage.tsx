import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import BagCalc from './BagCalc'
import To from './To'
import raw from '@/lib/data/g5-bags.json'
import { C } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Bag = { b: string; s: string; cf: number | null; lb: number | null; p: number; ship: boolean; u: string; t: string }
const data = raw as unknown as { checked: string; bags: Bag[]; blocked: string[] }
const checked = longDate(data.checked)
const usd = (n: number) => `$${n.toFixed(2)}`
const sized = data.bags.filter((x) => x.cf) as (Bag & { cf: number })[]
const unit = (x: { p: number; cf: number }) => x.p / x.cf
const mid = (a: number[]) => { const s = [...a].sort((x, y) => x - y); const i = Math.floor(s.length / 2); return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2 }
const local = sized.filter((x) => !x.ship); const online = sized.filter((x) => x.ship)
const lo = mid(local.map(unit)); const on = mid(online.map(unit)); const loose = C.median / 27
const espoma = sized.filter((x) => x.b === 'Espoma').sort((a, b) => a.p - b.p)
const best = sized[0]; const dear = sized[sized.length - 1]
const DESC = `Mushroom compost bags compared by price per cubic foot: ${sized.length} listings from ${usd(unit(best))} to ${usd(unit(dear))}, checked ${checked}. Type in the Home Depot, Lowe's or garden center price to see if it is fair.`
const faq: Faq[] = [
  { q: 'How much does a bag of mushroom compost cost?', a: `At garden yards and nurseries a 1 cubic foot bag was mostly ${usd(5.69)} to ${usd(8.5)} when we checked on ${checked}. Online listings ran from ${usd(unit(online[0]))} to ${usd(unit(dear))} a cubic foot, because a heavy, wet bag costs a lot to ship.` },
  { q: 'Does Home Depot or Lowe\'s sell mushroom compost?', a: 'We could not confirm it. Both sites refused to show us their pages, and stock and prices change from store to store. Search your own store for "mushroom compost", then type the price and bag size into the tool on this page.' },
  { q: 'How big is a 40 lb bag of mushroom compost?', a: 'Between 1 and 1.5 cubic feet. One listing we read sells 40 lb as 1 cubic foot and another sells 40 lb as 1.5 cubic feet. Water makes the difference, so compare bags by volume, not by weight.' },
  { q: 'How many bags of mushroom compost are in a yard?', a: 'A cubic yard is 27 cubic feet. That is 27 bags of 1 cubic foot, 36 bags of 0.75 cubic foot or 18 bags of 1.5 cubic feet.' },
  { q: 'Is Espoma mushroom compost pure?', a: 'No. The maker describes it as 60% mushroom compost and 40% aged forest products. A blend is lower in salt and nutrients than straight spent mushroom compost.' },
  { q: 'Is it cheaper to buy mushroom compost in bags or in bulk?', a: `Bulk, once you need about ${Math.ceil(C.median / lo)} cubic feet or more. The middle pickup price for a loose cubic yard is about $${Math.round(C.median)}, or ${usd(loose)} a cubic foot, against ${usd(lo)} for a typical store bag.` },
]
export const compostBrandsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostBrandsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'Mushroom Compost Bags', faq, dataset: { name: 'Bagged mushroom compost prices per cubic foot', description: DESC, variables: ['Brand', 'Seller', 'Bag size', 'Price', 'Price per cubic foot'], keywords: ['mushroom compost bags', 'mushroom compost price', 'espoma mushroom compost', 'timberline mushroom compost'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost Bags" badges={['Price Checker', `${data.bags.length} listings`]} updated={shortDate(data.checked)} schema={schema}>
      <P><B>A fair price for bagged mushroom compost is about {usd(lo)} a cubic foot at a local yard or nursery. Online it is closer to {usd(on)}.</B> Bags come in three sizes, so the price tag alone tells you little. Type in the bag you are looking at, at Home Depot, Lowe&apos;s or anywhere else, and compare it.</P>
      <BagCalc prices={sized.map((x) => Math.round(unit(x) * 100) / 100)} yard={C.median} checked={checked} />
      <Takeaways>
        <li><B>Cheapest bag we found:</B> {best.b} at {best.s}, {usd(best.p)} for {best.cf} cubic feet ({usd(unit(best))} a cubic foot).</li>
        <li><B>Same brand, very different price:</B> Espoma&apos;s 0.75 cubic foot bag ran from {usd(espoma[0].p)} to {usd(espoma[espoma.length - 1].p)}.</li>
        <li><B>Loose is far cheaper:</B> about {usd(loose)} a cubic foot by the yard.</li>
        <li><B>Read the back:</B> some bags are a blend, with bark or manure added.</li>
      </Takeaways>
      <Section>
        <H2 id="prices">Mushroom Compost Bag Prices by Brand</H2>
        <P><B>Sorted by price per cubic foot, lowest first.</B> Local sellers are for pickup. Online sellers may add shipping on top.</P>
        <Table head={['Brand', 'Seller', 'Bag', 'Price', 'Per cubic foot', 'Note']}>{data.bags.map((x, i) => (<Row key={i} mark={i === 0}><td className={td} style={strong}>{x.b}</td><td className={td}><A href={x.u}>{x.s}</A><span className="block text-xs">{x.ship ? 'Online' : 'Local pickup'}</span></td><td className={td}>{x.cf ? `${x.cf} cu ft` : `${x.lb} lb`}</td><td className={td}>{usd(x.p)}</td><td className={td} style={strong}>{x.cf ? usd(x.p / x.cf) : 'No volume given'}</td><td className={td}>{x.t}</td></Row>))}</Table>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brands">What Is Different Between the Brands?</H2>
        <Bullets>
          <li><B>Espoma:</B> a blend. The <A href="https://www.espoma.com/product/mushroom-compost/">maker&apos;s page</A> says 60% mushroom compost and 40% aged forest products. The easiest one to find online, and the one whose price changes most from shop to shop.</li>
          <li><B>Timberline:</B> a plain 40 lb, 1 cubic foot bag. The one store that showed us a price had it out of stock.</li>
          <li><B>Markman Peat:</B> 40 lb sold as 1.5 cubic feet, in Illinois and Indiana. Cheapest by volume on this list.</li>
          <li><B>Cowarts Incredisoil and Quail Ridge:</B> regional 1 cubic foot bags sold through local yards.</li>
          <li><B>Black Kow:</B> best known for bagged cow manure. We could not open its product list, so we cannot confirm a mushroom compost bag. See <To slug="/mushroom-compost-vs-manure">mushroom compost vs manure</To> for how the two differ.</li>
        </Bullets>
        <P>None of the listings we read printed an N-P-K guarantee we could copy. Lab averages for mushroom compost are on our <To slug="/mushroom-compost">mushroom compost calculator</To> page.</P>
      </Section>
      <Section>
        <H2 id="sizes">How Far Does One Bag Go?</H2>
        <Table head={['Bag size', '1/2 inch layer', '1 inch layer', '2 inch layer', 'Bags in a yard']}>{[0.75, 1, 1.5].map((v) => (<Row key={v}><td className={td} style={strong}>{v} cu ft</td>{[0.5, 1, 2].map((d) => (<td key={d} className={td}>{Math.round((v * 12) / d)} sq ft</td>))}<td className={td}>{27 / v}</td></Row>))}</Table>
        <P>Need more than a dozen bags? Look at loose compost first. Our <To slug="/mushroom-compost-near-me">list of bulk sellers by state</To> shows who has it.</P>
      </Section>
      <Section>
        <H2 id="check">What to Check on the Bag</H2>
        <Bullets>
          <li><B>Volume:</B> in cubic feet or quarts. A cubic foot is about 26 dry quarts. Weight mostly tells you how wet it is.</li>
          <li><B>First ingredient:</B> it should be mushroom compost or spent mushroom substrate, not forest products or peat.</li>
          <li><B>Salt warning:</B> a good label tells you to mix it in and keep it off seedlings.</li>
          <li><B>&quot;Organic&quot;:</B> often just means it was once alive. A certified bag names who certified it.</li>
          <li><B>The feel:</B> it should be dark and crumbly and smell like soil. A sour smell means it sat wet without air.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">How Were the Bags Compared?</H2>
        <Bullets>
          <li><B>Read on {checked}:</B> price and size from each seller&apos;s own page. Walmart prices come from its listing page.</li>
          <li><B>Not readable:</B> {data.blocked.join(', ')} did not let us read their pages, so their prices are not here.</li>
          <li><B>Left out:</B> pails, and listings with no size or no price.</li>
          <li><B>Prices move,</B> and yards sell out in spring. Use the tool with today&apos;s price.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Mushrooms in Your New Compost</H2><P>Bagged compost can sprout small wild mushrooms after rain. They feed on the rotting material and are not the kind sold in stores. Photograph one and look it up with the <A href="/">free mushroom identifier</A>, and keep children and dogs away until you know what it is.</P></Section>
    </ToolShell>
  )
}
