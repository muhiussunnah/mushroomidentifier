import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GrainCalc from './GrainCalc'
import To from '@/components/tools/g5/To'
import { GRAINS, G_SRC, density } from './grain'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const DESC = 'Grain spawn calculator: six quart jars take about 2.3 lb of dry rye. Get the water, gypsum and number of bags it will start, plus eight sterilizing times compared.'
const STER: [string, string, string, string, string][] = [
  ['University of Florida', 'Millet, wheat, sorghum or rye', '30 minutes at 15 PSI', 'Soak about 12 hours first', G_SRC.uf],
  ['Penn State spawn lab, small flask', 'Rye, 50 ml in 250 ml', '35 minutes at 250°F', 'Water goes in the flask, no soak', G_SRC.psu],
  ['Penn State spawn lab, 1 liter flask', 'Rye, 250 ml in 1 liter', '45 minutes at 250°F', '220 ml water, lime and gypsum', G_SRC.psu],
  ['Purdue Extension', 'Any grain, filter bags', '45 minutes at 15 PSI', 'Soak overnight', 'https://extension.purdue.edu/county/spencer/_docs/swinhc/brackney_growing-gourmet-mushrooms.pdf'],
  ['SARE farm trial', 'Rye, 200 g in a jar', '60 minutes at 17 to 20 PSI', '200 ml water, 2 g gypsum', G_SRC.sare],
  ['University of California', 'Grain in quart jars', '45 minutes, then 45 more a day later', '15 PSI both times', G_SRC.uc],
  ['GroCycle', 'Any grain in jars', '90 minutes at 15 PSI', 'Soak 12 to 24 hours, simmer 10 to 20 minutes', G_SRC.gro],
  ['US patent 4,542,608', 'Wheat', '2 hours, three times, a day apart', 'Soak 20 to 24 hours, cold', G_SRC.pat],
]
const WETS: [string, string, string][] = [
  ['US patent 4,542,608, wheat', '40 to 45%', G_SRC.pat],
  ['SARE bags, 1,400 g rye and 1,000 ml water', '48%', G_SRC.sare],
  ['US patent 6,041,544, typical rye spawn', '50%', G_SRC.pat2],
  ['SARE jars, 200 g rye and 200 ml water', '56%', G_SRC.sare],
  ['Penn State, 250 ml rye and 220 ml water', '60%', G_SRC.psu],
]
const BAD: [string, string, string][] = [
  ['Fluffy bright white, then blue-green', 'Trichoderma (green mold)', 'Remove it at once and clean the area and tools'],
  ['White circles, then green or yellow', 'Penicillium', 'Common in grain jars. Discard the jar'],
  ['Gray, yellow, green or black, musty smell', 'Aspergillus', 'Discard the jar unopened'],
  ['Bright orange powder or lumps', 'Orange bread mold (Neurospora)', 'Seal it in a plastic bag and dispose of it. It can form spores in 8 to 12 hours'],
  ['Thin gray wisps that spread overnight', 'Cobweb mold', 'If caught early, spray 3% hydrogen peroxide on the patch'],
  ['White to gray fuzz with black pinheads', 'Black bread mold (Rhizopus)', 'Discard and start over'],
  ['Wet, slimy gray grain with a sour smell', 'Bacteria (sour rot, wet spot)', 'Discard. Next time soak 12 to 24 hours before you sterilize'],
]
const faq: Faq[] = [
  { q: 'What is grain spawn?', a: 'It is sterilized grain that mushroom mycelium has grown all through. You mix it into straw, sawdust or compost the way a baker adds starter to dough. Each kernel becomes a new growing point.' },
  { q: 'How much grain goes in a quart jar?', a: 'About 170 g of dry rye, or 6 oz, if you fill a quarter of the jar the way the Penn State spawn lab fills its flasks. The SARE farm trial used 200 g per jar. The grain swells, so leave room to shake.' },
  { q: 'What is the best grain for mushroom spawn?', a: 'Rye is the lab standard. Millet is smaller, so the same weight gives more growing points: one farm guide counts about 500 for every 200 in rye. Whole oats are cheap and forgiving. Wheat works but goes mushy sooner.' },
  { q: 'How long do you sterilize grain spawn?', a: 'Published times at 15 PSI run from 30 minutes to 2 hours for a single run. Home growers with full quart jars should lean to 90 minutes. Follow the manual of your pressure cooker.' },
  { q: 'Can I make grain spawn without a pressure cooker?', a: 'It is a gamble. The University of Florida says you can boil the seed for at least 60 minutes with a little gypsum, but warns this may not kill enough microbes. Ready-made spawn is the lower-risk route.' },
  { q: 'How long does grain spawn take to grow?', a: 'Two to 3 weeks for most jars, and 2 to 4 weeks for the larger bags in the SARE trial. The University of Florida keeps oyster spawn at 73°F in the dark.' },
]
export const grainSpawnMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrainSpawnPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Grain Spawn', faq, dataset: { name: 'Grain spawn recipes compared', description: 'Dry weight of five spawn grains per quart, the finished moisture of five published recipes, and sterilizing times from eight published methods.', variables: ['Grain', 'Dry weight per quart', 'Moisture', 'Sterilizing time', 'Pressure'], keywords: ['grain spawn', 'mushroom grain spawn', 'rye spawn'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Grain Spawn" badges={['Grain Calculator', '5 grains']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A quart jar of grain spawn takes about 170 g (6 oz) of dry rye, which soaks up roughly 130 ml of water to reach 50% moisture.</B> Six jars need 2.3 lb of dry rye and make about 4 lb of spawn. Set your own jars and grain below.</P>
      <GrainCalc />
      <Takeaways>
        <li><B>Fill:</B> a quarter of the jar with dry grain. It swells.</li>
        <li><B>Moisture:</B> 45 to 55%. Wet inside, dry outside.</li>
        <li><B>Heat:</B> published times at 15 PSI run from 30 minutes to 2 hours. Home jars need about 90 minutes.</li>
        <li><B>Yield:</B> a pound of spawn starts 10 lb of wet substrate at the usual 10% rate.</li>
        <li><B>Sour smell or any color but white:</B> do not use the jar.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="grains">How Much Does Each Grain Weigh?</H2>
        <P><B>Oats are the odd one out: a quart of dry oats weighs a little over half as much as a quart of rye.</B> So a recipe by the cup does not carry over from one grain to another. Weigh it.</P>
        <Table head={['Grain', 'Dry, per quart of volume', 'Dry, per quart jar (1/4 full)', 'Getting it wet']}>{GRAINS.map((g) => { const q = density(g) * 0.9464; return (<Row key={g.k}><td className={td} style={strong}>{g.n}</td><td className={td}>{Math.round(q)} g</td><td className={td}>{Math.round(q / 4)} g ({(q / 4 / 28.35).toFixed(1)} oz)</td><td className={td}>{g.prep}</td></Row>) })}</Table>
        <P>We worked these out from <A href={G_SRC.iowa}>legal bushel weights</A> and the <A href={G_SRC.nist}>US bushel volume</A>. Your grain can differ by several percent.</P>
      </Section>
      <Section>
        <H2 id="sterilize">How Long to Sterilize Grain Spawn: 8 Methods Side by Side</H2>
        <P><B>The universities use 30 to 45 minutes a run, and the home growing guide uses 90.</B> A likely reason is size. A small lab flask heats through fast. A packed cooker of full quart jars does not.</P>
        <Table head={['Who', 'Grain', 'Time', 'Water']}>{STER.map((r) => (<Row key={r[0]}><td className={td} style={strong}><A href={r[4]}>{r[0]}</A></td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}</Table>
        <P>Start the clock when the gauge reaches full pressure, and let it cool on its own. Never open a cooker that is still under pressure.</P>
      </Section>
      <Section>
        <H2 id="moisture">How Wet Should Grain Spawn Be?</H2>
        <P><B>Aim for about 50% water.</B> We turned five published recipes into one number, and they land between 40 and 60%.</P>
        <Table head={['Recipe', 'Finished moisture']}>{WETS.map((r) => (<Row key={r[0]}><td className={td} style={strong}><A href={r[2]}>{r[0]}</A></td><td className={td}>{r[1]}</td></Row>))}</Table>
        <P>To check by hand, press a kernel between two fingers. It should crush but not smear. Gypsum keeps kernels from sticking. Penn State swaps it for the same amount of lime when the spawn is for oyster mushrooms.</P>
      </Section>
      <Section>
        <H2 id="transfer">How Far Does One Jar Go?</H2>
        <P><B>One quart jar can start about eight new bags, or 7 lb of straw.</B> Purdue Extension adds a quarter cup of finished spawn to each new bag of sterile grain, and a half-full quart jar holds eight of those. At a 10% rate, the 0.7 lb of spawn in one jar starts 7 lb of wet straw.</P>
        <Bullets>
          <li><B>From a culture plate:</B> one petri dish started 6 jars in the SARE trial.</li>
          <li><B>Into sawdust:</B> the same trial used 1 part spawn to 6 parts sawdust.</li>
          <li><B>Into straw:</B> 5 to 10% of the wet weight. Start at 10%.</li>
        </Bullets>
        <P>Work out the bags themselves with the <To slug="/mushroom-substrate">substrate finder</To> or the <To slug="/masters-mix">masters mix calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="contamination">Contamination: What the Color Tells You</H2>
        <P><B>Healthy mycelium is white and smells clean, like fresh mushrooms. Anything green, black, orange, pink or slimy means trouble.</B> Even a careful farm loses jars. In the SARE trial, none of the first 18 plain rye jars went bad, but 8 of the next 36 did.</P>
        <Table head={['You see', 'Usually', 'What to do']}>{BAD.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>Do not open a moldy jar to sniff it. Bag it, take it outside and wear a mask, because the spores can irritate your lungs. Signs come from <A href={G_SRC.con}>GroCycle</A> and the <A href={G_SRC.uf2}>University of Florida</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <P>Read {longDate(CHECKED)}. Each recipe links to its source above. The moisture column is our math, using the 11.4% moisture the University of California measured in dry rye, and the same figure for wheat, oats and popcorn. Soaking advice comes from GroCycle, the University of Florida and <A href={G_SRC.root}>Rootlab</A>. Purdue lists popcorn as a usable grain, but we found no lab or extension recipe for it, so that row shows only its weight. Prefer to skip this step? See <A href="/mushroom-grow-kits">grow kits</A> or <A href="/all-in-one-mushroom-grow-bags">all-in-one bags</A>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
