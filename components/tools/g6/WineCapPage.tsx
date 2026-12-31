import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import BedCalc from './BedCalc'
import GrowMonths from './GrowMonths'
import To from '@/components/tools/g5/To'
import data from '@/lib/data/g6-growmonths.json'
import { COVER, REGIONS } from './winecap'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = data.checked
const cap = data.species.winecap
const pc = (a: number, b: number) => Math.round((cap.months.slice(a, b).reduce((x, y) => x + y, 0) / cap.total) * 100)
const DESC = 'Wine cap mushroom spawn calculator: bed size to pounds of spawn, wood chips or straw. A 5 x 5 ft bed takes one 5 lb bag, but published rates run from 2.5 to 8.3 lb.'
const TRIAL: [string, string][] = [['5 lb sawdust spawn', 'Early June'], ['2.5 lb sawdust spawn', 'End of June'], ['30 pegs', 'Mid July'], ['15 pegs', 'Mid August']]
const faq: Faq[] = [
  { q: 'How much wine cap spawn do I need?', a: 'One 5 lb bag for 25 square feet is the rate from Field and Forest, a spawn maker. Other published rates run from 3 to 10 square feet per pound. For a 4 x 8 ft bed that means 3.2 to 10.7 lb, with 6.4 lb at the spawn maker rate.' },
  { q: 'When should I plant wine cap spawn?', a: 'In the North, plant in spring once days stay above 50°F, or in early fall with four mild weeks left. In the South, plant from late summer or fall. In a Texas trial, a bed started in August fruited in January, while one started in March gave only a few mushrooms.' },
  { q: 'How long do wine caps take to grow?', a: "Two to 11 months, by Field and Forest's count. Cornell and the Brooklyn Botanic Garden say 2 to 6 months. More spawn shortens the wait." },
  { q: 'What wood chips are best for wine caps?', a: 'Fresh hardwood chips, and soft hardwoods such as poplar, willow and soft maple first. Age oak chips for a few months. Keep softwood chips such as pine for a thin top layer.' },
  { q: 'Do wine caps come back every year?', a: 'Chip beds can fruit for up to 3 years, and longer if you add a few inches of fresh chips each spring. Straw beds usually give one good year.' },
  { q: 'Can I grow wine caps in a vegetable garden?', a: 'Yes. In a three-year farm trial in Wisconsin, tomato plots with wine cap gave 6.85 lb of fruit, against 4.59 lb with straw mulch alone and 2.38 lb in the control plots.' },
]
export const wineCapMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function WineCapPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Wine Cap Spawn', faq, dataset: { name: 'Wine cap spawn coverage rates and US sightings by month', description: `Coverage rates for wine cap spawn from ${COVER.length} sources, planting windows by region, and ${cap.total} research-grade US sightings by month.`, variables: ['Source', 'Square feet per pound', 'Bed depth', 'Region', 'Planting window', 'Sightings by month'], keywords: ['wine cap mushroom spawn', 'wine cap mushroom bed', 'Stropharia rugosoannulata'], creditTo: 'https://www.inaturalist.org/taxa/119151' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Wine Cap Spawn" badges={['Bed Calculator', `${COVER.length} coverage rates`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>One 5 lb bag of wine cap mushroom spawn plants a 5 x 5 ft bed, 4 to 6 inches deep, at the rate printed by the spawn maker Field and Forest.</B> Other growers stretch the same bag to 45 or 50 square feet. Enter your bed to see chips, spawn and the best time to plant where you live.</P>
      <BedCalc />
      <Takeaways>
        <li><B>Rate:</B> 1 lb of sawdust spawn per 5 sq ft is the middle road.</li>
        <li><B>Bed:</B> 4 to 6 inches of fresh hardwood chips, or straw 6 to 8 inches deep.</li>
        <li><B>Wait:</B> 2 to 11 months. In one trial, double the spawn meant mushrooms about three weeks sooner.</li>
        <li><B>Plant:</B> spring or early fall in the North, late summer or fall in the South.</li>
        <li><B>Peak:</B> {pc(3, 6)}% of US sightings fall in April to June, with a second flush in September and October.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="rates">How Much Spawn Per Square Foot? {COVER.length} Sources Compared</H2>
        <P><B>The advice differs by more than three times, from 3 to 10 square feet per pound.</B> The generous rates come up faster. The thin ones save money and still work in good fresh chips.</P>
        <Table head={['Source', 'It says', 'Bed depth', 'Lb for 25 sq ft']}>{COVER.map((c) => (<Row key={c.k}><td className={td} style={strong}><A href={c.u}>{c.n}</A></td><td className={td}>{c.says}</td><td className={td}>{c.depth}</td><td className={td}>{c.perLb ? (c.perLb[0] === c.perLb[1] ? (25 / c.perLb[0]).toFixed(1) : `${(25 / c.perLb[1]).toFixed(1)} to ${(25 / c.perLb[0]).toFixed(1)}`) : 'About 1.6 bags'}</td></Row>))}</Table>
        <P>Field and Forest <A href="https://fieldforest.net/blog/how-much-spawn-do-i-need-to-plant-a-wine-cap-bed/">planted seven plots</A> of about 16 sq ft in Wisconsin on September 19, 2022. Total harvests ended up close. The first mushrooms did not:</P>
        <Table head={['Spawn in the plot', 'First mushrooms, 2023']}>{TRIAL.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="when">When to Plant Wine Cap Spawn by Region</H2>
        <P><B>Give the bed at least four weeks above 50°F, and keep it out of a southern summer.</B> Heat rots the chips before the fungus is ready to fruit.</P>
        <Table head={['Region', 'Plant', 'First mushrooms', 'Source']}>{REGIONS.map((r) => (<Row key={r.k}><td className={td} style={strong}>{r.n}</td><td className={td}>{r.plant}</td><td className={td}>{r.first}</td><td className={td}><A href={r.u}>{r.src}</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="fruit">When Do Wine Caps Fruit?</H2>
        <P><B>May is the peak month in the US, with a smaller wave in September and October.</B> The chart counts confirmed sightings, wild patches and garden beds together.</P>
        <GrowMonths months={cap.months} label="Wine cap sightings in the US by month (iNaturalist, research grade)" />
      </Section>
      <Section>
        <H2 id="how">How to Plant the Bed</H2>
        <Bullets>
          <li><B>1. Pick shade.</B> Under shrubs, along a north wall or between tall vegetables.</li>
          <li><B>2. Clear to bare soil,</B> so the fungus can reach the ground.</li>
          <li><B>3. Lay half the chips,</B> soaked, then crumble half the spawn on top.</li>
          <li><B>4. Repeat,</B> and finish with an inch or two of chips or straw.</li>
          <li><B>5. Water like a garden,</B> about an inch a week. Damp, never soggy.</li>
          <li><B>6. Feed it.</B> Add fresh chips each spring.</li>
        </Bullets>
        <P>In a <A href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12917568/">Chinese greenhouse trial</A>, orchard prunings mixed with rice straw and husk gave 4.6 to 5.4 kg per square meter, or about 1 lb per square foot. An outdoor chip bed will usually give less. No yard? Try <To slug="/mushroom-logs">mushroom logs</To> or the <A href="/mushroom-grow-kits">indoor grow kits</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><A href="https://smallfarms.cornell.edu/resources/outdoor-production/">Cornell Small Farms, outdoor production</A></li>
          <li><A href="https://fieldforest.net/blog/how-to-plant-a-wine-cap-mushroom-bed-in-fall-for-a-spring-harvest/">Field and Forest, straw bed with a 32 lb bale</A></li>
          <li><A href="https://projects.sare.org/project-reports/fnc20-1208/">SARE project FNC20-1208, vegetables grown with wine cap</A></li>
          <li><A href="https://www.inaturalist.org/taxa/119151">iNaturalist, <i>Stropharia rugosoannulata</i></A></li>
        </Bullets>
        <P>Read {longDate(CHECKED)}. Several of these sources sell spawn. Fedco and Johnny&apos;s do not print the bag weight on the pages we read, so we show bags for them. Sightings also follow where people look.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Check Every Mushroom in the Bed</H2><P>Wild mushrooms move into chip beds too, and some are poisonous. A bed is not proof of identity. Compare each harvest with our <A href="/wine-cap-mushroom">wine cap identification guide</A>, take a spore print, and see what else <A href="/mushrooms-growing-in-mulch">grows in mulch</A>. If anything does not match, do not eat it.</P></Section>
    </ToolShell>
  )
}
