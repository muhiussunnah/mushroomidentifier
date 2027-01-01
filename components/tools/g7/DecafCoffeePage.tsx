import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrDecafCalc from './DrDecafCalc'
import { READ, FDA, FDA_URL, MCCUSKER, MEASURED, DECAF_PAGES } from './DrDecafData'
import { pack } from './DrBrandLabels'
import raw from '@/lib/data/g5-coffee.json'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { b: string; p: string; t: string; mg: number | null; per: string; m: string[]; d: boolean; u: string; store: string }
const chart = raw as unknown as { checked: string; rows: R[] }
const TYPE: Record<string, string> = { instant: 'Instant coffee', ground: 'Ground coffee', 'tea or matcha': 'Tea or matcha', cacao: 'Cacao drink', other: 'Herbal drink, no coffee' }
const free = chart.rows.filter((x) => x.d || x.mg === 0)
const stated = free.filter((x) => x.mg != null); const silent = free.filter((x) => x.mg == null)
const decafNum = free.find((x) => x.d && x.mg != null) as R & { mg: number }
const low = chart.rows.filter((x) => !x.d && x.mg != null && x.mg > 0 && x.mg <= 50).sort((a, b) => (a.mg as number) - (b.mg as number))
const mild = pack('dose-mild'); const ryze = pack('ryze-med')
const read = longDate(READ); const charted = longDate(chart.checked)
const DESC = `Decaf mushroom coffee is not caffeine free: the FDA puts decaf at ${FDA.decLo} to ${FDA.decHi} mg per 8 oz cup. See ${free.length} decaf or caffeine-free mushroom drinks and a caffeine calculator.`
const faq: Faq[] = [
  { q: 'Is there a decaf mushroom coffee?', a: `Yes. Our chart holds ${free.filter((x) => x.d).length} decaf mushroom coffees, from ${Array.from(new Set(free.filter((x) => x.d).map((x) => x.b))).join(', ')}, plus ${free.filter((x) => !x.d).map((x) => `${x.b} ${x.p.split(' (')[0]}`).join(', ')}, a coffee-free mushroom drink listed at 0 mg.` },
  { q: 'How much caffeine is in decaf mushroom coffee?', a: `Only one of the decaf mushroom coffees we read prints a number: ${decafNum.b} states about ${decafNum.mg} mg per ${decafNum.per}. The FDA says decaf coffee typically has ${FDA.decLo} to ${FDA.decHi} mg in an 8 ounce cup, and a decaf with mushroom extract added is still decaf coffee.` },
  { q: 'Is decaf mushroom coffee caffeine free?', a: `No. Decaffeinated coffee keeps a little caffeine. A 2006 study measured 0 to 13.9 mg in 16 ounce servings of decaf from ten coffee shops. Only a drink with no coffee, tea or cacao in it, such as a rooibos-based mushroom blend, can be listed at 0 mg.` },
  { q: 'Which mushroom coffee has the least caffeine?', a: `Among real coffees in our chart, the ${decafNum.b} decaf at about ${decafNum.mg} mg. Among regular mushroom drinks, ${low[0].b} ${low[0].p} at ${low[0].mg} mg. ${low.length} regular mushroom drinks state 50 mg or less.` },
  { q: 'Is half-caff mushroom coffee the same as decaf?', a: `No. Everyday Dose calls its mild roast half caff and states ${mild.caf} mg a serving, about half of its ${pack('dose-med').caf} mg medium roast. That is several times more than a decaf cup.` },
  { q: 'Do the mushrooms add caffeine?', a: 'No. Lion\'s mane, chaga, reishi, cordyceps and turkey tail are not sources of caffeine. In a mushroom coffee the caffeine comes from the coffee, and in coffee-free blends from tea or cacao.' },
  { q: 'Can I drink decaf mushroom coffee while pregnant?', a: 'Ask your own clinician. The FDA recommends talking to a health care provider about caffeine if you are pregnant, trying to become pregnant or breastfeeding, and safety data for most of the mushrooms in these blends are missing for pregnancy.' },
]
export const decafCoffeeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

const Drinks = ({ list }: { list: R[] }) => (
  <Table head={['Drink', 'Type', 'Caffeine stated', 'Serving', 'Mushrooms named', 'Source']}>{list.map((x) => (<Row key={x.b + x.p} mark={x.mg === 0 || x.d}><td className={td} style={{ minWidth: 140 }}><span style={strong}>{x.b}</span><span className="block text-xs">{x.p}</span></td><td className={td}>{TYPE[x.t]}{x.d ? ', decaf' : ''}</td><td className={td} style={strong}>{x.mg == null ? 'Not stated' : `${x.mg} mg`}</td><td className={td}>{x.per || '-'}</td><td className={td} style={{ minWidth: 150 }}>{x.m.length ? x.m.join(', ') : 'Not recorded'}</td><td className={td}><A href={x.u}>{x.store || 'Maker page'}</A><span className="block text-xs whitespace-nowrap">read {shortDate(chart.checked)}</span></td></Row>))}</Table>
)

