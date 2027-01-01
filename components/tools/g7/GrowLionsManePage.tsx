import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhLionTimeline from './GhLionTimeline'
import To from '@/components/tools/g5/To'
import { GROW } from '@/components/tools/g5/grow'
import { LM, method } from './GhLionData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = LM.read
const kit = method('kit').steps; const diy = method('diy').steps; const trial = method('trial').steps; const log = method('log').steps
const g = LM.grow; const y = LM.yield
const keys = Object.keys(LM.src); const kinds = (kind: string) => keys.filter((k) => LM.src[k].kind === kind)
const fruit = LM.params.filter((p) => p.stage === 'Fruiting')
const tf = fruit.flatMap((p) => (p.tf ? [p.tf] : [])); const rh = fruit.flatMap((p) => (p.rhv ? [p.rhv] : []))
const tLo = Math.min(...tf.map((t) => t[0])); const tHi = Math.max(...tf.map((t) => t[1])); const hLo = Math.min(...rh.map((h) => h[0])); const hHi = Math.max(...rh.map((h) => h[1]))
const chart = GROW.find((x) => x.n === "Lion's mane") ?? GROW[0]
const runLo = Math.min(...LM.atila.map((a) => a.run)); const runHi = Math.max(...LM.atila.map((a) => a.run))
const pct = (gKg: number) => Math.round(gKg / 10)
const lb5 = (gKg: number) => ((5 * gKg) / 1000).toFixed(2)
const weeks = (d: number) => Math.round(d / 7)
const S = ({ k }: { k: string }) => <A href={LM.src[k].u}>{LM.src[k].n}</A>
const list = (ks: string[]) => ks.map((k, i) => (<span key={k}>{i ? '; ' : ''}<S k={k} /></span>))

