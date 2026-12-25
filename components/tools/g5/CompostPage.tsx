import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CompostCalc, { type Job } from './CompostCalc'
import To from './To'
import { C, FACTS, SRC, usd } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const JOBS: Job[] = [
  { id: 'bed', label: 'Existing vegetable or flower bed, once a year', depth: 0.5, range: 'Oregon State University says 1/4 to 1 inch a year, dug in 8 to 12 inches deep.' },
  { id: 'new', label: 'New garden bed', depth: 2, range: 'Oregon State gives 3 to 4 inches of ordinary compost for a new bed, Maryland 2 to 4. Fresh mushroom compost is saltier, so start at 2.' },
  { id: 'lawn', label: 'Top dressing a lawn', depth: 0.25, range: 'University of Delaware says 1/8 to 1/4 inch. Oregon State allows 1/2 inch after core aeration.' },
  { id: 'farm', label: 'Large field', depth: 1, range: 'Penn State researchers call 1 inch the usual layer on Pennsylvania farm fields.' },
]
const w = C.wet; const y = C.yard; const r0 = (n: number) => Math.round(n).toLocaleString('en-US')
const DESC = `Mushroom compost calculator: cubic yards, bags, weight, cost and nutrients for any bed, plus lab results from 30 samples (pH ${w.ph[0]}, ${w.total_n_pct[0]}% nitrogen), prices and plants to avoid.`
const faq: Faq[] = [
  { q: 'What is mushroom compost?', a: 'It is the growing mix left after button, cremini and portobello mushrooms are harvested. Growers make it from straw, manure, corn cobs, seed meals and lime or gypsum, topped with peat. After the crop it is steam treated and sold. Other names are mushroom soil, mushroom manure and spent mushroom substrate.' },
  { q: 'Is mushroom compost good for a garden?', a: `Yes, as a soil conditioner. A cubic yard brings about ${r0(y.organic_matter[0])} pounds of organic matter plus ${r0(y.ca[0])} pounds of calcium. Its weak point is salt, so mix it in, water it well and keep it away from seedlings and acid-loving plants.` },
  { q: 'What is the pH of mushroom compost?', a: `It averaged ${w.ph[0]} in 30 Pennsylvania samples, with a range of ${w.ph[1]} to ${w.ph[2]}. That is close to neutral. British mushroom compost can hold more chalk and test higher.` },
  { q: 'What is the NPK of mushroom compost?', a: `About ${w.total_n_pct[0]}-${w.p2o5_pct_computed[0]}-${w.k2o_pct_computed[0]} as it comes, wet, from the Penn State averages. On a dry basis the nitrogen is ${2.65}%. Bag labels differ because makers print dry or guaranteed minimum figures.` },
  { q: 'Which plants do not like mushroom compost?', a: 'Blueberries, azaleas, rhododendrons, camellias and heathers want acid soil. Seeds, seedlings, beans, strawberries, carrots and onions are the most easily hurt by salt.' },
  { q: 'Can mushrooms grow from mushroom compost?', a: 'Sometimes a few appear. The steam treatment kills most of the spawn, but wild inky caps and other fungi like the same rich mix. Never eat a mushroom that comes up in compost without an expert identification.' },
  { q: 'How much does mushroom compost cost?', a: `In our check of ${C.priced} sellers the middle price was ${usd(Math.round(C.median))} a cubic yard in bulk, from ${usd(C.low)} to ${usd(C.high)}. Pennsylvania, where more than half of US button mushrooms are grown, has the lowest prices.` },
  { q: 'Is mushroom compost organic?', a: 'Not by default. Compost from certified organic mushroom farms can be. Look for an OMRI or organic program label if that matters to you.' },
]
export const compostMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C.checked, crumb: 'Mushroom Compost', faq, dataset: { name: 'Fresh mushroom compost analysis, average of 30 samples', description: DESC, variables: ['pH', 'Nitrogen', 'Phosphate', 'Potash', 'Soluble salts', 'Bulk density'], keywords: ['mushroom compost', 'mushroom compost calculator', 'mushroom compost npk'], creditTo: SRC.penn } })
  const lab: [string, string, string, string][] = [
    ['pH', String(w.ph[0]), `${w.ph[1]} to ${w.ph[2]}`, 'Close to neutral. Fine for most beds.'],
    ['Water', `${w.moisture_pct[0]}%`, `${w.moisture_pct[1]}% to ${w.moisture_pct[2]}%`, 'More than half of what you pay for by weight.'],
    ['Organic matter', `${w.organic_matter_pct[0]}%`, `${w.organic_matter_pct[1]}% to ${w.organic_matter_pct[2]}%`, 'The real reason to use it.'],
    ['Nitrogen (N)', `${w.total_n_pct[0]}%`, `${w.total_n_pct[1]}% to ${w.total_n_pct[2]}%`, 'Slow release. Little is free in the first weeks.'],
    ['Phosphate (P2O5)', `${w.p2o5_pct_computed[0]}%`, `${w.p2o5_pct_computed[1]}% to ${w.p2o5_pct_computed[2]}%`, 'Builds up if you add it every year.'],
    ['Potash (K2O)', `${w.k2o_pct_computed[0]}%`, `${w.k2o_pct_computed[1]}% to ${w.k2o_pct_computed[2]}%`, 'Part of the salt reading.'],
    ['Calcium', `${w.ca_pct[0]}%`, `${w.ca_pct[1]}% to ${w.ca_pct[2]}%`, 'From gypsum and lime.'],
    ['Carbon to nitrogen', `${w.c_to_n[0]} to 1`, `${w.c_to_n[1]} to ${w.c_to_n[2]}`, 'Low enough that it does not steal nitrogen.'],
    ['Soluble salts', `${w.soluble_salts[0]} dS/m`, `${w.soluble_salts[1]} to ${w.soluble_salts[2]}`, 'High. Extension guides like 4 or less for lawns.'],
  ]
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost" badges={['Garden Calculator', '30 lab samples']} updated={shortDate(C.checked)} schema={schema}>
      <P><B>Mushroom compost is the used growing mix from mushroom farms: rich in organic matter and calcium, near neutral at pH {w.ph[0]}, and saltier than most composts.</B> A half-inch layer on a 10 by 20 foot bed takes about a third of a cubic yard. Set your own size below.</P>
      <CompostCalc title="Mushroom compost calculator" jobs={JOBS} facts={FACTS} price={C.median} />
      <Takeaways>
        <li><B>NPK, as sold and wet:</B> about {w.total_n_pct[0]}-{w.p2o5_pct_computed[0]}-{w.k2o_pct_computed[0]}.</li>
        <li><B>One cubic yard:</B> {r0(y.bulk_density[0])} pounds loose, with {y.total_n[0]} pounds of nitrogen and {r0(y.organic_matter[0])} pounds of organic matter.</li>
        <li><B>Price:</B> {usd(Math.round(C.median))} a yard in the middle of {C.priced} bulk sellers, checked {longDate(C.checked)}.</li>
        <li><B>Dose:</B> 1/4 to 1 inch a year on an existing bed, dug in.</li>
        <li><B>Avoid:</B> seedlings, blueberries, azaleas and rhododendrons.</li>
      </Takeaways>
      <Section>
        <H2 id="lab">What Is in Mushroom Compost? Lab Results</H2>
        <P><B>Penn State researchers tested 30 fresh samples from Pennsylvania farms.</B> These are the averages and the full range, as the compost comes off the pile.</P>
        <Table head={['Measure', 'Average', 'Range', 'What it means']}>{lab.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}</Table>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="coverage">How Far Does a Cubic Yard Go?</H2>
        <Table head={['Layer', 'One cubic yard covers', 'One 1 cu ft bag covers', 'Yards per 1,000 sq ft']}>{[[0.25, '1/4 inch'], [0.5, '1/2 inch'], [1, '1 inch'], [2, '2 inches'], [3, '3 inches']].map(([d, l]) => (<Row key={l as string}><td className={td} style={strong}>{l}</td><td className={td}>{r0((27 * 12) / (d as number))} sq ft</td><td className={td}>{r0(12 / (d as number))} sq ft</td><td className={td}>{((1000 * (d as number)) / 12 / 27).toFixed(1)}</td></Row>))}</Table>
        <P>A full-size pickup bed holds about 2 cubic yards level full by volume. At the lab average that is {r0(2 * y.bulk_density[0])} pounds. Oregon State puts compost in general at 800 to 1,600 pounds a yard, so check your truck&apos;s payload first.</P>
      </Section>
      <Section>
        <H2 id="salt">Why Is Mushroom Compost Salty?</H2>
        <P><B>The feed for a mushroom crop leaves potassium, calcium and other salts behind.</B> The 30 samples averaged {w.soluble_salts[0]} dS/m in a 1 to 5 water test. Another set, tested by the North Carolina state lab, came in at 2 to 4. Age, rain and the recipe explain the gap, which is why one gardener swears by it and another burns a row of beans.</P>
        <Bullets>
          <li><B>Mix it in.</B> Work it 8 to 12 inches deep instead of planting straight into it.</li>
          <li><B>Water first.</B> Utah State University says 6 inches of water through the soil cuts salt by half, and 12 inches by 80%.</li>
          <li><B>Do not count on extra composting.</B> A Penn State test found no steady fall in salts over five more weeks of composting.</li>
          <li><B>Ask for a test.</B> Bulk sellers often have a lab sheet. Look for soluble salts and the method used.</li>
        </Bullets>
        <P>To check one crop, use the <To slug="/mushroom-compost-for-vegetable-garden">mushroom compost plant checker</To>.</P>
      </Section>
      <Section>
        <H2 id="buy">Bulk or Bags?</H2>
        <P><B>Bulk wins once you need about 7 cubic feet, a quarter of a yard, as long as you can pick it up.</B> One cubic yard is 27 bags of 1 cubic foot. At {usd(Math.round(C.median))} a yard, bulk works out near {usd(Math.round((C.median / 27) * 100) / 100)} a cubic foot before delivery. Find sellers on the <To slug="/mushroom-compost-near-me">mushroom compost near me</To> list, compare bags on the <To slug="/mushroom-compost-brands">bag price chart</To>, or see <To slug="/mushroom-compost-vs-manure">mushroom compost vs manure</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <Bullets>
          <li><B>Lab data:</B> <A href={SRC.penn}>Fidanza and others, HortTechnology 2010</A> (30 samples). Phosphate and potash are converted here from elemental phosphorus and potassium.</li>
          <li><B>Layers:</B> <A href={SRC.osu}>Oregon State University Extension</A>, <A href={SRC.ude}>University of Delaware</A> and <A href={SRC.umd}>University of Maryland Extension</A>.</li>
          <li><B>Prices:</B> read by us on seller pages, {longDate(C.checked)}. Delivery is extra at most yards.</li>
          <li><B>Limits:</B> your load can differ from the average. A soil test tells you more than any table.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Mushrooms Coming Up in Your Beds?</H2><P>Compost, mulch and wood chips feed many wild fungi, and a few of them are deadly. Check any stranger with the <A href="/">free mushroom identifier</A>, keep children and pets away, and never eat one on an app&apos;s word alone.</P></Section>
    </ToolShell>
  )
}
