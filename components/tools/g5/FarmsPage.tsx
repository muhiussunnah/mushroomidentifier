import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import PlaceFinder from './PlaceFinder'
import To from './To'
import raw from '@/lib/data/g5-farms.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { US_GEO } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const data = raw as unknown as { checked: string; farms: { n: string; s: string; c: string; v: string; w: string[]; u: string; t: string }[] }
const F = data.farms; const checked = longDate(data.checked)
const states = Array.from(new Set(F.map((x) => x.s)))
const VISITS = ['Farm store', 'Tours', 'By appointment', 'Order and pick up', 'Farmers markets']
const cnt = (v: string) => F.filter((x) => x.v === v).length
const kinds = Object.entries(F.reduce<Record<string, number>>((a, x) => { x.w.forEach((k) => { a[k] = (a[k] ?? 0) + 1 }); return a }, {})).sort((a, b) => b[1] - a[1])
const named = F.filter((x) => x.w.length).length
const cap1 = (s: string) => s[0].toUpperCase() + s.slice(1)
const join = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0])
const GUIDE: Record<string, string> = { "lion's mane": '/lions-mane-price', oyster: '/oyster-mushroom-price', shiitake: '/shiitake-mushroom-price' }
const DESC = `Mushroom farms near me: ${F.length} US farms in ${states.length} states that sell fresh mushrooms or run tours. Pick your state to see farm stores, tours, farmers markets and what each one grows.`
const faq: Faq[] = [
  { q: 'How do I find a mushroom farm near me?', a: `Pick your state in the finder on this page. It holds ${F.length} farms in ${states.length} states. If yours is empty, look at the nearest state shown and at the vendor list of your biggest Saturday farmers market, where most small growers sell.` },
  { q: 'Can you visit a mushroom farm?', a: `Some. ${cnt('Tours')} farms on this list run tours and ${cnt('Farm store')} have a farm store. Many others keep visitors out, because grow rooms are kept clean and full of spores.` },
  { q: 'What do small mushroom farms grow?', a: `${cap1(join(kinds.slice(0, 3).map((x) => x[0])))} lead the list, followed by ${join(kinds.slice(3, 6).map((x) => x[0]))}. Button mushrooms come from much larger farms, mostly in Pennsylvania.` },
  { q: 'How much does a mushroom farm tour cost?', a: 'The tour prices we saw on farm sites were $25 to $35 a person, sometimes with a grow kit included. Most tours need a booking.' },
  { q: 'Are farm mushrooms fresher than store ones?', a: 'Usually, since they are often picked within a day or two of the market. Specialty kinds such as oyster bruise and dry out fast, so the short trip makes a difference.' },
  { q: 'Which state has the most mushroom farms?', a: 'Pennsylvania grows the most mushrooms by far. Our list is about places you can buy from or visit, so a state with many small growers can show more farms here than Pennsylvania does.' },
]
export const farmsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FarmsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const visit = F.filter((x) => x.v === 'Tours' || x.v === 'Farm store')
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'Mushroom Farms Near Me', faq, dataset: { name: 'US mushroom farms that sell to the public or run tours', description: DESC, variables: ['Farm', 'Town', 'State', 'How to buy or visit', 'Mushrooms grown'], keywords: ['mushroom farms near me', 'mushroom farm tours', 'fresh mushrooms near me'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Farms Near Me" badges={['Farm Finder', `${F.length} farms`]} updated={shortDate(data.checked)} schema={schema}>
      <P><B>You can buy straight from a mushroom farm in at least {states.length} states, at a farm store, by ordering ahead or at a farmers market.</B> Choose your state, and narrow it to farm stores or tours if you want to visit.</P>
      <PlaceFinder title="Find a mushroom farm" noun="farms" checked={checked} start="New York" kinds={VISITS} states={US_GEO.map((g) => ({ name: g.name, cx: g.cx, cy: g.cy }))}
        places={F.map((x) => ({ n: x.n, s: x.s, c: x.c, tag: x.v, line: x.w.length ? `Grows ${join(x.w.slice(0, 5))}` : '', note: x.t, u: x.u }))} />
      <Takeaways>
        <li><B>Farm stores:</B> {cnt('Farm store')}. <B>Tours:</B> {cnt('Tours')}. <B>By appointment:</B> {cnt('By appointment')}.</li>
        <li><B>Order ahead and pick up:</B> {cnt('Order and pick up')} farms.</li>
        <li><B>Farmers markets only:</B> {cnt('Farmers markets')} farms, the most common way to meet a grower.</li>
        <li><B>Most grown:</B> {kinds.slice(0, 4).map(([k, n]) => `${k} (${n} of ${named} farms)`).join(', ')}.</li>
        <li><B>Call first.</B> Small farms sell out and change hours by season.</li>
      </Takeaways>
      <Section>
        <H2 id="visit">Mushroom Farms You Can Visit</H2>
        <P><B>These {visit.length} have a farm store or run tours.</B> The rest of the list sells at markets, by appointment or by order.</P>
        <Table head={['Farm', 'Where', 'Visit', 'Good to know']}>{visit.map((x) => (<Row key={x.n}><td className={td} style={strong}><A href={x.u}>{x.n}</A></td><td className={td}>{x.c}, {x.s}</td><td className={td}>{x.v}</td><td className={td}>{x.t || (x.w.length ? `Grows ${join(x.w.slice(0, 3))}` : 'See the farm site for hours')}</td></Row>))}</Table>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="grow">What Do Local Farms Grow?</H2>
        <Table head={['Mushroom', 'Farms that name it', 'Share']}>{kinds.slice(0, 10).map(([k, n]) => (<Row key={k}><td className={td} style={strong}>{GUIDE[k] ? <To slug={GUIDE[k]}>{cap1(k)}</To> : cap1(k)}</td><td className={td}>{n}</td><td className={td}>{Math.round((n / named) * 100)}%</td></Row>))}</Table>
        <P>Shares count the {named} farms that name their mushrooms online. Lion&apos;s mane bruises easily and sells at a high price, so it suits a grower who only has to drive it to the next market.</P>
      </Section>
      <Section>
        <H2 id="tips">Before You Go</H2>
        <Bullets>
          <li><B>Check the day.</B> Many farm stores open two or three days a week.</li>
          <li><B>Bring a paper bag</B> and a cooler. Plastic traps moisture and makes mushrooms slimy. See <To slug="/how-long-do-mushrooms-last">how long mushrooms last</To>.</li>
          <li><B>Ask about seconds.</B> Odd shapes cost less and cook the same.</li>
          <li><B>Ask about used blocks.</B> Spent grow blocks make good garden mulch.</li>
          <li><B>Allergies or asthma?</B> Tell the farm. Grow rooms are full of spores.</li>
        </Bullets>
        <P>Heading to the mushroom capital? Read our guide to <A href="/mushroom-farms-in-kennett-square-pa">mushroom farms in Kennett Square, PA</A>. No farm nearby? Compare the <A href="/mushroom-grow-kits">best mushroom growing kits</A>.</P>
      </Section>
      <Section>
        <H2 id="method">How Was the List Made?</H2>
        <Bullets>
          <li><B>Source:</B> each farm&apos;s own site, or a state or regional food directory when it had none, read on {checked}.</li>
          <li><B>Counted once:</B> a farm with several options is filed under the most useful one for a visitor.</li>
          <li><B>Not complete:</B> farms without a readable page are missing. An empty state does not mean no farms.</li>
          <li><B>Not paid:</B> no farm paid to be here, and we have not visited them.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Farmed Is Not Wild</H2><P>Farmed mushrooms are grown from known spawn. Wild ones are not. If someone at a market offers foraged mushrooms, ask who identified them, and check your own finds with the <A href="/">free mushroom identifier</A> and an expert before cooking.</P></Section>
    </ToolShell>
  )
}
