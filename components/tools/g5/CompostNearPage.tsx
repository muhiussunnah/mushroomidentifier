import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import PlaceFinder from './PlaceFinder'
import To from './To'
import { C, SRC, usd } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { US_GEO } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const S = C.suppliers; const checked = longDate(C.checked)
const states = Array.from(new Set(S.map((x) => x.s)))
const mid = (a: number[]) => { const s = [...a].sort((x, y) => x - y); const i = Math.floor(s.length / 2); return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2 }
const normal = S.filter((x) => x.p && !x.x) as (typeof S[number] & { p: number })[]
const byState = states.map((s) => { const l = S.filter((x) => x.s === s); const p = normal.filter((x) => x.s === s).map((x) => x.p); return { s, n: l.length, lo: p.length ? Math.min(...p) : null, hi: p.length ? Math.max(...p) : null, k: p.length } }).sort((a, b) => b.n - a.n || a.s.localeCompare(b.s))
const pa = normal.filter((x) => x.s === 'Pennsylvania').map((x) => x.p); const rest = normal.filter((x) => x.s !== 'Pennsylvania').map((x) => x.p)
const cheap = [...normal].sort((a, b) => a.p - b.p)
const DESC = `Mushroom compost near me: ${S.length} bulk suppliers in ${states.length} states with town, price per cubic yard and delivery, checked ${checked}. Pick your state to see the closest yards and farms.`
const faq: Faq[] = [
  { q: 'Where can I buy mushroom compost near me?', a: `Try landscape supply yards first, then mushroom farms. Pick your state in the finder: it lists ${S.length} sellers in ${states.length} states. Yards near mushroom farms, above all in southeastern Pennsylvania, are the cheapest.` },
  { q: 'How much does a yard of mushroom compost cost?', a: `${usd(Math.round(C.median))} is the middle of ${C.priced} pickup prices we read. The range runs from ${usd(C.low)} to ${usd(C.high)}. Delivery usually adds a flat fee or a charge by the mile.` },
  { q: 'What is spent mushroom compost called locally?', a: 'Mushroom soil in Pennsylvania and New Jersey, mushroom manure around Pittsburgh, and mushroom compost nearly everywhere else. Ask for all three when you call.' },
  { q: 'Can I get free mushroom compost?', a: 'Sometimes. Small specialty mushroom farms give away spent blocks, which are mostly sawdust. That is a different product. In the one lab test we found it held about a fifth of the salt of button mushroom compost, and it works well as mulch or in a compost pile.' },
  { q: 'When is mushroom compost in stock?', a: 'Spring is the busy season and yards sell out. Two sellers on this list were out of stock and one was backordered when we checked in December. Call in late winter to reserve a load.' },
  { q: 'How much fits in a pickup truck?', a: 'Plan on about 1 cubic yard in a half-ton pickup. Fresh, loose mushroom compost averaged 575 pounds a yard in lab samples, but finished compost of any kind can weigh 800 to 1,600 pounds, so check your payload sticker.' },
]
export const compostNearMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostNearPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C.checked, crumb: 'Mushroom Compost Near Me', faq, dataset: { name: 'Bulk mushroom compost suppliers and prices by state', description: DESC, variables: ['Supplier', 'Town', 'Price per cubic yard', 'Delivery'], keywords: ['mushroom compost near me', 'spent mushroom compost near me', 'bulk mushroom compost'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost Near Me" badges={['Supplier Finder', `${S.length} sellers`]} updated={shortDate(C.checked)} schema={schema}>
      <P><B>Landscape supply yards and mushroom farms sell mushroom compost by the cubic yard, most often for {usd(Math.round(cheap[Math.floor(cheap.length * 0.25)].p))} to {usd(Math.round(cheap[Math.floor(cheap.length * 0.75)].p))}.</B> Choose your state to see who has it. If your state is empty, the finder shows the closest ones.</P>
      <PlaceFinder title="Find mushroom compost by state" noun="sellers" checked={checked} start="Pennsylvania" kinds={['Bulk', 'Bulk and bags']} states={US_GEO.map((g) => ({ name: g.name, cx: g.cx, cy: g.cy }))}
        places={S.map((x) => ({ n: x.n, s: x.s, c: x.c, tag: x.b === 'both' ? 'Bulk and bags' : 'Bulk', line: `${x.p ? `${usd(x.p)} a cubic yard` : 'Call for a price'}${x.d ? ' · delivers' : ''}`, note: x.t, u: x.u }))} />
      <Takeaways>
        <li><B>Middle price:</B> {usd(Math.round(C.median))} a cubic yard for pickup.</li>
        <li><B>Pennsylvania:</B> middle price {usd(mid(pa))}, against {usd(Math.round(mid(rest)))} in the other states.</li>
        <li><B>Cheapest listed:</B> {cheap.slice(0, 3).map((x) => `${x.n} in ${x.c} (${usd(x.p)})`).join(', ')}.</li>
        <li><B>Delivery:</B> {S.filter((x) => x.d).length} of {S.length} say they deliver.</li>
        <li><B>Ask first:</B> how old it is, whether it is a blend, and the salt test.</li>
      </Takeaways>
      <Section>
        <H2 id="price">Mushroom Compost Price per Yard by State</H2>
        <Table head={['State', 'Sellers', 'Pickup price per yard']}>{byState.map((x) => (<Row key={x.s}><td className={td} style={strong}>{x.s}</td><td className={td}>{x.n}</td><td className={td}>{x.lo == null ? 'Ask' : x.lo === x.hi ? usd(x.lo) : `${usd(x.lo)} to ${usd(x.hi as number)}`}</td></Row>))}</Table>
        <P>Prices that include delivery and one truckload-only farm in Maryland are left out of this table, because they cannot be compared with a yard you pick up.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="why">Why Is It Cheaper in Pennsylvania?</H2>
        <P><B>That is where the mushrooms are.</B> Pennsylvania grows more than half of the country&apos;s button mushrooms, most of them in Chester County, and every crop leaves a load of used compost. It is heavy and more than half water, so freight adds up with each mile. The dearest yards on our list are in Oklahoma and South Carolina, far from those farms.</P>
        <P>Close to a farm? See our guide to <A href="/mushroom-farms-in-kennett-square-pa">mushroom farms in Kennett Square</A> or the <To slug="/mushroom-farms-near-me">mushroom farm finder</To>.</P>
      </Section>
      <Section>
        <H2 id="ask">What to Ask Before You Load</H2>
        <Bullets>
          <li><B>Is it pure or a blend?</B> Some yards mix in leaf compost or topsoil. That lowers the salt and the nutrients.</li>
          <li><B>How long has it sat?</B> Rain washes out salt. A pile that has weathered a winter is gentler than a fresh one.</li>
          <li><B>Do you have a lab sheet?</B> Look for soluble salts, pH and organic matter.</li>
          <li><B>What is your smallest load?</B> Minimums run from a quarter yard to 10 yards.</li>
          <li><B>Can you tarp it?</B> Loose compost blows out of an open truck bed.</li>
        </Bullets>
        <P>Work out how much you need with the <To slug="/mushroom-compost">mushroom compost calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="method">How Was This List Made?</H2>
        <Bullets>
          <li><B>Checked by hand:</B> each seller&apos;s own page was opened on {checked}, and each price was matched to the text on that page.</li>
          <li><B>Left out:</B> sellers whose page did not clearly offer mushroom compost, and sites that would not load.</li>
          <li><B>Not complete:</B> many small yards have no website. An empty state only means we found no page we could confirm.</li>
          <li><B>Not paid:</B> no seller paid or asked to be here.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">After You Spread It</H2><P>Rich compost brings up wild mushrooms in warm, wet weeks. They are not leftovers from the farm. Look one up with the <A href="/">free mushroom identifier</A>, and do not eat it unless an expert has checked it in hand.</P></Section>
    </ToolShell>
  )
}