const DESC = `How to grow lion's mane with dates: a ready block pins ${kit[1].lo} to ${kit[1].hi} days after cutting and is picked ${g.lo} to ${g.hi} days later. Timeline calculator from ${keys.length} sources.`
const faq: Faq[] = [
  { q: "How long does lion's mane take to grow?", a: `From a ready block, ${kit[2].lo} to ${kit[2].hi} days to the first harvest: pins show ${kit[1].lo} to ${kit[1].hi} days after you cut the bag and need ${g.lo} to ${g.hi} more days. A block you make from grain spawn needs ${weeks(diy[0].lo)} to ${weeks(diy[0].hi)} weeks of incubation first, or ${trial[0].lo} to ${trial[0].hi} days at the 3% spawn rate of one trial. Logs take ${log[1].lo / 12} to ${log[1].hi / 12} years.` },
  { q: "How long does lion's mane take to colonize a bag?", a: `Field and Forest allows ${weeks(diy[0].lo)} to ${weeks(diy[0].hi)} weeks at 68 to 72°F for its pellet blocks and asks for 20 days before you open them. In a trial with 3% grain spawn, 1 kg bags took ${runLo} to ${runHi} days. Lion's mane mycelium is light and wispy, so a finished bag can look half done.` },
  { q: "What temperature does lion's mane need to fruit?", a: `A cool room. Every fruiting figure in our sources lies between ${tLo} and ${tHi}°F, and two supplier sheets print 55 to 70°F. The spawn run is warmer, 68 to 72°F on the supplier sheet and 77°F in two trials.` },
  { q: "How many times will a lion's mane block fruit?", a: 'Field and Forest says 4 to 6 fruitings are typical, with 2 to 3 weeks of rest between them, and guarantees only the first. North Spore mentions up to four and Mycoboutique up to three. Later crops are usually smaller.' },
  { q: "When is lion's mane ready to harvest?", a: `When the spines are about 1/4 inch long and the mushroom is still white. Johnny's Selected Seeds gives 1/4 to 1/2 inch and says to pick before the teeth start to yellow. That point comes ${g.lo} to ${g.hi} days after the first pins.` },
  { q: "Why is my lion's mane long and stringy?", a: "It needs more fresh air. North Spore's sheet says lion's mane that looks stringy or strange usually needs more air, and Field and Forest says mushrooms can come out malformed from excess CO2. Open the tent more often or add holes." },
  { q: "How much does a lion's mane block yield?", a: `In the one trial that weighed two flushes, 1 kg of wet substrate gave ${y.gKgLo} to ${y.gKgHi} g of fresh mushrooms. For a 5 lb block that is ${lb5(y.gKgLo)} to ${lb5(y.gKgHi)} lb. One supplier says a bag can reach one third of its own weight.` },
]
export const growLionsManeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrowLionsManePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: "How to Grow Lion's Mane", faq, dataset: { name: "Lion's mane growing timeline by stage and source", description: `Days to full colonization, first pins, first harvest and later flushes for lion's mane (Hericium erinaceus) on ready blocks, home-made blocks and logs, with fruiting conditions and yield per block, from ${keys.length} supplier sheets, extension texts and published trials.`, variables: ['Growing method', 'Days to full colonization', 'Days to first pins', 'Days to first harvest', 'Fruiting temperature', 'Humidity', 'Fresh yield per block', 'Biological efficiency', 'Source'], keywords: ["how to grow lion's mane", "grow lion's mane mushroom", "lion's mane growing time", "lion's mane fruiting conditions"] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: "Lion's mane timeline calculator", url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Grow Lion's Mane" badges={['Timeline Calculator', `${keys.length} sources`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>To grow lion&apos;s mane, cut small X-shaped slits in a colonized sawdust block, keep it at {chart.t[0]} to {chart.t[1]}°F in humid, fresh air, and pick the first mushrooms {kit[2].lo} to {kit[2].hi} days later: pins show after {kit[1].lo} to {kit[1].hi} days and need {g.lo} to {g.hi} more days to fill out.</B> A block you make from grain spawn needs {weeks(diy[0].lo)} to {weeks(trial[0].hi)} weeks to turn white first, and a log takes {log[1].lo / 12} to {log[1].hi / 12} years. Pick your method and start date to get the dates for each stage, each one tied to a named source.</P>
      <GhLionTimeline />
      <Takeaways>
        <li><B>Ready block:</B> pins in {kit[1].lo} to {kit[1].hi} days (Field and Forest), harvest {g.lo} to {g.hi} days after the pins (North Spore).</li>
        <li><B>From grain spawn:</B> {weeks(diy[0].lo)} to {weeks(diy[0].hi)} weeks of incubation at 68 to 72°F for a pellet block, {runLo} to {runHi} days in a trial with 3% spawn.</li>
        <li><B>Fruiting room:</B> {tLo} to {tHi}°F across every source, humidity from {hLo} to {hHi}%, and light for 8 to 12 hours a day.</li>
        <li><B>Yield:</B> {y.gKgLo} to {y.gKgHi} g of fresh mushrooms per kg of wet block over two flushes in one trial. Plain oak sawdust gave {y.oakG} g.</li>
        <li><B>Logs:</B> first mushrooms after {log[1].lo / 12} to {log[1].hi / 12} years. Cornell&apos;s totems peaked in their third and fourth seasons.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="stages">How Long Does Lion&apos;s Mane Take to Grow? {LM.stages.length} Sources Side by Side</H2>
        <P><B>From a ready block, {kit[2].lo} to {kit[2].hi} days to the first harvest. From grain spawn, {weeks(diy[2].lo)} to {weeks(diy[2].hi)} weeks.</B> The table shows what each supplier sheet and trial prints for blocks and bottles. &quot;Not given&quot; means the source is silent on that stage.</P>
        <Table head={['Source', 'Setup', 'Full colonization', 'First pins', 'First harvest', 'Next flush']}>{LM.stages.map((r) => (
          <Row key={r.src}><td className={td} style={{ minWidth: 150 }}><S k={r.src} /></td><td className={td} style={{ minWidth: 130 }}>{r.setup}</td><td className={td} style={{ minWidth: 120 }}>{r.col}</td><td className={td} style={{ minWidth: 120 }}>{r.pin}</td><td className={td} style={{ minWidth: 120 }}>{r.harvest}</td><td className={td} style={{ minWidth: 130 }}>{r.next}</td></Row>))}</Table>
        <P>Only one trial timed every stage. In it, the mushrooms were ready {g.trialLo} to {g.trialHi} days after the first pins, which fits the {g.lo} to {g.hi} days on North Spore&apos;s sheet. Its slowest mix needed {LM.atila[1].harvest} days from inoculation to harvest and its fastest {LM.atila[3].harvest}, so the recipe moves the date by more than two weeks.</P>
      </Section>
      <Section>
        <H2 id="conditions">What Temperature, Humidity and Air Does Lion&apos;s Mane Need?</H2>
        <P><B>A cool room: every fruiting temperature in our sources falls between {tLo} and {tHi}°F.</B> That matches the {chart.t[0]} to {chart.t[1]}°F in our <To slug="/mushroom-growing-temperature-chart">mushroom growing temperature chart</To>. Humidity is where the sources differ, from {hLo} to 75% in a Thai trial to 90 to {hHi}% in a Chinese one.</P>
        <Table head={['Stage', 'Source', 'Temperature', 'Humidity', 'Air and CO2', 'Light']}>{LM.params.map((r, i) => (
          <Row key={r.stage + r.src}><td className={td} style={strong}>{i === 0 || LM.params[i - 1].stage !== r.stage ? r.stage : ''}</td><td className={td} style={{ minWidth: 150 }}><S k={r.src} /></td><td className={td} style={{ minWidth: 110 }}>{r.temp}</td><td className={td} style={{ minWidth: 110 }}>{r.rh}</td><td className={td} style={{ minWidth: 110 }}>{r.air}</td><td className={td} style={{ minWidth: 110 }}>{r.light}</td></Row>))}</Table>
        <P>Three sources put a number on carbon dioxide: 0.03% (300 ppm) in one Chinese trial, below 1,000 ppm for most species in Cornell&apos;s guide, and below 1,200 ppm in the Turkish trial. Light matters more than it seems. In a 2026 trial, bags given 8 hours of blue light a day produced 192.7 g against 134.8 g in the dark, 43% more. To size a fan and humidifier for a tent, use the <To slug="/martha-tent">Martha tent calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="yield">How Much Lion&apos;s Mane Does One Block Give?</H2>
        <P><B>In the trial that weighed two flushes, 1 kg of wet substrate gave {y.gKgLo} to {y.gKgHi} g of fresh lion&apos;s mane, about {pct(y.gKgLo)} to {pct(y.gKgHi)}% of the block&apos;s weight.</B> Plain oak sawdust gave {y.oakG} g. Adding 20% grape pomace, the skins and seeds left after pressing grapes, more than doubled that.</P>
        <Table head={['Source', 'Substrate and size', 'Fresh mushrooms', 'Biological efficiency', 'Share of wet weight']}>{LM.trials.map((r) => (
          <Row key={r.src + r.on}><td className={td} style={{ minWidth: 150 }}><S k={r.src} /></td><td className={td} style={{ minWidth: 170 }}>{r.on}</td><td className={td} style={strong}>{r.grams}</td><td className={td}>{r.be}</td><td className={td}>{r.share === null ? 'Not given' : `${r.share}%`}</td></Row>))}</Table>
        <P>Biological efficiency is fresh mushrooms divided by the dry weight of the substrate, so it runs higher than the share of wet weight, which is our own division. The best figure we found is {y.bestBe}%, from a Chinese trial on a mix with 20% corn straw. Suppliers promise less detail: <S k="mbKit" /> says a bag can yield up to one third of its weight, and <S k="fwf" /> expects about 1 1/2 to 2 pounds from any of its kits.</P>
      </Section>
      <Section>
        <H2 id="steps">How Do You Fruit a Lion&apos;s Mane Block, Step by Step?</H2>
        <Bullets>
          <li><B>1. Cut small X&apos;s, not a big window.</B> Field and Forest cuts a 1 inch X into each of the four sides and two more into the bottom. True Leaf Market cuts two and keeps them at least 4 inches apart. Cornell says to fruit from the side, because a block opened at the top gathers water.</li>
          <li><B>2. Fold the loose bag under</B> and press the air out, so the plastic sits tight on the block.</li>
          <li><B>3. Mist near the cuts.</B> North Spore sprays at least once a day. True Leaf Market mists 1 to 3 times a day and only lightly on the mushroom, which soaks up water.</li>
          <li><B>4. Give light and air.</B> Indirect light for 8 to 12 hours, and a tent you open often.</li>
          <li><B>5. Pick at 1/4 inch spines.</B> Twist and pull the whole ball off. Johnny&apos;s allows up to 1/2 inch, before the teeth yellow.</li>
          <li><B>6. Chill it.</B> Cornell stores harvested mushrooms at 34 to 37°F for about 7 days and notes that lion&apos;s mane keeps less well than shiitake.</li>
          <li><B>7. Rest the block</B> for 2 to 3 weeks in the same room. Field and Forest says it then fruits again without any new step.</li>
        </Bullets>
        <P>No block yet? Our guide to the <A href="/lions-mane-mushroom-grow-kit">lion&apos;s mane mushroom grow kit</A> compares ready ones. After the harvest, <To slug="/how-to-cook-lions-mane">how to cook lion&apos;s mane</To> has pan times and shrink.</P>
      </Section>
      <Section>
        <H2 id="trouble">Why Is My Lion&apos;s Mane Stringy or Turning Yellow?</H2>
        <Table head={['What you see', 'What the source says', 'Source']}>{[
          ['Long, stringy or odd shapes', 'It needs more air. Too much CO2 gives malformed mushrooms.', ['nsKit', 'ffReady']],
          ['Dry surface that turns yellow', 'Too dry. Raise the humidity or mist more, or the mushrooms may stop growing and abort.', ['ffReady']],
          ['A white lump under the plastic before you open it', 'Normal for lion\'s mane and a sign the block is ready. Cut the X over it.', ['fwf', 'tlKit']],
          ['Thin, wispy mycelium that looks unfinished', 'Normal. Lion\'s mane mycelium is light and wispy.', ['ffDiy']],
          ['Green patches on an old block', 'Green mold. An exhausted block may succumb to it and stop fruiting.', ['ffReady']],
        ].map((r) => (<Row key={r[0] as string}><td className={td} style={{ ...strong, minWidth: 150 }}>{r[0] as string}</td><td className={td} style={{ minWidth: 200 }}>{r[1] as string}</td><td className={td} style={{ minWidth: 150 }}>{list(r[2] as string[])}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="logs">How Long Does Lion&apos;s Mane Take on Logs?</H2>
        <P><B>{log[1].lo / 12} to {log[1].hi / 12} years to the first mushrooms, then about one crop each fall.</B> Logs are slower than blocks and simpler: Cornell notes that a totem takes only a saw and a bag of spawn.</P>
        <Table head={['Source', 'First mushrooms', 'What else it says']}>{LM.logs.map((r) => (
          <Row key={r.src}><td className={td} style={{ minWidth: 150 }}><S k={r.src} /></td><td className={td} style={{ ...strong, minWidth: 130 }}>{r.first}</td><td className={td} style={{ minWidth: 220 }}>{r.detail}</td></Row>))}</Table>
        <P>Field and Forest lists beech, birch, sugar maple, red maple, hackberry and mulberry for lion&apos;s mane and drills roughly 80 holes per log. For hole counts, plugs and tree ratings use the <To slug="/mushroom-logs">mushroom log calculator</To>. Quicker kinds on wood are covered in <To slug="/how-to-grow-shiitake">how to grow shiitake</To> and <To slug="/how-to-grow-oyster-mushrooms">how to grow oyster mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Supplier sheets:</B> {list(kinds('Supplier'))}.</li>
          <li><B>Extension and university:</B> {list(kinds('Extension'))}.</li>
          <li><B>Published trials:</B> {list(kinds('Trial'))}.</li>
          <li><B>Read:</B> {longDate(CHECKED)}. Ranges are quoted as printed. Fahrenheit values for the trials are our conversion.</li>
          <li><B>Added ranges.</B> No supplier times the whole chain, so the calculator adds one source&apos;s pin range to another&apos;s pin-to-harvest range. Each line under the result names both.</li>
          <li><B>Trials are not kitchens.</B> They ran in controlled rooms in Turkey, China, Thailand and Mexico with their own strains. Supplier sheets describe that supplier&apos;s blocks.</li>
          <li><B>Cornell&apos;s log trial</B> grew one lion&apos;s mane strain and three strains of its cousin Hericium americanum, and found no significant yield difference among them.</li>
          <li><B>Not found:</B> a day count from pins to harvest on logs, and a measured CO2 level for the pin stage alone.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Eat only what matches the mushroom you planted.</B> A block or log outdoors can pick up other fungi. <A href="/hericium-erinaceus-lions-mane-mushroom">Lion&apos;s mane</A> is a white ball of hanging spines with no cap and no gills. If something else appears, do not taste it: get a first name from the <A href="/">free mushroom identifier</A> and ask a local club to confirm.</P>
    </ToolShell>
  )
}
