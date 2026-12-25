import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CompostCalc, { type Job } from './CompostCalc'
import To from './To'
import { C, FACTS, SRC, usd, type Turf } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const JOBS: Job[] = [
  { id: 'top', label: 'Top dressing an existing lawn', depth: 0.25, range: 'University of Delaware: 1/8 to 1/4 inch over the grass.' },
  { id: 'core', label: 'Top dressing after core aeration', depth: 0.5, range: 'Oregon State University: 1/4 to 1/2 inch, brushed into the holes.' },
  { id: 'new', label: 'New lawn, mixed in before seeding', depth: 1, range: 'Delaware: 1/2 to 1 inch, worked 6 inches deep. Oregon State: 1 to 2 inches. Wash the salts out before you sow.' },
]
const lim = (t: Turf) => (t.lo ? `${t.lo} to ${t.hi}` : `up to ${t.hi}`)
const advice = (t: Turf) => (t.hi <= 2.4 ? 'Avoid fresh compost. Aged only, 1/8 inch' : t.hi <= 4.3 ? 'Aged or tested compost, 1/8 to 1/4 inch' : 'Good candidate, 1/4 inch')
const yds = (sq: number, inch: number) => (sq * inch) / 12 / 27
const DESC = 'Mushroom compost for lawns: top dressing calculator in yards and bags, salt limits for 10 grass types, when to spread it and why new seed is at risk, from Penn State and extension research.'
const faq: Faq[] = [
  { q: 'Is mushroom compost good for lawns?', a: 'It can be, in a thin layer on an established lawn. It adds organic matter and slow nitrogen. The risk is salt, which hurts new seed, Kentucky bluegrass, zoysia and centipede the most. Aged, tested compost under 4 dS/m is the safe choice.' },
  { q: 'How thick should I spread mushroom compost on grass?', a: 'An eighth to a quarter inch. You should still see the grass blades. A quarter inch over 1,000 square feet takes about 0.8 cubic yard.' },
  { q: 'Can I put mushroom compost on new grass seed?', a: 'Not fresh. In a Penn State trial, fresh mushroom compost slowed grass seed from sprouting because of its salt. Mix it in, water heavily for about 10 days, then sow. For covering seed, use peat moss or a low-salt compost.' },
  { q: 'When should I top dress a lawn with compost?', a: 'When the grass is growing fast enough to push through. For cool-season lawns that is early fall, with spring second. For warm-season lawns it is late spring to midsummer.' },
  { q: 'Will mushroom compost burn my lawn?', a: 'A thin layer rarely does if you water it in the same day. Trouble comes from thick patches, dry weather and salt-sensitive grass. Rake out clumps and water with about half an inch.' },
  { q: 'Why are there mushrooms in my lawn after top dressing?', a: 'Compost feeds fungi that were already there. The mushrooms fade when the weather dries. Knock them down if children or dogs play on the grass, since some lawn mushrooms are poisonous.' },
]
export const compostLawnMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostLawnPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C.checked, crumb: 'Mushroom Compost for Lawns', faq, dataset: { name: 'Salt tolerance of lawn grasses for mushroom compost top dressing', description: DESC, variables: ['Grass', 'Soil salinity limit', 'Advised layer'], keywords: ['mushroom compost for lawns', 'mushroom compost on grass'], creditTo: SRC.usu } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost for Lawns" badges={['Lawn Calculator', `${C.turf.length} grasses`]} updated={shortDate(C.checked)} schema={schema}>
      <P><B>Spread mushroom compost on a lawn 1/8 to 1/4 inch deep, which is about 0.4 to 0.8 cubic yard per 1,000 square feet.</B> Use it on established grass, water it in the same day, and keep fresh compost away from new seed. Put in your lawn size to get yards, bags and cost.</P>
      <CompostCalc title="Lawn top dressing calculator" jobs={JOBS} facts={FACTS} price={C.median} area />
      <Takeaways>
        <li><B>Layer:</B> 1/8 to 1/4 inch, or 1/2 inch after core aeration.</li>
        <li><B>Tough grasses:</B> tall fescue, perennial ryegrass, St. Augustine.</li>
        <li><B>Touchy grasses:</B> centipede, zoysia, Kentucky bluegrass.</li>
        <li><B>Salt target:</B> under 4 dS/m on the lab sheet, says the University of Delaware. Fresh mushroom compost averages {C.wet.soluble_salts[0]}.</li>
        <li><B>Timing:</B> early fall for cool-season grass, late spring for warm-season grass.</li>
      </Takeaways>
      <Section>
        <H2 id="grass">Which Grass Can Take It?</H2>
        <P><B>The limit is soil salt, not compost salt.</B> A thin layer is diluted by the soil under it, so a grass with a higher limit gives you more room for error.</P>
        <Table head={['Grass', 'Season', 'Soil salt it tolerates (dS/m)', 'Our advice']}>{[...C.turf].sort((a, b) => b.hi - a.hi).map((t) => (<Row key={t.n}><td className={td} style={strong}>{t.n}</td><td className={td}>{t.s === 'cool' ? 'Cool' : 'Warm'}</td><td className={td}>{lim(t)}</td><td className={td}>{advice(t)}</td></Row>))}</Table>
        <P>The two sources measure a little differently. Utah State prints a range the grass can live with. The Florida figures are the point where growth starts to slow.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="amount">How Much Do You Need for Your Lawn?</H2>
        <Table head={['Lawn', '1/8 inch', '1/4 inch', '1/2 inch', 'Cost at 1/4 inch']}>{[1000, 2500, 5000, 10000, 21780].map((s) => (<Row key={s}><td className={td} style={strong}>{s === 21780 ? 'Half an acre' : `${s.toLocaleString('en-US')} sq ft`}</td><td className={td}>{yds(s, 0.125).toFixed(1)} yd</td><td className={td}>{yds(s, 0.25).toFixed(1)} yd</td><td className={td}>{yds(s, 0.5).toFixed(1)} yd</td><td className={td}>{usd(Math.round(yds(s, 0.25) * C.median))}</td></Row>))}</Table>
        <P>Cost uses {usd(Math.round(C.median))} a cubic yard, the middle price from our <To slug="/mushroom-compost-near-me">supplier list</To>, without delivery.</P>
      </Section>
      <Section>
        <H2 id="how">How to Top Dress With Mushroom Compost</H2>
        <Bullets>
          <li><B>1. Mow short</B> and rake out thatch, so the compost reaches the soil.</li>
          <li><B>2. Core aerate</B> if the ground is hard. The holes take the compost down to the roots.</li>
          <li><B>3. Screen it.</B> Lumps and straw smother grass. Ask for a 3/8 inch screened product.</li>
          <li><B>4. Drop small piles</B> and spread them with the back of a rake until the blades show through.</li>
          <li><B>5. Water the same day</B> with about half an inch, to rinse salt off the leaves.</li>
          <li><B>6. Overseed later.</B> Give it two or three good soakings before new seed goes down.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="seed">Why New Seed Struggles</H2>
        <P><B>Salt holds water back from a sprouting seed.</B> Penn State researchers grew cool-season grasses in mixes of fresh mushroom compost and soil. Sprouting slowed as the share of compost went up. Kentucky bluegrass and sheep fescue were among the hardest hit, and perennial ryegrass came through best. Pots that were watered heavily for 10 days before sowing did better.</P>
      </Section>
      <Section>
        <H2 id="method">Where the Advice Comes From, and Where Experts Disagree</H2>
        <Bullets>
          <li><B>Layers and the 4 dS/m limit:</B> <A href={SRC.ude}>University of Delaware</A> and <A href={SRC.osu}>Oregon State University</A>.</li>
          <li><B>Grass limits:</B> <A href={SRC.usu}>Utah State University</A> and <A href={SRC.uf}>University of Florida</A>.</li>
          <li><B>Seed trial:</B> <A href={SRC.turf}>Aamlid and Landschoot, HortScience 2007</A>.</li>
          <li><B>For it:</B> the <A href={SRC.penn}>Penn State analysis</A> says the average salt level is not high enough to damage turf.</li>
          <li><B>Against it:</B> the <A href={SRC.rhs}>Royal Horticultural Society</A> in Britain advises against it for lawns, except on very acid soil. British compost carries more chalk.</li>
          <li><B>Checked:</B> {longDate(C.checked)}. The advice column is our reading of these sources, not a lab result.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Lawn Mushrooms and Pets</H2><P>The green-spored parasol, a common cause of mushroom poisoning in the US, grows in open lawns. If a mushroom shows up after top dressing, check it with the <A href="/">free mushroom identifier</A> and clear it away before dogs or toddlers find it. See also <To slug="/mushrooms-toxic-to-dogs">mushrooms toxic to dogs</To>.</P></Section>
    </ToolShell>
  )
}
