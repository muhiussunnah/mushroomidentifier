import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlGrowth from './GlGrowth'
import To from '@/components/tools/g5/To'
import { MY, mm, type Sp } from './GlMyceliumData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = MY.read
const OPENSTAX = 'https://openstax.org/books/biology-2e/pages/24-1-characteristics-of-fungi'
const OREGON = 'https://www.oregonencyclopedia.org/articles/humongous-fungus-armillaria-ostoyae/'
const sp = (k: string) => MY.species.find((s) => s.k === k) as Sp
const oy = sp('oyster').points
const fast = oy.reduce((a, b) => (b.hi > a.hi ? b : a)); const slow = oy.reduce((a, b) => (b.hi < a.hi ? b : a)); const mid = oy.find((p) => p.c === 22) ?? oy[3]
const all = MY.species.flatMap((s) => s.points); const lowest = Math.min(...all.map((p) => p.lo)); const highest = Math.max(...all.map((p) => p.hi))
const kinds = new Set(MY.species.map((s) => s.l.replace(' group', ''))).size
const big = MY.records[0]; const mich = MY.records[1]
const DESC = `Mycelium is the web of threads that forms the body of a fungus. Measured speeds for ${kinds} mushrooms: oyster moved ${fast.hi} mm a day at ${fast.c}°C and filled a bag in ${fast.full} days.`
const PARTS: [string, string, string, string][] = [
  ['Mycelium', 'A web of threads called hyphae', 'Finds food, digests it and stores energy', 'White fuzz or cords in wood, soil or a grow bag'],
  ['Mushroom', 'The fruit of the mycelium', 'Makes and releases spores', 'The cap and stem above the surface, for days'],
  ['Spores', 'Single cells with a tough coat', 'Travel and start new mycelium', 'Colored dust in a spore print'],
]
const faq: Faq[] = [
  { q: 'What is mycelium in simple words?', a: 'Mycelium is the main body of a fungus. It is a web of very thin threads, called hyphae, that spreads through wood, soil or compost and takes in food. A mushroom is only the fruit that this web sends up to spread spores.' },
  { q: 'What does mycelium look like?', a: 'To the eye it is white fuzz, a white sheet or thin white cords in rotting wood, mulch, compost or a grow bag. One thread is too thin to see without a microscope. One kit maker describes it to customers as the soft white substance on the block.' },
  { q: 'How fast does mycelium grow?', a: `In the studies on this page, between ${lowest} and ${highest} mm a day. Oyster mycelium in bags moved ${fast.hi} mm a day at ${fast.c}°C and ${slow.hi} mm a day at ${slow.c}°C. King oyster, shiitake and lion's mane cultures grew about 3 to 5 mm a day near 25°C.` },
  { q: 'What temperature does mycelium grow best at?', a: `It depends on the mushroom. Oyster was fastest at ${fast.c}°C (82°F), but the authors of that study chose 22°C (72°F) as the best all-round setting. King oyster cultures peaked at 25°C (77°F), and reishi grew almost four times faster at 30 to 34°C than at 20 to 25°C.` },
  { q: 'Is mycelium a plant root?', a: 'No. It looks like roots, but fungi are not plants. A standard biology textbook notes that fungi are more closely related to animals, cannot make food from light, and build their cell walls with chitin, the material in insect shells.' },
  { q: 'What is the largest mycelium in the world?', a: `A honey mushroom fungus, Armillaria ostoyae, in the Malheur National Forest in Oregon. A 2003 study mapped it at ${big.size.replace(' (', ', or ').replace(')', '')} and put its age at ${big.age}.` },
  { q: 'Can mycelium grow back from a small piece?', a: 'Yes. Fragments of hyphae can grow into new colonies. That is how growers work: they move a piece of living mycelium onto fresh grain or sawdust and let it spread.' },
]
export const myceliumMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MyceliumPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mycelium', faq, dataset: { name: 'Measured mycelium growth speed of cultivated mushrooms', description: 'Millimeters of mycelium growth a day for oyster, king oyster, shiitake, lion’s mane, reishi and button mushroom at stated temperatures, each from a published study.', variables: ['Mushroom', 'Growing medium', 'Temperature', 'Growth in mm a day', 'Days to fill a bag', 'Source'], keywords: ['mycelium', 'what is mycelium', 'mycelium growth rate', 'mycelium meaning'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mycelium growth calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mycelium" badges={['Growth Calculator', `${kinds} mushrooms measured`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mycelium is the body of a fungus: a web of fine threads, called hyphae, that spreads through soil, wood or compost, digests it and later sends up mushrooms.</B> In the studies we collected, the mycelium of cultivated mushrooms advanced {lowest} to {highest} mm a day, depending on the species and the temperature. Pick a mushroom to see how far it gets.</P>
      <GlGrowth />
      <Takeaways>
        <li><B>Oyster in a bag:</B> {fast.hi} mm a day at {fast.c}°C (82°F), bag full in {fast.full} days. At {slow.c}°C (59°F) it took {slow.full} days.</li>
        <li><B>Near 25°C (77°F):</B> king oyster {mm(sp('king').points[2])}, shiitake {mm(sp('shiitake').points[0])} and lion&apos;s mane {mm(sp('lion').points[0])} mm a day.</li>
        <li><B>Built from chitin and glucans,</B> the same chitin that is in insect shells.</li>
        <li><B>Largest known:</B> {big.size} in Oregon, {big.age} old.</li>
        <li><B>That giant is slow:</B> {MY.spread.ftLo} to {MY.spread.ftHi} feet a year, which works out to {MY.spread.mmDayLo} to {MY.spread.mmDayHi} mm a day.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="speed">How Fast Does Mycelium Grow?</H2>
        <P><B>Between {lowest} and {highest} mm a day in these studies, and most cultures near 25°C (77°F) managed 3 to 5 mm.</B> Each line is one published measurement at the temperature shown.</P>
        <Table head={['Mushroom', 'Grown on', 'Temperature', 'mm a day', 'Source']}>{MY.species.flatMap((s) => s.points.map((p, i) => (
          <Row key={s.k + i}><td className={td} style={{ minWidth: 130 }}>{i === 0 ? <><span style={strong}>{s.n}</span><br /><i className="text-xs">{s.l}</i></> : null}</td><td className={td} style={{ minWidth: 140 }}>{i === 0 ? s.on : ''}</td><td className={td} style={{ minWidth: 130 }}>{p.t}</td><td className={td} style={strong}>{mm(p)}{p.full ? <span className="block text-xs font-normal">bag full in {p.full} days</span> : null}</td><td className={td}>{i === 0 ? <A href={s.src[1]}>{s.src[0]}</A> : ''}</td></Row>)))}</Table>
        <P>Fastest is not the same as best. The oyster study picked 22°C (72°F) as the best setting overall, at {mid.hi} mm a day and {mid.full} days to fill the bag, after weighing the vigor of the mycelium and the later harvest. Bags kept at 15 to 25°C grew dense, robust mycelium, and vigor fell above 28°C. Do not compare rows too closely either: labs measure on different foods, and some report the radius of a colony while others report its width.</P>
      </Section>
      <Section>
        <H2 id="made">What Is Mycelium Made Of?</H2>
        <P><B>Long cells joined end to end into tubes, with walls of chitin and glucans.</B> Chitin is the same tough sugar chain found in the shells of insects. Cross walls with tiny holes let nutrients flow from cell to cell along each thread, according to the <A href={OPENSTAX}>OpenStax biology textbook</A>.</P>
        <P>Mycelium eats outside its body. It pushes enzymes into the wood or soil around it, then soaks up the small molecules through its huge surface. It stores energy as glycogen, as animals do, not as starch.</P>
      </Section>
      <Section>
        <H2 id="parts">Is Mycelium the Same as a Mushroom?</H2>
        <P><B>No. Mycelium is the whole living fungus, and a mushroom is the fruit it makes for a few days.</B> Spores are the third part of the story.</P>
        <Table head={['Part', 'What it is', 'Its job', 'How you see it']}>{PARTS.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}</Table>
        <P>The <To slug="/mushroom-life-cycle">mushroom life cycle diagram</To> shows how the three follow each other, with days for each stage. To see the spores, make a <A href="/spore-print">spore print</A>.</P>
      </Section>
      <Section>
        <H2 id="records">How Big and How Old Can Mycelium Get?</H2>
        <P><B>The largest one measured covers {big.size}.</B> Foresters took samples across a forest in eastern Oregon and found five separate honey mushroom fungi of about {MY.genets.slice(0, 4).join(', ')} and {MY.genets[4]} hectares. The two farthest samples of the largest were {big.span.split(' ')[0]} m apart, about 2.4 miles.</P>
        <Table head={['Fungus and place', 'Area', 'Extent', 'Estimated age', 'Source']}>{MY.records.map((r) => (<Row key={r.n}><td className={td} style={{ ...strong, minWidth: 150 }}>{r.n}</td><td className={td}>{r.size}</td><td className={td}>{r.span}</td><td className={td}>{r.age}</td><td className={td}><A href={r.src[1]}>{r.src[0]}</A></td></Row>))}</Table>
        <P>The age is an estimate: size divided by how fast the fungus spreads, which is why the range is so wide. The <A href={OREGON}>Oregon Encyclopedia</A> gives that spread as {MY.spread.ftLo} to {MY.spread.ftHi} feet a year and the weight as up to 35,000 tons. The Michigan fungus is a second species, mapped at {mich.size.toLowerCase()}. Both are tree parasites that fruit as <A href="/honey-mushroom-identification-guide">honey mushrooms</A>.</P>
      </Section>
      <Section>
        <H2 id="mold">Is White Fuzz in My Bag Mycelium or Mold?</H2>
        <P><B>Clean white growth with a fresh mushroom smell is usually mycelium.</B> Green, black, pink or orange color, gray wisps that race across the surface overnight, slime or a sour smell point to something else. Use the <To slug="/mycelium-or-mold">mycelium or mold checker</To> for the color you see. Green has its own page, <To slug="/trichoderma">trichoderma</To>, and so does <To slug="/cobweb-mold">cobweb mold</To>. Whether fungal threads really link trees is covered under <To slug="/mycelium-network">mycelium network</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Growth speeds:</B> {MY.species.map((s, i) => (<span key={s.k}>{i ? ', ' : ''}<A href={s.src[1]}>{s.src[0]}</A> ({s.n.toLowerCase()})</span>))}. Read {longDate(CHECKED)}.</li>
          <li><B>One study per line.</B> Strains differ, so treat each number as an example, not a rule. For the king oyster, shiitake and button rows we could read only the published summary.</li>
          <li><B>Reishi</B> comes from a 1986 study as quoted in the 2019 paper. The button mushroom summary gives no temperature.</li>
          <li><B>Left out:</B> enoki and wine cap. The one wine cap figure we found looked like a slip in units, so we did not use it.</li>
          <li><B>Records:</B> the two papers in the table, plus the <A href={OREGON}>Oregon Encyclopedia</A>. Acres are our conversion from hectares.</li>
          <li><B>Biology:</B> <A href={OPENSTAX}>OpenStax, Biology 2e, section 24.1</A>. The kit maker quoted in the questions below is <A href="https://farwestfungi.com/pages/mini-farm-frequently-asked-questions">Far West Fungi</A>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>White threads in mulch, a lawn or a log are normally a harmless decomposer at work.</B> See <A href="/mushrooms-growing-in-mulch">mushrooms growing in mulch</A> and <A href="/is-mushroom-decomposer">what decomposers do</A>. If a mushroom comes up and you want a name, start with the <A href="/">free mushroom identifier</A>, and have an expert confirm it before anyone eats it.</P>
    </ToolShell>
  )
}
