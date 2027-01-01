import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhShiitakeCalc from './GhShiitakeCalc'
import To from '@/components/tools/g5/To'
import { GROW } from '@/components/tools/g5/grow'
import { SH } from './GhShiitakeData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = SH.read
const L = SH.log; const K = SH.block
const one = (v: number) => (Math.round(v * 10) / 10).toLocaleString('en-US')
const src = (k: string) => SH.src[k]
const ready = GROW.find((g) => g.n === 'Shiitake')?.d ?? '11 to 14'
const blockShare: [number, number] = [Math.round((K.lbLo / K.w) * 100), Math.round((K.lbHi / K.w) * 100)]
const DESC = `How to grow shiitake on logs or sawdust blocks: a log gives ${L.lifeLo} to ${L.lifeHi} lb over its life, a 5 lb block ${K.firstLo} to ${K.firstHi} lb in its first flush. Yield calculator with sources.`
const COMPARE: [string, string, string][] = [
  ['First harvest', 'About 1 year. The guides say 6 to 18 months', `About ${K.trialWeeks} weeks from inoculation, or ${ready} days from a bought block that is ready to fruit`],
  ['How long it keeps going', '3 to 4 years, two or three soaks a year', 'Two or three flushes, then the block is spent'],
  ['Yield of one unit', `${L.lifeLo} to ${L.lifeHi} lb a log over its life`, `${one(K.lbLo)} to ${one(K.lbHi)} lb per 5 lb block, all flushes`],
  ['Share of its own weight', `${L.kyShare}% of a ${L.kyLog} lb log over four years (Kentucky)`, `${blockShare[0]} to ${blockShare[1]}% of a 5 lb block in about three months`],
  ['What you need', 'Fresh hardwood, a drill, wax, shade and a soak tank', 'A steamer or pressure cooker, filter bags and a clean place to inoculate'],
  ['Where it fruits', 'Outdoors in shade, in the warm months', 'Indoors all year, in a humid room or tent'],
]
const faq: Faq[] = [
  { q: 'How long does it take to grow shiitake?', a: `On logs, about a year: extension guides give 6 to 18 months from inoculation to the first mushrooms, and thick logs can need 18 to 24 months. On sawdust blocks, about ${K.trialWeeks} weeks: a SARE-funded trial incubated blocks for 8 weeks and picked over the next 2. A bought block that is ready to fruit takes ${ready} days.` },
  { q: 'How many pounds of shiitake does one log produce?', a: `Plan on ${L.flushLo} to ${L.flushHi} lb per soak and ${L.lifeLo} to 4 lb over five years, the figures in the Cornell and University of Vermont guide. Other guides run higher: ${L.vt.perLog} lb in a Virginia budget, 4 to 5 lb for a good log at Cornell, and ${L.lifeHi} lb in a Kentucky workbook.` },
  { q: 'How long do shiitake logs last?', a: 'Three to four years of fruiting in the Cornell, Vermont and New Hampshire guides, and 2 to 3 years in the Mississippi State and Alabama guides. Thicker logs last longer. A grower quoted in the Cornell guide had unsoaked logs that fruited once a year for eight years.' },
  { q: 'How long do you soak shiitake logs?', a: 'Twenty-four hours in cold water is the standard in the Cornell and Vermont, Virginia and Fungi Ally guides. Mississippi State says 12 to 24 hours and Kentucky 8 to 24. Ohio State says overnight in warm months and 36 to 48 hours in cooler months.' },
  { q: 'Is it better to grow shiitake on logs or sawdust?', a: `Logs are cheaper to start and fruit for years, but you wait about a year and each log gives ${L.lifeLo} to ${L.lifeHi} lb in total. Blocks fruit in about ${K.trialWeeks} weeks and can run indoors all year, but they need sterilized sawdust and are spent after two or three flushes.` },
  { q: 'What is the best sawdust mix for shiitake blocks?', a: `Hardwood sawdust with about 20% wheat bran. Fungi Ally used 79% sawdust, 20% wheat bran and 1% gypsum by dry weight. In a 2024 trial, oak sawdust with bran reached 59.7% biological efficiency, an oak and eucalyptus blend ${K.lebHi}%, and maple sawdust ${K.lebLo}%.` },
  { q: 'Can you grow shiitake indoors?', a: 'Yes, on sawdust blocks. The SARE trial fruited its blocks in a room held at 55 to 70°F, about 85% humidity and 600 to 900 ppm of carbon dioxide. Logs are normally kept outdoors under shade.' },
]
export const growShiitakeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrowShiitakePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How to Grow Shiitake', faq, dataset: { name: 'Shiitake yield on logs and on sawdust blocks', description: `Pounds of shiitake per log in ${SH.logs.length} extension guides, soak and rest times for forced fruiting, and yield and biological efficiency of sawdust blocks in ${SH.blocks.length} trials.`, variables: ['Guide or trial', 'Months or weeks to first harvest', 'Pounds per soak', 'Pounds per log over its life', 'Soak hours', 'Rest weeks', 'Biological efficiency'], keywords: ['how to grow shiitake', 'shiitake log yield', 'shiitake sawdust block yield', 'grow shiitake'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Shiitake yield calculator for logs and sawdust blocks', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Grow Shiitake" badges={['Yield Calculator', `${SH.logs.length} guides, ${SH.blocks.length} block trials`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Shiitake is grown two ways: on fresh hardwood logs, which start fruiting after about a year and give {L.lifeLo} to {L.lifeHi} pounds each over their life, or on sawdust blocks, which fruit about {K.trialWeeks} weeks after inoculation and gave {K.firstLo} to {K.firstHi} pounds per 5 lb block in the first flush of a SARE trial.</B> Enter your logs or blocks to see the range for your setup.</P>
      <GhShiitakeCalc />
      <Takeaways>
        <li><B>Logs, first mushrooms:</B> about 1 year. The guides give 6 to 18 months.</li>
        <li><B>Logs, per soak:</B> {L.flushLo} to {L.flushHi} lb a log, with two soaks a season as the goal (Cornell and Vermont).</li>
        <li><B>Logs, lifetime:</B> {L.lifeLo} to 4 lb over five years in the Cornell and Vermont guide, {L.lifeHi} lb from a {L.kyLog} lb log in Kentucky, which is {L.kyShare}% of its starting weight.</li>
        <li><B>Blocks, timing:</B> 8 weeks of incubation and 2 weeks of fruiting in the SARE trial.</li>
        <li><B>Blocks, yield:</B> {K.beLo} to {K.beHi}% of the dry weight in three published trials, over two or three flushes.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="logs">Shiitake on Logs: What {SH.logs.length} Guides Say</H2>
        <P><B>The guides agree on the wait, about a year, and disagree on the harvest by a factor of two.</B> Each line shows the figures one guide prints. Cells marked with a star are our arithmetic on that guide&apos;s own table.</P>
        <Table head={['Guide', 'First mushrooms', 'Per soak', 'Per log a year', 'Keeps fruiting', 'Over its life']}>{SH.logs.map((r) => (
          <Row key={r.k}><td className={td} style={{ minWidth: 140 }}><A href={src(r.k).u}>{r.g}</A></td><td className={td} style={{ minWidth: 130 }}>{r.first}</td><td className={td}>{r.flush}</td><td className={td} style={{ minWidth: 150 }}>{r.year}{r.yearCalc ? ' *' : ''}</td><td className={td}>{r.life}</td><td className={td} style={strong}>{r.total}{r.totalCalc ? ' *' : ''}</td></Row>))}</Table>
        <P>The Virginia line comes from a 500-log budget: {L.vt.lb[0]}, {L.vt.lb[1].toLocaleString('en-US')}, {L.vt.lb[2]} and {L.vt.lb[3]} lb in years 1 to 4, or {L.vt.total.toLocaleString('en-US')} lb in all. Drilling, plugs and tree choice are on the <To slug="/mushroom-logs">mushroom logs calculator</To>, so they are not repeated here.</P>
      </Section>
      <Section>
        <H2 id="per-year">How Many Pounds Does a Shiitake Log Give per Year?</H2>
        <P><B>Half a pound to 1 pound in the Cornell and Vermont guide: {L.flushLo} to {L.flushHi} lb per soak, with two soaks a season.</B> Production peaks in the second and third years, the guide says. Real records in the same guide sit at the low end. One commercial farm with more than 2,000 logs averaged {L.farm.join(', ')} lb per fruited log over five seasons.</P>
        <P>Beginning farmers in the Cornell study did better, about 1 lb per log in the study&apos;s second year, and <A href={src('cornellout').u}>Cornell Small Farms</A> plans on 1,040 lb a year from 1,000 logs. Kentucky&apos;s workbook assumes {L.flushKy} lb per soak and three soaks a year, and its table shows {L.kyYears.join(', ')} lb per log in years 2, 3 and 4.</P>
        <P>Strain moves the number as much as care does. In the <A href={src('booklet').u}>Fungi Ally trial</A>, one strain gave about 2/3 lb per flush and the next best about 1/3 lb.</P>
      </Section>
      <Section>
        <H2 id="soak">How Do You Force a Shiitake Log to Fruit?</H2>
        <P><B>Soak the log in cold water for 24 hours. Mushrooms follow within 7 to 14 days, and the log then needs 6 to 8 weeks of rest.</B> Wait until nights average above 50°F, the Cornell and Vermont guide says. It also warns that the more often a log is soaked, the shorter its life is likely to be.</P>
        <Table head={['Guide', 'Soak', 'Mushrooms ready', 'Rest before the next soak', 'Soaks']}>{SH.soak.map((r) => (
          <Row key={r.k}><td className={td} style={{ minWidth: 140 }}><A href={src(r.k).u}>{r.g}</A></td><td className={td} style={strong}>{r.soak}</td><td className={td}>{r.pick}</td><td className={td}>{r.rest}</td><td className={td}>{r.times}</td></Row>))}</Table>
        <P>For a steady weekly harvest, the guide splits the logs into seven groups and soaks one group a week, so each group rests seven weeks. Kentucky divides its logs into nine groups for the same reason: one week fruiting, eight weeks resting.</P>
      </Section>
      <Section>
        <H2 id="blocks">Shiitake on Sawdust Blocks: Weeks and Yield</H2>
        <P><B>A block fruits about {K.trialWeeks} weeks after inoculation and turns {K.beLo} to {K.beHi}% of its dry weight into mushrooms over two or three flushes.</B> Biological efficiency here means fresh mushrooms divided by the dry weight of the mix, times 100. All three papers use that definition.</P>
        <Table head={['Trial', 'Mix and block', 'Timing', 'Yield', 'Efficiency', 'Flushes']}>{SH.blocks.map((r) => (
          <Row key={r.k}><td className={td} style={{ minWidth: 130 }}><A href={src(r.k).u}>{r.w}</A></td><td className={td} style={{ minWidth: 150 }}>{r.mix}</td><td className={td} style={{ minWidth: 150 }}>{r.time}</td><td className={td}>{r.y}</td><td className={td} style={strong}>{r.be ? `${r.be}%` : 'Not measured'}</td><td className={td}>{r.fl}</td></Row>))}</Table>
        <Bullets>
          <li><B>Incubation:</B> {K.incLo} to {K.incHi} days for shiitake on sawdust, against 21 days for most other kinds, according to <A href={src('cornell7').u}>Cornell Small Farms</A>.</li>
          <li><B>Browning:</B> after the block is white, it needs another 4 to 5 weeks to turn bumpy and brown. Cornell says to leave it until 75% of the surface is brown.</li>
          <li><B>Next flush:</B> rest the block, then soak it. Alabama Extension says 3 to 4 weeks of rest and a 12 to 24 hour soak.</li>
          <li><B>Heat:</B> Fungi Ally gives two ways to treat the bags: 250°F for at least 2 hours under pressure, or steam near 208°F for about 16 hours.</li>
          <li><B>Longer runs pay:</B> a 1986 Penn State study compared spawn runs of 60, 90 and 120 days, and the longer runs gave the higher efficiency.</li>
        </Bullets>
        <P>Water and recipes for the mix are on the <To slug="/mushroom-substrate">mushroom substrate finder</To> and the <To slug="/masters-mix">masters mix calculator</To>. The Lebanese paper adds a caution from industry: large farms harvest {K.industryLo} to {K.industryHi}% of the dry weight, less than the best trial bags.</P>
      </Section>
      <Section>
        <H2 id="compare">Logs or Sawdust Blocks: Which Gives More Shiitake?</H2>
        <P><B>Per unit, a log gives more: {L.lifeLo} to {L.lifeHi} lb against {one(K.lbLo)} to {one(K.lbHi)} lb for a 5 lb block. Per month of waiting, the block wins by a wide margin.</B></P>
        <Table head={['', 'Logs', 'Sawdust blocks']}>{COMPARE.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>The block figure is computed: 5 lb of block at {Math.round(K.dryLo * 100)} to {Math.round(K.dryHi * 100)}% dry matter, times the efficiency range above. Not ready to mix your own? A <A href="/shiitake-mushroom-grow-kit">shiitake grow kit</A> is a finished block, and the <To slug="/mushroom-growing-temperature-chart">growing temperature chart</To> shows the room it wants. Selling the crop? See the <To slug="/shiitake-mushroom-price">shiitake price check</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Logs:</B> {['uvm', 'cornell4', 'cornellout', 'unh', 'uky', 'vt', 'msu', 'aces', 'osu'].map((k, i) => (<span key={k}>{i ? ', ' : ''}<A href={src(k).u}>{src(k).n}</A></span>))}.</li>
          <li><B>Blocks:</B> {['sare', 'booklet', 'cornell7', 'esp', 'leb', 'chn', 'royse'].map((k, i) => (<span key={k}>{i ? ', ' : ''}<A href={src(k).u}>{src(k).n}</A></span>))}.</li>
          <li><B>Read:</B> {longDate(CHECKED)}.</li>
          <li><B>Planning figures:</B> the log yields are what guides tell growers to expect, not measured averages, except the farm records and the SARE trial.</li>
          <li><B>Our arithmetic:</B> starred cells, the per-year range in the calculator (logs times soaks times pounds per soak) and the all-flush block range.</li>
          <li><B>Scaling:</B> first-flush yields were measured on 5 lb blocks. The calculator scales them by weight for other sizes, which is an assumption.</li>
          <li><B>Trials abroad:</B> the three efficiency papers come from teams in Brazil and Spain, Lebanon and China, each with its own strain and sawdust.</li>
          <li><B>Left out:</B> Penn State&apos;s guide to natural and synthetic logs, which we could not open. For the 1986 study we could read only the summary, which gives no figures.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Logs kept outdoors can pick up wild fungi, and not all of them are harmless.</B> The <A href="/galerina-marginata">deadly galerina</A> grows on wood. Pick only mushrooms that match shiitake in every feature, and if one looks different, get a first name from the <A href="/">free mushroom identifier</A> and have an expert confirm it before anyone eats it. Growing other kinds? See <To slug="/how-to-grow-oyster-mushrooms">how to grow oyster mushrooms</To> and <To slug="/how-to-grow-lions-mane">how to grow lion&apos;s mane</To>.</P>
    </ToolShell>
  )
}