export default function DecafCoffeePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Decaf Mushroom Coffee', faq, dataset: { name: 'Decaf and low-caffeine mushroom coffee: caffeine per cup', description: DESC, variables: ['Brand', 'Product', 'Decaf or caffeine free', 'Caffeine per serving', 'Mushrooms', 'Measured caffeine in decaf coffee'], keywords: ['decaf mushroom coffee', 'caffeine free mushroom coffee', 'low caffeine mushroom coffee'], creditTo: FDA_URL } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Daily caffeine calculator for decaf and mushroom coffee', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Decaf Mushroom Coffee" badges={['Caffeine Calculator', `${free.length + low.length} drinks listed`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Decaf mushroom coffee still has a little caffeine: the FDA puts decaf coffee at {FDA.decLo} to {FDA.decHi} mg in an 8 ounce cup, and the one decaf mushroom coffee that prints a number states about {decafNum.mg} mg.</B> We found {free.length} mushroom drinks sold as decaf or caffeine free, and {silent.length} of them give no milligram figure at all. Use the calculator to see what a swap does to your day.</P>
      <DrDecafCalc mushroomMg={ryze.caf as number} />
      <Takeaways>
        <li><B>Decaf is not zero:</B> {FDA.decLo} to {FDA.decHi} mg per 8 ounce cup (FDA), and 0 to 13.9 mg per 16 ounces in coffee-shop decaf (2006 study).</li>
        <li><B>Numbers on labels:</B> {stated.map((x) => `${x.b} ${x.p.split(' (')[0]}, ${x.mg} mg`).join('. ')}.</li>
        <li><B>No number:</B> {silent.map((x) => x.b).join(' and ')} sell decaf mushroom coffee with no figure on the pages we read.</li>
        <li><B>Half caff is not decaf:</B> Everyday Dose mild roast states {mild.caf} mg.</li>
        <li><B>Regular coffee for scale:</B> {FDA.regLo} to {FDA.regHi} mg in a 12 ounce mug.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brands">Which Mushroom Coffees Are Decaf or Caffeine Free?</H2>
        <P><B>{free.length} drinks in our chart are sold as decaf or list 0 mg.</B> The figures are each maker&apos;s own. &quot;Not stated&quot; means the page gave no number, not that the drink has none.</P>
        <Drinks list={free} />
        <P>A coffee-free blend is the only kind that can be truly free of caffeine. Check its ingredients for black tea, green tea, matcha or cacao, which all bring caffeine back.</P>
        <P><B>How the three decaf coffees are decaffeinated.</B> We opened each maker&apos;s page again on {read}. Two name the Swiss Water Process, which removes caffeine with water and no solvent. None of them publishes a lab result for the finished blend.</P>
        <Table head={['Decaf mushroom coffee', 'Method stated', 'What the page says about caffeine']}>{DECAF_PAGES.map((x) => (<Row key={x.b}><td className={td}><A href={x.u}>{x.b}</A><span className="block text-xs">{x.p}</span></td><td className={td} style={strong}>{x.method}</td><td className={td}>{x.stated}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="left">How Much Caffeine Is Left in Decaf?</H2>
        <P><B>A few milligrams a cup, and it varies from one cup to the next.</B> These are measured or official figures for decaf coffee in general. Nobody has published lab results for decaf mushroom coffee.</P>
        <Table head={['What was measured', 'Caffeine', 'Source']}>{MEASURED.map((r) => (<Row key={r.what}><td className={td}>{r.what}</td><td className={td} style={strong}>{r.mg}</td><td className={td}><A href={r.u}>{r.s}</A></td></Row>))}</Table>
        <P>The <A href={MCCUSKER}>2006 study</A> was written for people whose doctors had told them to stay off caffeine. Its authors advise that caffeine may be present in coffee sold as decaffeinated. If you must avoid caffeine fully, decaf of any kind is the wrong tool.</P>
      </Section>
      <Section>
        <H2 id="low">Which Regular Mushroom Coffees Are Lowest in Caffeine?</H2>
        <P><B>{low.length} drinks in our chart state 50 mg or less without being decaf.</B> That is under half of the low end for a 12 ounce mug of regular coffee. Two of them were read again at Target on {read}: Everyday Dose mild roast at {mild.caf} mg and RYZE medium roast at about {ryze.caf} mg.</P>
        <Drinks list={low} />
        <P>Every brand is in the <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To>. For what else is in the scoop, see <To slug="/what-is-mushroom-coffee">mushroom coffee labels decoded</To>, and for a tea-based option, <To slug="/mushroom-matcha">mushroom matcha compared</To>.</P>
      </Section>
      <Section>
        <H2 id="why">Does Decaf Change the Mushroom Part?</H2>
        <P><B>Nothing on the labels says so.</B> Decaf is a property of the coffee, and the mushrooms bring no caffeine of their own. The decaf blends name the same mushrooms as the regular ones: {Array.from(new Set(free.flatMap((x) => x.m))).join(', ')}. Whether those do anything in a cup is a separate question, covered in <To slug="/mushroom-coffee-benefits">mushroom coffee benefits</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Decaf and regular coffee:</B> the <A href={FDA_URL}>FDA consumer page on caffeine</A>, content current as of August 28, 2024, read {read}.</li>
          <li><B>Measured decaf:</B> <A href={MCCUSKER}>McCusker and others, Journal of Analytical Toxicology, 2006</A>. We read the summary.</li>
          <li><B>Brand figures:</B> the makers&apos; pages behind our caffeine chart, read {charted}. The three decaf coffee pages were opened again in a browser on {read} for the method table. The other rows were not read again that day.</li>
          <li><B>Short list.</B> Other decaf mushroom coffees are sold. We list only the ones whose pages we have read.</li>
          <li><B>Label claims, not lab tests.</B> No brand asked or paid to be listed.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">If Caffeine Is a Medical Question</H2><P>Racing heart, poor sleep, anxiety or a medicine that reacts with caffeine are reasons to ask your doctor for a number, not to guess with decaf. The mushrooms carry their own cautions, listed in <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>.</P></Section>
    </ToolShell>
  )
}
