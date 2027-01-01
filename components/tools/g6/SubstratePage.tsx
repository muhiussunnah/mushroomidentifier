import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SubstrateFinder from './SubstrateFinder'
import WaterCalc from './WaterCalc'
import To from '@/components/tools/g5/To'
import { MATS, SPECIES, TRIALS, maxWet } from './substrate'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const DESC = `Mushroom substrate finder: ${TRIALS} published results for ${SPECIES.length} edible mushrooms, whether to pasteurize or sterilize, and a water calculator for straw, sawdust and coffee.`
const wet = (lo: number, hi: number) => { const a = Math.round(maxWet(lo) * 100); const b = Math.round(maxWet(hi) * 100); return a === b ? `${a}%` : `${a} to ${b}%` }
const HEAT: [string, string, string, string][] = [
  ['Hot water, plain straw', '160 to 165°F for 40 to 50 minutes', 'Field and Forest', 'https://fieldforest.net/how-to-grow-oyster-mushrooms-on-straw/'],
  ['Hot water, chopped straw', '160°F for 1 to 2 hours', 'University of California', 'https://ucanr.edu/sites/default/files/2011-06/111961.pdf'],
  ['Cold lime soak, straw', '12 g hydrated lime per gallon, 18 to 20 hours', 'Field and Forest', 'https://fieldforest.net/how-to-grow-oyster-mushrooms-on-straw/'],
  ['Cold lime soak, larger batch', '5 lb hydrated lime in 80 gallons for 50 lb straw, overnight', 'Cornell Small Farms', 'https://smallfarms.cornell.edu/2025/04/the-science-of-diy-mushroom-substrates/'],
  ['Pressure cook, sawdust with bran', '15 PSI (250°F) for 90 minutes or more', 'University of California', 'https://ucanr.edu/sites/default/files/2011-06/111961.pdf'],
  ['Pressure cook, 50% soy hulls', '15 PSI for 2.5 hours', 'GroCycle', 'https://grocycle.com/what-is-masters-mix/'],
]
const faq: Faq[] = [
  { q: 'What is the best substrate for mushrooms?', a: "It depends on the mushroom. Plain wheat straw gave oyster mushrooms 105% biological efficiency in one trial. Shiitake, lion's mane, king oyster and maitake want hardwood sawdust with bran. Button mushrooms need compost." },
  { q: 'What does biological efficiency mean?', a: 'It is the weight of fresh mushrooms divided by the dry weight of the substrate. At 100%, one pound of dry straw gives one pound of fresh mushrooms. It can pass 100% because fresh mushrooms are mostly water.' },
  { q: 'Do I have to sterilize the substrate?', a: 'Not for plain straw, which only needs hot water or a lime soak. Sterilize sawdust once you add bran, hulls or meal, because the added food also feeds mold. Outdoor wood chip beds need no heat at all.' },
  { q: 'Can I grow mushrooms on coffee grounds?', a: 'Yes, as part of a mix. Cornell says to use the grounds the day they are brewed and blend them with 50% sawdust. In a trial, a blend with 66% coffee grounds never fruited, while one with 17% did as well as straw.' },
  { q: 'Can I grow mushrooms on cardboard?', a: 'Cornell lists cardboard among the things oyster mushrooms will grow on. The one trial with a yield figure that we found, from Indonesia in 2021, mixed used cardboard with 20% rice bran and reached a biological efficiency of 40.2%, against 63.8% for its sawdust control. Treat plain cardboard as a cheap experiment and not a crop.' },
  { q: 'How wet should mushroom substrate be?', a: 'About 60 to 65% water by weight for most mixes. Squeeze a handful as hard as you can: a drop or two is right, a stream is too wet, and nothing at all with a crumbly feel is too dry.' },
]
export const substrateMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function SubstratePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Substrate', faq, dataset: { name: 'Published yields by mushroom substrate', description: 'Biological efficiency of substrates for nine cultivated edible mushrooms, with treatment and source, plus water held by common substrate materials.', variables: ['Mushroom', 'Substrate', 'Biological efficiency', 'Treatment', 'Water held per pound'], keywords: ['mushroom substrate', 'biological efficiency', 'oyster mushroom substrate'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Substrate" badges={['Substrate Finder', `${TRIALS} published results`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mushroom substrate is the material the fungus eats and grows through. For oyster mushrooms the best tested one is also the simplest: plain wheat straw, with 105 lb of mushrooms per 100 lb of dry straw in one trial.</B> Wood lovers such as shiitake and lion&apos;s mane want hardwood sawdust with bran. Pick your mushroom to see what growers and labs got.</P>
      <SubstrateFinder />
      <Takeaways>
        <li><B>Oyster:</B> pasteurized straw. No pressure cooker needed.</li>
        <li><B>Shiitake, lion&apos;s mane, king oyster, maitake:</B> sterilized hardwood sawdust plus about 20% bran.</li>
        <li><B>Button:</B> compost only. <B>Wine cap:</B> raw wood chips or straw outdoors.</li>
        <li><B>Water:</B> aim for 60 to 65%. Hardwood sawdust tops out near 64%, so it is easy to overdo.</li>
        <li><B>Sawdust alone is poor food:</B> oak by itself gave oysters 12%, against 37% with cottonseed hulls.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="water">How Much Water Does Substrate Need?</H2>
        <P><B>Ten pounds of dry straw needs about 1.9 gallons of water to reach 65%.</B> Hardwood sawdust holds far less water than straw, so the same recipe would leave a puddle in the bag.</P>
        <WaterCalc />
        <Table head={['Material', 'Water held per lb', 'Wettest it gets', 'Source']}>{MATS.map((m) => (<Row key={m.k}><td className={td} style={strong}>{m.n}</td><td className={td}>{m.lo === m.hi ? `${m.lo} lb` : `${m.lo} to ${m.hi} lb`}</td><td className={td}>{wet(m.lo, m.hi)}</td><td className={td}>{m.src}</td></Row>))}</Table>
        <P>These figures come from animal bedding tests, which measure the same thing: how much water a dry material keeps after draining. We worked out the last column for material that starts at 10% moisture. Used coffee grounds are the odd one out. <A href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6383743/">One study</A> puts them at 50 to 85% water straight from the machine, so they often need drying, not wetting.</P>
      </Section>
      <Section>
        <H2 id="squeeze">What Is the Squeeze Test?</H2>
        <P><B>Take a handful, squeeze as hard as you can, and count the drops. One or two drops means the substrate is at field capacity, the most water it can hold without dripping.</B></P>
        <Bullets>
          <li><B>A stream:</B> too wet. Water fills the air gaps, and sour bacteria take over. Drain longer or add dry material.</li>
          <li><B>One or two drops:</B> right.</li>
          <li><B>No drops, falls apart:</B> too dry. Add water a cup at a time and wait ten minutes.</li>
        </Bullets>
        <P>Test your own material the way the Ontario farm ministry does: weigh it dry in a mesh bag, soak it, let it drain, and weigh it again. Water gained divided by dry weight is its number.</P>
      </Section>
      <Section>
        <H2 id="heat">Pasteurize or Sterilize?</H2>
        <P><B>Pasteurize poor, plain materials. Sterilize rich ones.</B> Straw holds little nitrogen, so killing most of the mold is enough. Bran and hulls feed everything, so nothing may survive.</P>
        <Table head={['Method', 'Time and heat', 'Who says so']}>{HEAT.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}><A href={r[3]}>{r[2]}</A></td></Row>))}</Table>
        <P>Hydrated lime burns skin, eyes and lungs. Wear gloves, goggles and a dust mask. For the rich sawdust route, use the <To slug="/masters-mix">masters mix calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="table">All {TRIALS} Results in One Table</H2>
        <P><B>The blend can matter as much as the species.</B> King oyster ran from 17 to 74% across two trials.</P>
        <Table head={['Mushroom', 'Substrate', 'Yield (BE)', 'Treated', 'Source']}>{SPECIES.flatMap((s) => s.trials.map((t) => (<Row key={s.k + t.s}><td className={td} style={strong}>{s.n}</td><td className={td}>{t.s}</td><td className={td}>{t.be}%</td><td className={td}>{t.t}</td><td className={td}><A href={t.u}>{t.src}</A></td></Row>)))}</Table>
        <P>Growing outdoors instead? See <To slug="/mushroom-logs">mushroom logs</To> or the <To slug="/wine-cap-mushroom-spawn">wine cap bed calculator</To>. To make the starter yourself, use the <To slug="/grain-spawn">grain spawn calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><A href="https://www.ontario.ca/page/alternative-bedding-materials-livestock">Ontario farm ministry, absorbency of bedding materials</A></li>
          <li><A href="https://extension.rutgers.edu/fs537">Rutgers Cooperative Extension FS537, absorption table</A></li>
          <li><A href="https://smallfarms.cornell.edu/resources/methods-of-commercial-mushroom-cultivation-in-the-northeastern-united-states/2-seven-stages-of-cultivation/">Cornell Small Farms, seven stages of cultivation</A></li>
        </Bullets>
        <P>Read {longDate(CHECKED)}. Every yield links to its own trial in the table. These are controlled tests, often of one or two harvests, so a first home bag usually gives less. The bedding tables group paper and cardboard, and none of them gives cardboard its own figure.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
