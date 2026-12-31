import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import LifeCycle from './LifeCycle'
import To from '@/components/tools/g5/To'
import { LSPECIES, L_SRC, STAGES } from './cycleData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const DESC = 'Mushroom life cycle in 7 stages, from spore to spore, with a diagram you can tap and print. See the days per stage for 6 mushrooms: oysters take about 35 days.'
const FACTS: [string, string, string, string][] = [
  ['Spores one gilled mushroom can release', '30,000 a second', 'PLoS ONE study', L_SRC.rain],
  ['Spores in one giant puffball', 'More than 7 trillion', 'Iowa State Extension', L_SRC.puff],
  ['Shiitake spores that sprouted in the lab', '26.6%, by day 8', 'Germination study', L_SRC.germ],
  ['Button mushroom spores that sprouted', '0.8%, by day 6', 'Germination study', L_SRC.germ],
  ["Lion's mane spores that sprouted", 'Under 0.1%, by day 9', 'Germination study', L_SRC.germ],
]
const faq: Faq[] = [
  { q: 'What are the stages of the mushroom life cycle?', a: 'Seven: spore, germination, mycelium, pinning, young mushroom, mature mushroom and spore release. Then it starts again. Shorter versions merge some of these and count four or five.' },
  { q: 'How long does the mushroom life cycle take?', a: 'On farms, 5 to 11 weeks from planting the spawn to the first harvest. Oyster took about 35 days in a straw trial, and shiitake about 80 days on oak sawdust. In the wild it can take years, because the mycelium waits for the right weather.' },
  { q: 'Which stage lasts the longest?', a: 'Mycelium. Shiitake spent 72 of its 80 days as threads inside the sawdust, about nine tenths of the time. The mushroom itself grew in the last week.' },
  { q: 'How long does a mushroom live?', a: 'The mushroom you see lasts days to a couple of weeks. The mycelium under it can live for many years and send up new mushrooms each season.' },
  { q: 'Are mushrooms and mycelium the same thing?', a: 'They are two parts of one fungus. Mycelium is the body, and the mushroom is its fruit, there only to spread spores. Picking a mushroom is closer to picking an apple than to pulling up the tree.' },
  { q: 'Do all mushrooms have gills?', a: "No. Gills are one way to make room for spores. Boletes have pores, lion's mane has teeth, and puffballs keep the spores inside until the skin breaks." },
]
export const lifeCycleMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LifeCyclePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Life Cycle', faq, dataset: { name: 'Days per life cycle stage for six cultivated mushrooms', description: 'Days from germination to harvest for oyster, button, shiitake, lion’s mane, enoki and wine cap mushrooms, taken from growing guides and published trials.', variables: ['Mushroom', 'Germination days', 'Mycelium days', 'Pinning day', 'Harvest day'], keywords: ['mushroom life cycle', 'life cycle of a mushroom', 'mushroom growth stages'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Life Cycle" badges={['Interactive Diagram', '6 mushrooms']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>The mushroom life cycle has seven stages: spore, germination, mycelium, pinning, young mushroom, mature mushroom and spore release.</B> A farmed oyster mushroom gets from spawn to harvest in about 35 days, and a shiitake in about 80. Tap a stage to see what happens in it.</P>
      <LifeCycle />
      <Takeaways>
        <li><B>Most of the life is hidden.</B> Shiitake spent 72 of 80 days as mycelium inside the wood.</li>
        <li><B>The mushroom is the fruit,</B> not the whole fungus. It lives for days.</li>
        <li><B>Pins need a signal:</B> fresh air, moisture and often a cooler night.</li>
        <li><B>Spores are a numbers game.</B> One mushroom can release 30,000 a second, yet few ever sprout.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="days">How Many Days Does Each Stage Take?</H2>
        <P><B>Five to 11 weeks from spawn to first harvest, depending on the mushroom.</B> Growers skip the first two stages and start from living mycelium, so days are counted from there.</P>
        <Table head={['Mushroom', 'Germination', 'Mycelium', 'Pins', 'Harvest', 'Sources']}>{LSPECIES.map((s) => (<Row key={s.k}><td className={td} style={strong}>{s.n}</td>{[1, 2, 3, 5].map((j) => (<td key={j} className={td}>{s.d[j] ?? 'Not found'}</td>))}<td className={td}>{s.src.map(([n, u], j) => (<span key={u}>{j ? ', ' : ''}<A href={u}>{n}</A></span>))}</td></Row>))}</Table>
        <P>Room temperature shifts these days up or down. For the right settings, see the <To slug="/mushroom-growing-temperature-chart">growing temperature chart</To>. Outdoors on wood, shiitake takes far longer, as the <To slug="/mushroom-logs">mushroom log guide</To> shows.</P>
      </Section>
      <Section>
        <H2 id="stages">The Seven Stages in Plain Words</H2>
        <Bullets>{STAGES.map((s, i) => (<li key={s.n}><B>{i + 1}. {s.n}.</B> {s.what}</li>))}</Bullets>
        <P>Button mushroom growers see one more step. They spread a layer of damp peat over the compost, called casing. The first pins show 6 to 12 days later, and picking starts at 18 to 21 days. New waves, called flushes, follow every 7 to 10 days.</P>
      </Section>
      <Section>
        <H2 id="spores">How Many Spores Does a Mushroom Make?</H2>
        <P><B>Billions a day. A single gilled mushroom can release 30,000 spores every second.</B> It needs that many, because almost none land on the right food and meet a partner.</P>
        <Table head={['What was counted', 'Number', 'Source']}>{FACTS.map((f) => (<Row key={f[0]}><td className={td} style={strong}>{f[0]}</td><td className={td}>{f[1]}</td><td className={td}><A href={f[3]}>{f[2]}</A></td></Row>))}</Table>
        <P>You can see them yourself. Leave a ripe cap on paper overnight and it draws a <A href="/spore-print">spore print</A>. For the names of the parts, see <A href="/mushroom-parts-explained">mushroom parts explained</A>, and for why gills look the way they do, <A href="/mushroom-gills-function">what gills are for</A>.</P>
      </Section>
      <Section>
        <H2 id="class">For Teachers and Students</H2>
        <P><B>Use the print button for a one-page handout: the diagram plus a line on each stage for the mushroom you picked.</B> Three questions that work well in class:</P>
        <Bullets>
          <li>Which stage would you never see on a walk, and why?</li>
          <li>If someone picks every mushroom in a patch, is the fungus dead?</li>
          <li>Why does a fungus make trillions of spores when a bean plant makes a few dozen seeds?</li>
        </Bullets>
        <P>Follow it up with <A href="/is-mushroom-decomposer">what mushrooms do as decomposers</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <P>Read {longDate(CHECKED)}. Day counts come from the growing guides and trials linked in the table, each run at its own temperature. Germination days come from one lab study of single strains. Where a cell says not found, none of the sources we opened gave a number, so we left it blank. How pins form is still being worked out, and <A href={L_SRC.prim}>this review</A> covers what is known for the button mushroom.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
