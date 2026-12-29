import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import LogCalc from './LogCalc'
import To from './To'
import { TREES, RATE, LOG_SRC, type Rate } from './logs'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2026-12-25'
const cell = (r?: Rate) => (r ? `${RATE[r.r]}${r.mixed ? ' (sources differ)' : ''}` : 'Untested')
const best = (k: 'shiitake' | 'oyster' | 'lion' | 'reishi') => TREES.filter((t) => t[k]?.r === 3).map((t) => t.n.toLowerCase())
const SPACING: [string, string, string, string, string][] = [
  ['Cornell and Vermont', '3 in', '3 to 4 in', '30 to 40 at least', '12 to 24 months'], ['New Hampshire', '4 in', '1 row per inch of diameter', 'Not given', '12 months'], ['Ohio State', '3 to 4 in', '3 in', 'Not given', '6 to 24 months'],
  ['Virginia', '4 to 6 in', '2 to 4 in', 'Not given', '6 to 18 months'], ['Mississippi State', '6 in', '2 in', 'About 40', '9 to 18 months'], ['Clemson', '6 to 8 in', '2 in', 'Not given', 'Up to 18 months'], ['Field and Forest (spawn maker)', 'Diamond pattern', 'Diamond pattern', 'About 50', '9 to 24 months'],
]
const DESC = `Mushroom logs calculator: holes, plugs or sawdust spawn for shiitake, oyster, lion's mane and reishi, ${TREES.length} trees rated from 9 guides, months to the first mushrooms and yield per log.`
const faq: Faq[] = [
  { q: 'What are mushroom logs?', a: 'They are freshly cut hardwood logs that have been drilled and filled with mushroom spawn, then sealed with wax. The fungus spreads through the wood and fruits outdoors in the shade, usually for several years.' },
  { q: 'What is the best wood for mushroom logs?', a: "Oak and sugar maple for shiitake, with beech, ironwood and sweetgum close behind. Oysters prefer soft hardwoods such as poplar, willow and box elder. Lion's mane does well on beech and sugar maple. Avoid pine, spruce and fruit trees." },
  { q: 'How long do mushroom logs take to produce?', a: 'Six months to two years. Sawdust spawn is quicker than plugs, thin logs quicker than thick ones, and oysters quicker than shiitake.' },
  { q: 'How long do mushroom logs last?', a: 'About one year per inch of diameter is a common rule. University guides give shiitake logs 3 to 5 good years, and one spawn maker reports up to 8 for good logs.' },
  { q: 'How many plugs do I need per log?', a: 'About 40 to 50 for a log 4 to 6 inches thick and 3 to 4 feet long. The calculator works it out from your diameter, length and hole gap.' },
  { q: 'When should I inoculate logs?', a: 'Cut living trees in late winter or early spring, before the buds swell, and plug them two to four weeks later. Finish before the logs dry out or wild fungi move in.' },
  { q: 'How many pounds of shiitake does a log give?', a: 'Plan on half a pound to 1 pound a year. The Cornell and Vermont guide gives a quarter to half a pound per flush, two flushes a year, and 3 to 4 pounds over the life of a log.' },
  { q: 'Can wild mushrooms grow on my log too?', a: 'Yes. Turkey tail and other wood fungi often move in, and the deadly galerina also grows on wood. Eat only what matches the mushroom you planted, and check each harvest.' },
]
export const logsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LogsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Logs', faq, dataset: { name: 'Tree ratings for growing mushrooms on logs', description: DESC, variables: ['Tree', 'Mushroom', 'Rating', 'Sources'], keywords: ['mushroom logs', 'shiitake mushroom logs', 'best wood for mushroom logs'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Logs" badges={['Log Calculator', `${TREES.length} trees rated`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A mushroom log is a fresh hardwood log, 4 to 6 inches thick and 3 to 4 feet long, drilled with 40 to 50 holes and filled with spawn. It fruits after 6 to 24 months and keeps going for several years.</B> Enter your logs to get holes, spawn and a rating for your tree.</P>
      <LogCalc />
      <Takeaways>
        <li><B>Best for shiitake:</B> {best('shiitake').slice(0, 5).join('; ')}.</li>
        <li><B>Best for oyster:</B> {best('oyster').join('; ')}.</li>
        <li><B>Never use:</B> pine, spruce, hemlock, apple or pear.</li>
        <li><B>Yield:</B> half a pound to 1 pound of shiitake per log each year.</li>
        <li><B>Season:</B> cut in late winter, plug two to four weeks later.</li>
      </Takeaways>
      <Section>
        <H2 id="trees">Best Wood for Mushroom Logs: {TREES.length} Trees Rated</H2>
        <P><B>We merged eight university guides and one spawn maker&apos;s test chart into one table.</B> Where they disagree, the cell says so.</P>
        <Table head={['Tree', 'Shiitake', 'Oyster', "Lion's mane", 'Reishi']}>{TREES.map((t) => (<Row key={t.n}><td className={td} style={strong}>{t.n}</td>{[t.shiitake, t.oyster, t.lion, t.reishi].map((r, i) => (<td key={i} className={td} style={r && r.r === 3 ? { color: 'var(--accent)', fontWeight: 700 } : undefined}>{cell(r)}</td>))}</Row>))}</Table>
        <P>Untested means nobody we read has rated the pair. It does not mean the tree fails.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="spacing">How Far Apart Should the Holes Be?</H2>
        <P><B>The guides range from 3 to 8 inches along the row.</B> Closer holes cost more spawn and fill the log faster, which leaves less room for wild fungi. The calculator starts at 5 inches, near the middle.</P>
        <Table head={['Guide', 'Along the row', 'Between rows', 'Holes per log', 'First shiitake']}>{SPACING.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td>{r.slice(1).map((c, i) => (<td key={i} className={td}>{c}</td>))}</Row>))}</Table>
      </Section>
      <Section>
        <H2 id="how">How to Make a Mushroom Log</H2>
        <Bullets>
          <li><B>1. Cut a living tree</B> in late winter. Keep the bark whole, because it holds the water in.</li>
          <li><B>2. Wait two to four weeks,</B> so the tree&apos;s own defenses fade.</li>
          <li><B>3. Drill</B> 1 inch deep: 5/16 inch for plugs, 7/16 inch for sawdust.</li>
          <li><B>4. Fill and seal</B> each hole with melted cheese wax or beeswax.</li>
          <li><B>5. Stack in shade,</B> off the soil, near a hose.</li>
          <li><B>6. Water in dry spells.</B> Ohio State warns that log moisture under 25% can kill the fungus.</li>
          <li><B>7. Soak to start a crop.</B> Once a shiitake log is ready, 24 hours in water brings mushrooms in about a week.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="plugs">Plug Spawn or Sawdust Spawn?</H2>
        <Table head={['', 'Plugs', 'Sawdust']}>{[['Best for', 'A few logs', '20 logs or more'], ['Tool', 'Hammer', 'Brass inoculation tool'], ['First shiitake', '12 to 24 months', '9 to 12 months'], ['How much', '40 to 50 per log', 'One 5 lb bag for 20 to 25 logs'], ['Drill bit', '5/16 inch', '7/16 inch']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>Growing indoors on blocks instead? The <To slug="/mushroom-growing-temperature-chart">mushroom growing temperature chart</To> shows which kinds suit your room, and our <A href="/mushroom-grow-kits">mushroom growing kit list</A> covers ready blocks.</P>
      </Section>
      <Section>
        <H2 id="method">Sources</H2>
        <Bullets>
          {Object.entries(LOG_SRC).map(([k, s]) => (<li key={k}><A href={s.u}>{s.n}</A></li>))}
        </Bullets>
        <P>Checked {longDate(CHECKED)}. The merged ratings are our own reading. Field and Forest sells spawn, so we marked where a rating rests on its chart alone in the calculator.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Check Every Harvest</H2><P>A log outdoors is open to any spore that lands on it. The <A href="/galerina-marginata">deadly galerina</A> grows on wood and looks harmless. If anything on your log differs from the mushroom you planted, run it through the <A href="/">free mushroom identifier</A>, ask an expert, and do not eat it.</P></Section>
    </ToolShell>
  )
}
