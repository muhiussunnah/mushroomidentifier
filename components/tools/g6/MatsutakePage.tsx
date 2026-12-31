import ToolShell from '@/components/tools/ToolShell'
import SpeciesMap from '@/components/tools/SpeciesMap'
import PriceCalc from '@/components/tools/PriceCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g6-matsutake.json'
import { priceData, rowsOf, rangeOf } from '@/lib/mushroom-prices'
import { usd } from '@/lib/money'
import { season, weekLabel, sum } from '@/lib/season-math'
import { US_GEO } from '@/lib/us-geo'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const d = raw as unknown as { fetched: string; ids: Record<string, string>; us: Record<string, number[]>; states: Record<string, { w: number[]; smith: number }>; years: Record<string, number> }
const num = (n: number) => n.toLocaleString('en-US')
const day = (w: number) => weekLabel(w).split(' to ')[0]
const lastDay = (w: number) => weekLabel(w + 1 > 52 ? 1 : w + 1).split(' to ')[0]
const states = US_GEO.map((g) => ({ name: g.name, d: g.d, cx: g.cx, cy: g.cy, a: d.states[g.name]?.w ?? Array(53).fill(0), total: sum(d.states[g.name]?.w ?? []) }))
const ranked = states.filter((s) => s.total >= 20).sort((a, b) => b.total - a.total)
const all = ranked.reduce((a, s) => a + s.total, 0)
const w = (n: string) => season(d.us[n]); const west = w('Tricholoma murrillianum'); const east = w('Tricholoma magnivelare')
const fresh = rangeOf('matsutake', 'fresh')!; const dried = rangeOf('matsutake', 'dried')!
const st = (n: string) => season(d.states[n].w, 20)
const smithShare = ['Washington', 'California', 'Oregon'].map((n) => ({ n, m: sum(d.states[n].w), s: d.states[n].smith }))
const TREE: Record<string, string> = { Washington: 'Pine and fir', Oregon: 'Pine, then fir and Douglas fir', California: 'Pine, tanoak, madrone and manzanita', Maine: 'Hemlock and fir', Idaho: 'Pine, Douglas fir, hemlock and larch', Massachusetts: 'Pine', Michigan: 'Pine', Colorado: 'Pine, then spruce and fir' }
const FS = 'https://www.fs.usda.gov/r06/deschutes/newsroom/releases/commercial-matsutake-mushroom-season-open-tuesday-september-2'
const DESC = `When and where matsutake grow in the US, mapped week by week, plus a price check: fresh ones list at ${usd(fresh.low)} to ${usd(fresh.high)} a pound. See the poisonous twin too.`
const FAQ = [
  { q: 'Where do matsutake mushrooms grow in the US?', a: `Mostly in Washington, Oregon and northern California, which hold ${Math.round((smithShare.reduce((a, x) => a + x.m, 0) / all) * 100)}% of the records in our states. A second species grows from Maine to Michigan, and there are small, early populations in the Rocky Mountains.` },
  { q: 'When is matsutake season?', a: `In the Northwest it runs from about ${day(st('Oregon').from)} to ${lastDay(st('Oregon').to)}. California peaks later, around ${day(st('California').peak)}. New England peaks around ${day(st('Maine').peak)}.` },
  { q: 'How much do matsutake cost?', a: `The listed fresh prices we found run from ${usd(fresh.low)} to ${usd(fresh.high)} a pound. The famous prices of hundreds of dollars a pound belong to top grade Japanese matsutake sold in Japan.` },
  { q: 'What does matsutake taste like?', a: 'The smell comes first: spicy, a mix of cinnamon and cedar. The flesh is firm and stringy. It is usually sliced thin and cooked with rice or in a clear broth, because heavy sauces hide the aroma.' },
  { q: 'Can you grow matsutake at home?', a: 'No. The fungus lives on the roots of living pines and other trees, so it does not grow on logs, straw or sawdust like kit mushrooms. The ones in shops are picked in forests.' },
  { q: 'Do I need a permit to pick matsutake?', a: 'On national forests in Oregon, yes for commercial picking, and the matsutake season there has its own dates and permits. Rules for personal use differ by forest, so call the ranger district first.' },
]
export const matsutakeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MatsutakePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Matsutake Mushroom', faq: FAQ, dataset: { name: 'Matsutake records by state and week, United States', description: DESC, variables: ['Records per week', 'Records per state', 'Listed price per pound'], keywords: ['matsutake mushroom', 'matsutake season', 'matsutake price'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Matsutake Mushroom" badges={['Season Map', `${num(all)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>Matsutake are thick, white to tan mushrooms with a strong smell of cinnamon and cedar.</B> Two species grow in the US. The western one, Tricholoma murrillianum, peaks around {day(west.peak)}, and the eastern one, Tricholoma magnivelare, around {day(east.peak)}. Move the slider to see where they are out each week.</P>
      <Takeaways>
        <li><B>Top states:</B> {ranked.slice(0, 5).map((s) => `${s.name} (${s.total})`).join(', ')}.</li>
        <li><B>Season:</B> {day(st('Oregon').from)} to {lastDay(st('Oregon').to)} in Oregon, and into January in California.</li>
        <li><B>Price:</B> {usd(fresh.low)} to {usd(fresh.high)} a pound fresh, {usd(dried.low)} to {usd(dried.high)} dried.</li>
        <li><B>Danger:</B> Smith&apos;s amanita is white, grows in the same woods in the same weeks and damages the kidneys.</li>
      </Takeaways>
      <Section>
        <H2 id="map">Matsutake Season Map</H2>
        <SpeciesMap what="matsutake" startWeek={42} startState="Oregon" states={states} />
        <P>Both species are counted together. States need 40 records before we draw weeks, so most eastern states only show a total.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="states">Season by State</H2>
        <Table head={['State', 'Records', 'Main weeks', 'Busiest week', 'Trees on the labels']}>
          {ranked.map((s) => { const x = season(s.a, 20); return (<Row key={s.name}><td className={td}><span style={strong}>{s.name}</span></td><td className={td}>{s.total}</td><td className={td}>{s.total >= 30 ? `${day(x.from)} to ${lastDay(x.to)}` : 'Too few to say'}</td><td className={td}>{weekLabel(x.peak)}</td><td className={td}>{TREE[s.name] ?? 'No labels to go by'}</td></Row>) })}
        </Table>
        <P>Colorado stands out. Its records start in early August, about seven weeks ahead of the coast, when the summer monsoon wets the high forests. People logged {num(d.years['2026'])} matsutake across the US in 2026, against {num(d.years['2020'])} in 2020, so the map gets better every fall.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="price">What Is a Fair Price?</H2>
        <PriceCalc title="Matsutake price check" checked={priceData.checked} unit="lb" ranges={[{ id: 'fresh', label: 'Fresh matsutake', ...fresh }, { id: 'dried', label: 'Dried matsutake', ...dried }]} />
        <Table head={['Seller', 'Product', 'Pack', 'Price', 'Per pound']}>
          {rowsOf('matsutake').map((r) => (<Row key={r.url + r.pack}><td className={td}><span style={strong}>{r.seller}</span></td><td className={td}><A href={r.url}>{r.product}</A></td><td className={td}>{r.pack}</td><td className={td}>{usd(r.price)}</td><td className={td}>{usd(r.perLb)}</td></Row>))}
        </Table>
        <P>Listed prices on {longDate(priceData.checked)}, before shipping. Grade 1 means a closed veil under the cap, and it costs most. Open caps cost less and work well in soup and rice, where looks do not matter.</P>
      </Section>
      <Section>
        <H2 id="twin">The Poisonous Twin: Smith&apos;s Amanita</H2>
        <P>The two grow side by side. Here is how often each was recorded in the three main states.</P>
        <Table head={['State', 'Matsutake', "Smith's amanita"]}>{smithShare.map((x) => (<Row key={x.n}><td className={td}><span style={strong}>{x.n}</span></td><td className={td}>{x.m}</td><td className={td}>{x.s}</td></Row>))}</Table>
        <Bullets>
          <li><B>Smell:</B> matsutake smells of cinnamon and cedar. Smith&apos;s amanita smells faint or unpleasant. A cold or an old specimen can fool you, so never stop at the smell.</li>
          <li><B>Stem:</B> matsutake has a firm stem that does not crumble. Smith&apos;s amanita has a brittle, powdery stem that swells and then narrows into a root.</li>
          <li><B>Cap:</B> matsutake has flat tan to brown fibers. The amanita sheds white powder and soft warts.</li>
        </Bullets>
        <P>The North American Mycological Association says the poison starts to work after 4 to 11 hours and then harms the kidneys. Use the <To slug="/matsutake-look-alikes">matsutake look-alike checker</To> for all the look-alikes.</P>
      </Section>
      <Section>
        <H2 id="pick">Picking Without Hurting the Patch</H2>
        <P>Look for cracks and bumps in sandy soil or deep needle litter, often under pines. Loosen one mushroom at a time with your fingers or a narrow tool, then press the soil and needles back.</P>
        <P>Never rake. It tears up the fungus that makes next year&apos;s crop, and the Deschutes National Forest forbids it. The 2025 commercial season on the Deschutes, Fremont-Winema, Umpqua and Willamette forests ran from September 2 to November 3. A permit cost $200 for the whole season or $100 for half, for pickers 18 or older, with tools no wider than 1 inch. Check the new dates and fees before you go.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> <A href={`https://www.inaturalist.org/observations?place_id=1&taxon_ids=${d.ids['Tricholoma murrillianum']},${d.ids['Tricholoma magnivelare']}`}>iNaturalist</A>, both species, confirmed and unconfirmed, read on {longDate(d.fetched)}. We checked 30 states.</li>
          <li><B>Trees and names:</B> 241 US specimen labels in the <A href="https://www.gbif.org/species/5241743">Global Biodiversity Information Facility</A> and the species article on <A href="https://en.wikipedia.org/wiki/Tricholoma_murrillianum">western matsutake</A>.</li>
          <li><B>Poisoning:</B> <A href="https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/">North American Mycological Association</A>.</li>
          <li><B>Permits:</B> <A href={FS}>Deschutes National Forest</A>, notice for the 2025 season.</li>
          <li><B>Limits:</B> commercial pickers rarely share finds, so famous areas can look empty. A record shows a place where one was found, not a spot that is open to pick.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
    </ToolShell>
  )
}
