import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import LookCheck from '@/components/tools/g6/LookCheck'
import LookMonths from '@/components/tools/g6/LookMonths'
import PhotoCredits from '@/components/tools/g6/PhotoCredits'
import { lookData, swaps, num } from '@/components/tools/g6/look'
import trees from '@/lib/data/g6-trees.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { photo } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const HEN = 'Grifola frondosa'; const CHK = 'Laetiporus sulphureus'; const BER = 'Bondarzewia berkeleyi'; const BLK = 'Meripilus sumstinei'
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const sp = (l: string) => lookData.sp[l]
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const best = (l: string) => M[sp(l).us.indexOf(Math.max(...sp(l).us))]
const share = (l: string, ms: number[]) => Math.round((ms.reduce((a, i) => a + sp(l).us[i], 0) / sum(sp(l).us)) * 100)
type T = { l: string; t: [string, number][]; o: number }
const host = (l: string) => (trees.rows as unknown as T[]).find((r) => r.l === l)!
const names = Array.from(new Set([...host(HEN).t.slice(0, 5), ...host(CHK).t.slice(0, 8)].map(([t]) => t)))
const on = (l: string, t: string) => host(l).t.find(([x]) => x === t)?.[1] ?? 0
const mixed = swaps('hen', CHK)
const url = (l: string) => (sp(l).img ? photo(sp(l).id) : null)
const DESC = `Hen of the woods is gray brown and ruffled, chicken of the woods is bright orange. Compare both by month, state, tree, texture and look-alikes, with a quick checker.`
const QS = [
  { id: 'color', label: 'What color is it on top?', o: [['orange', 'Orange, yellow or salmon'], ['gray', 'Gray to brown'], ['cream', 'Cream to pale tan']] as [string, string][] },
  { id: 'caps', label: 'What shape are the caps?', o: [['small', 'Dozens of small, spoon shaped caps'], ['shelf', 'Stacked, thick shelves'], ['fan', 'A few wide fans']] as [string, string][] },
  { id: 'where', label: 'Where is it?', o: [['ground', 'On the ground at the foot of a tree'], ['trunk', 'On the trunk, a log or a stump']] as [string, string][] },
  { id: 'press', label: 'Press the underside and wait 5 minutes', o: [['none', 'No change'], ['black', 'It turns black']] as [string, string][] },
]
const SP = [
  { l: HEN, n: 'Hen of the woods', eat: 'Eaten', tell: 'A gray brown clump of small caps around one white base, at an oak in fall.', a: { color: ['gray'], caps: ['small'], where: ['ground'], press: ['none'] } },
  { l: CHK, n: 'Chicken of the woods', eat: 'Eaten', tell: 'Soft orange and yellow shelves with tiny pores.', a: { color: ['orange'], caps: ['shelf', 'fan'], where: ['trunk', 'ground'], press: ['none'] } },
  { l: BER, n: "Berkeley's polypore", eat: 'Caution', tell: 'Cream fans up to 10 inches wide each, at the base of an oak in summer.', a: { color: ['cream'], caps: ['fan', 'shelf'], where: ['ground'], press: ['none'] } },
  { l: BLK, n: 'Black-staining polypore', eat: 'Caution', tell: 'Wide tan to gray fans whose pores go black where you press.', a: { color: ['gray', 'cream'], caps: ['fan'], where: ['ground'], press: ['black'] } },
]
const FAQ = [
  { q: 'Are hen of the woods and chicken of the woods the same?', a: 'No. They are two different fungi with similar nicknames. Hen of the woods is Grifola frondosa, also sold as maitake. Chicken of the woods is the name for several species of Laetiporus.' },
  { q: 'Which one tastes better?', a: 'They serve different dishes. Hen of the woods is savory and crisps up when roasted. Chicken of the woods is mild, with a texture close to chicken breast, so it suits breading, tacos and stews.' },
  { q: 'Can you eat them raw?', a: 'No. Cook both all the way through. Raw or undercooked chicken of the woods is known to cause stomach trouble, and some people react to it even when it is cooked.' },
  { q: 'Which one can I buy or grow?', a: 'Hen of the woods. Farms grow it on sawdust and sell it as maitake all year. Chicken of the woods is much harder to farm, so most of it is picked wild.' },
  { q: 'Do they come back every year?', a: 'Often, yes. Hen of the woods can return to the same oak for many years. Chicken of the woods returns until it has used up the wood, so a log gives fewer crops than a living tree.' },
]
export const henChickenMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function HenChickenPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]; const max = Math.max(...names.map((t) => Math.max(on(HEN, t) / host(HEN).o, on(CHK, t) / host(CHK).o)))
  const schema = toolSchema({ slug, title, description: DESC, modified: lookData.fetched, crumb: 'Hen vs Chicken of the Woods', faq: FAQ, dataset: { name: 'Hen of the woods and chicken of the woods compared', description: DESC, variables: ['Records per month and state', 'Host tree on the specimen label', 'Name mix-ups'], keywords: ['hen of the woods vs chicken of the woods', 'maitake vs chicken of the woods'], creditTo: 'https://www.inaturalist.org/' } })
  const pct = (l: string, t: string) => Math.round((on(l, t) / host(l).o) * 100)
  return (
    <ToolShell slug={slug} h1={title} crumb="Hen vs Chicken of the Woods" badges={['Side by Side', `${num(lookData.topics.hen.obs + lookData.topics.chicken.obs)} records`]} updated={shortDate(lookData.fetched)} schema={schema}>
      <P><B>Color tells them apart: hen of the woods is gray brown with many small caps, chicken of the woods is bright orange or yellow with thick shelves.</B> The hen sits on the ground at the foot of an oak. The chicken usually grows from the wood itself.</P>
      <Takeaways>
        <li><B>Season:</B> hen of the woods peaks in {best(HEN)}, with {share(HEN, [8, 9])}% of records in September and October. Chicken of the woods peaks in {best(CHK)} but starts in May.</li>
        <li><B>Tree:</B> {pct(HEN, 'Oak')}% of hen labels name oak, against {pct(CHK, 'Oak')}% for chicken.</li>
        <li><B>Mix-ups:</B> the two names met on only {mixed} US records. The real twins are two other polypores.</li>
        <li><B>In shops:</B> hen of the woods is maitake. Chicken of the woods is nearly always wild.</li>
      </Takeaways>
      <Section>
        <H2 id="table">Side by Side</H2>
        <Table head={['', 'Hen of the woods', 'Chicken of the woods']}>
          {([['Latin name', 'Grifola frondosa', 'Laetiporus, several species'], ['Color', 'Gray to brown, white below', 'Orange to yellow, sulfur yellow or white below'], ['Shape', 'Clump of dozens of small, wavy caps', 'Overlapping shelves, or a rosette on roots'], ['Underside', 'White pores that run down the stems', 'Tiny pores, no gills'], ['Usual spot', 'Ground at the base of a living oak', 'Trunk, stump or log, often oak'], ['Peak month', best(HEN), best(CHK)], ['US records', num(lookData.topics.hen.obs), num(lookData.topics.chicken.obs)], ['Texture', 'Firm base, frilly edges that crisp', 'Soft and juicy when young, chalky when old'], ['Typical size', 'Up to 2 feet across', 'Single shelves up to about 12 inches'], ['Farmed', 'Yes, as maitake', 'Rarely']] as [string, string, string][]).map(([a, b, c]) => (<Row key={a}><td className={td}><span style={strong}>{a}</span></td><td className={td}>{b}</td><td className={td}>{c}</td></Row>))}
        </Table>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="check">Which One Did You Find?</H2>
        <LookCheck target={HEN} title="Hen, chicken or something else?" qs={QS} sp={SP.map((x) => ({ ...x, img: url(x.l) }))} />
        <P>Two impostors are in the checker because they fool people far more often than the hen and the chicken fool each other. Black-staining polypore was swapped with hen of the woods {num(swaps('hen', BLK))} times, and Berkeley&apos;s polypore with chicken of the woods {num(swaps('chicken', BER))} times.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="months">Season by State</H2>
        <LookMonths title="Hen and chicken by month" states={lookData.states} rows={[[HEN, 'Hen of the woods'], [CHK, 'Chicken of the woods']].map(([l, n]) => ({ l, n, bad: false, us: sp(l).us, st: sp(l).st }))} />
        <P>In June and July an orange cluster is likely and a true hen is not. By October both can sit on the same oak.</P>
      </Section>
      <Section>
        <H2 id="trees">Which Trees Do They Grow On?</H2>
        <P>These shares come from museum labels: {host(HEN).o} for hen and {host(CHK).o} for chicken that name one kind of tree.</P>
        <Table head={['Tree', 'Hen of the woods', 'Chicken of the woods']}>
          {names.map((t) => (<Row key={t}><td className={td}><span style={strong}>{t}</span></td>{[HEN, CHK].map((l) => { const v = on(l, t) / host(l).o; return (<td key={l} className={td}>{v ? <span className="flex items-center gap-2"><span aria-hidden="true" style={{ display: 'inline-block', height: 8, width: Math.max(3, (v / max) * 90), background: l === HEN ? 'var(--text-faint)' : 'var(--accent)' }} />{v < 0.01 ? 'under 1' : Math.round(v * 100)}%</span> : 'None'}</td>) })}</Row>))}
        </Table>
        <P>The chicken takes many more trees, and that matters in the kitchen. Severe reactions are mostly linked to conifers, so leave a chicken that grows on hemlock, fir or another needle tree. Old labels use one name for all chickens, including the western and conifer species.</P>
      </Section>
      <Section>
        <H2 id="cook">In the Kitchen</H2>
        <Bullets>
          <li><B>Hen of the woods:</B> cut off the tough base, pull the clump apart and rinse out grit. Roast the pieces hot until the edges crisp. See the numbers in <A href="/maitake-mushroom-nutrition-facts">maitake nutrition facts</A>.</li>
          <li><B>Chicken of the woods:</B> use only the soft outer edge of young shelves. If the knife drags, it is too old. Simmer or fry it until it is hot all the way through.</li>
          <li><B>First time:</B> eat a small, well cooked portion and wait a day. Keep a raw piece in the fridge in case someone gets sick.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Records and mix-ups:</B> <A href="https://www.inaturalist.org/">iNaturalist</A>, United States, read on {longDate(lookData.fetched)}. State months were read on {longDate(lookData.monthsFetched)}.</li>
          <li><B>Trees:</B> labels of US specimens in the <A href="https://www.gbif.org/">Global Biodiversity Information Facility</A>.</li>
          <li><B>Eating and features:</B> <A href="https://ask.ifas.ufl.edu/publication/PP358">University of Florida IFAS on Laetiporus</A> and the <A href="https://mdc.mo.gov/discover-nature/field-guide/sulfur-colored-chicken-woods">Missouri Department of Conservation</A>.</li>
        </Bullets>
        <PhotoCredits ids={SP.filter((x) => sp(x.l).img).map((x) => sp(x.l).id)} names={Object.fromEntries(SP.map((x) => [sp(x.l).id, x.n]))} />
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
      <Section><H2 id="next">Keep Reading</H2><P>Full guides: <A href="/hen-of-the-woods-mushroom">hen of the woods</A> and <A href="/laetiporus-sulphureus">chicken of the woods</A>. For every impostor, see <To slug="/hen-of-the-woods-look-alikes">hen of the woods look-alikes</To> and <To slug="/chicken-of-the-woods-look-alikes">chicken of the woods look-alikes</To>.</P></Section>
    </ToolShell>
  )
}
