import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CupsCalc from './CupsCalc'
import { COFFEES } from './lionsCoffee'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const N = COFFEES.length; const has = COFFEES.filter((c) => c.lm); const blend = COFFEES.filter((c) => !c.lm && c.blend); const none = COFFEES.filter((c) => !c.lm && !c.blend)
const lo = Math.min(...has.map((c) => c.lm as number)); const hi = Math.max(...has.map((c) => c.lm as number))
const fruit = COFFEES.filter((c) => c.part === 'Fruiting body').length; const myc = COFFEES.filter((c) => /^Both|^Mycelium/.test(c.part)).length; const unk = COFFEES.filter((c) => c.part === 'Not stated').length
const priced = COFFEES.filter((c) => c.price).map((c) => c.price as number).sort((a, b) => a - b); const READ = '2027-01-01'
const usd = (x: number) => `$${x.toFixed(2)}`; const names = has.map((c) => `${c.brand} (${c.lm} mg)`).join(', ')
const DESC = `Lion's mane coffee compared: ${has.length} of ${N} coffees print the milligrams, from ${lo} to ${hi} mg a cup. See fruiting body or mycelium, caffeine and price per cup.`
const faq: Faq[] = [
  { q: "How much lion's mane is in mushroom coffee?", a: `${lo} to ${hi} mg a cup in the ${has.length} coffees that print it. The other ${N - has.length} we read give only a total for all their mushrooms, or no amount at all.` },
  { q: "Which coffee has the most lion's mane?", a: `Of the labels that print it, MUD\\WTR Coffee lists the most at ${hi} mg a cup, from mushroom and mycelium grown on oats or sorghum. Nootropics Depot, Dr. Mercola and VitaCup list 500 mg from the fruiting body. The makers print these numbers. We found no public lab test that checks them.` },
  { q: "Does RYZE have lion's mane?", a: "Yes. RYZE lists lion's mane as one of six mushrooms that total 2,000 mg a cup. It does not say how much of that is lion's mane." },
  { q: "Is lion's mane coffee high in caffeine?", a: 'It depends on the brand. The labels we read run from 35 mg to 150 mg a cup. The mushroom has nothing to do with it. The amount of coffee does.' },
  { q: "Can you add lion's mane powder to coffee?", a: "Yes. A plain lion's mane powder or extract stirs into hot coffee, and you can read the amount on its own label. Check whether it is fruiting body or mycelium on grain first." },
  { q: "Is fruiting body better than mycelium?", a: "Studies have used both. What matters for a buyer is that mycelium is often sold with the grain it grew on, so part of the weight can be grain. A label that names the part tells you more than one that does not." },
]
export const lionsCoffeeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LionsCoffeePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const rows = [...COFFEES].sort((a, b) => (b.lm ?? 0) - (a.lm ?? 0) || (b.blend ?? 0) - (a.blend ?? 0))
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: "Lion's Mane Coffee", faq, dataset: { name: "Lion's mane per cup in mushroom coffees sold in the US", description: DESC, variables: ['Brand', "Lion's mane per cup", 'Total mushroom blend', 'Mushroom part', 'Caffeine', 'Price per cup'], keywords: ["lion's mane coffee", "mushroom coffee with lion's mane"], creditTo: 'https://dsld.od.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Lion's Mane Coffee" badges={['Cup Calculator', `${N} coffees compared`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Lion&apos;s mane coffee has {lo} to {hi} mg of lion&apos;s mane a cup, when the maker prints the number at all.</B> Only {has.length} of the {N} coffees we read do. {blend.length} give a total for several mushrooms together, and {none.length} give no useful amount. Human trials of lion&apos;s mane used 1,000 mg or more, so one cup falls short of all of them.</P>
      <Takeaways>
        <li><B>Brands that print it:</B> {names}.</li>
        <li><B>Totals hide the split.</B> RYZE, Quince and Om print about 2,000 to 2,400 mg for three to seven mushrooms together.</li>
        <li><B>Part of the mushroom:</B> {fruit} say fruiting body, {myc} use mycelium too, and {unk} do not say.</li>
        <li><B>Price:</B> {usd(priced[0])} to {usd(priced[priced.length - 1])} a cup where we saw one.</li>
      </Takeaways>
      <Section>
        <H2 id="cups">How Many Cups Match the Amount in a Trial?</H2>
        <P><B>For a 500 mg coffee, about 3.6 cups match a trial that used 1,800 mg.</B> Pick your coffee and a trial to see the cups, the caffeine that comes with them and the cost.</P>
        <CupsCalc />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brands">How Much Lion&apos;s Mane Is in Each Brand?</H2>
        <P><B>The amounts are what the label or seller prints, not a lab result.</B> The list starts with the coffees that show a lion&apos;s mane number.</P>
        <Table head={['Coffee', "Lion's mane per cup", 'Part used', 'Extract or powder', 'Caffeine', 'Price per cup', 'Source']}>{rows.map((c) => (<Row key={c.id} mark={!!c.lm}><td className={td}><span style={strong}>{c.brand}</span><span className="block text-xs">{c.name}</span></td><td className={td} style={c.lm ? strong : {}}>{c.amount}</td><td className={td}>{c.part}</td><td className={td}>{c.form}</td><td className={`${td} whitespace-nowrap`}>{c.cafText ? `${c.cafText} mg` : c.caf ? `${c.caf} mg` : 'Not stated'}</td><td className={td}>{c.price ? <span style={strong}>{usd(c.price)}</span> : null}<span className="block text-xs">{c.priceText}{c.pd ? `, ${shortDate(c.pd)}` : ''}</span></td><td className={td}><A href={c.u}>{c.src}</A><span className="block text-xs whitespace-nowrap">{shortDate(c.d)}</span></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="label">What Should a Good Label Tell You?</H2>
        <P><B>Four things: the milligrams of lion&apos;s mane, the part used, whether it is an extract, and the caffeine.</B></P>
        <Bullets>
          <li><B>Milligrams per mushroom.</B> &quot;Proprietary blend&quot; means the maker gives one weight for the whole mix. <A href="https://www.law.cornell.edu/cfr/text/21/101.36">US supplement rules</A> allow that.</li>
          <li><B>Fruiting body or mycelium.</B> The fruiting body is the white, shaggy mushroom you see. Mycelium is the root-like part, often dried together with its oats or rice.</li>
          <li><B>Extract or powder.</B> An extract is concentrated, so 500 mg of extract and 500 mg of powder are different things.</li>
          <li><B>Beta-glucan.</B> A percentage tells you how much of this fiber is inside. Only two coffees in the table state it for lion&apos;s mane.</li>
        </Bullets>
        <P>See what the whole mushroom looks like in our <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane guide</A>.</P>
      </Section>
      <Section>
        <H2 id="work">Does Lion&apos;s Mane Coffee Work?</H2>
        <P><B>Nobody has tested the coffee itself in a placebo trial that we could find.</B> Trials of lion&apos;s mane capsules and powder are small and mixed. In a 16-week trial of 30 older adults with mild memory trouble, 3,000 mg a day gave better memory scores than placebo. A 4-week trial at 10,000 mg a day did nothing for 24 college-age adults. Every trial is in our table of <To slug="/mushroom-coffee-benefits">mushroom coffee benefits</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Where the numbers come from:</B> brand pages, the <A href="https://dsld.od.nih.gov/">NIH Dietary Supplement Label Database</A>, and for six coffees a seller, guide or review that copied the label, because the brand page did not load for us or left the amount out. The source column shows which.</li>
          <li><B>Dates:</B> read on {longDate('2026-12-25')} and {longDate(READ)}. Prices change often and sales were running.</li>
          <li><B>One is not coffee:</B> MUD\WTR Original is a cacao drink sold as a coffee swap.</li>
          <li><B>NIH labels</B> can be a few years old. The maker may have changed the recipe since.</li>
          <li><B>MUD\WTR</B> prints 560, 562 and 563 mg on different pages. We use 562.</li>
          <li><B>&quot;Not stated&quot;</B> means we did not find it on the page we read. It may be on the package.</li>
          <li><B>Caffeine limit:</B> the 400 mg a day comes from the <A href="https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much">FDA</A>. More brands are in the <To slug="/mushroom-coffee-caffeine">caffeine chart</To>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">A Note on Safety</H2><P>In one trial, four people stopped lion&apos;s mane because of belly pain, nausea or a rash. If you take medicine or have a mushroom allergy, read about <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To> and ask your pharmacist.</P></Section>
    </ToolShell>
  )
}
