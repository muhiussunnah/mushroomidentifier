import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrLabelFilter from './DrLabelFilter'
import { LABELS, READ, type Label } from './DrCoffeeLabels'
import { nih } from './DrBrandLabels'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const N = LABELS.length; const n = (f: (x: Label) => boolean) => LABELS.filter(f).length
const each = n((x) => x.amt === 'each'); const total = n((x) => x.amt === 'total'); const none = n((x) => x.amt === 'none')
const fruit = n((x) => x.part === 'Fruiting body'); const myc = n((x) => x.part === 'Mycelium or both'); const unk = n((x) => x.part === 'Not stated')
const instant = n((x) => x.fmt === 'Instant'); const ground = N - instant
const cafs = LABELS.filter((x) => x.caf).map((x) => x.caf as number); const cLo = Math.min(...cafs); const cHi = Math.max(...cafs)
const shares = LABELS.filter((x) => x.share).sort((a, b) => (a.share as number) - (b.share as number)); const pct = (x: Label) => Math.round((x.share as number) * 100)
const counts = new Map<string, number>(); LABELS.forEach((x) => x.mush.forEach((m) => counts.set(m, (counts.get(m) ?? 0) + 1)))
const top = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])
const fresh = n((x) => x.d === READ); const read = longDate(READ)
const DESC = `Mushroom coffee is coffee with mushroom powder or extract added. On ${N} labels we read, only ${each} print the amount of each mushroom and ${none} print no mushroom amount.`
const faq: Faq[] = [
  { q: 'What is mushroom coffee?', a: `It is regular coffee, most often instant, with dried mushroom powder or mushroom extract mixed in. It is not coffee made from mushrooms. ${top[0][0]} is the mushroom named most often, on ${top[0][1]} of the ${N} labels we read.` },
  { q: 'What is mushroom coffee made of?', a: `Coffee first, then the mushrooms, then extras. Where a label prints both weights, mushrooms make up ${pct(shares[0])}% to ${pct(shares[shares.length - 1])}% of the scoop. Extras on the labels we read include plant fibers, collagen, L-theanine, coconut milk, sugar and herbs.` },
  { q: 'Does mushroom coffee have caffeine?', a: `Yes, unless it is decaf. The ${cafs.length} labels that state it run from ${cLo} to ${cHi} mg a serving. The caffeine comes from the coffee, not the mushrooms.` },
  { q: 'Which mushrooms are in mushroom coffee?', a: `On these ${N} labels: ${top.slice(0, 5).map(([m, c]) => `${m.toLowerCase()} (${c})`).join(', ')}. Shiitake, maitake and king trumpet appear on a few. All are culinary or supplement mushrooms.` },
  { q: 'How do you make mushroom coffee?', a: 'Most are instant. RYZE says to mix 1 tablespoon into 6 to 8 ounces of hot water or milk. An Everyday Dose label says 1 scoop in 3 to 7 ounces of water, frothed for 20 to 30 seconds. Ground mushroom coffee is brewed like any ground coffee.' },
  { q: 'What does proprietary blend mean on mushroom coffee?', a: 'It means the label gives one weight for a mix and not the weight of each ingredient. You can tell which ingredient there is most of, because they are listed from most to least, but not how much of any mushroom you get.' },
  { q: 'Is mushroom coffee better than regular coffee?', a: 'That has not been shown. No human trial has tested mushroom coffee as a drink. Some blends have less caffeine than a regular cup, which is a real difference if caffeine bothers you.' },
]
export const whatIsCoffeeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function WhatIsCoffeePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'What Is Mushroom Coffee', faq, dataset: { name: 'Mushroom coffee labels: what each brand discloses', description: DESC, variables: ['Brand', 'Instant or ground', 'Mushrooms named', 'Fruiting body or mycelium', 'Mushroom amount disclosed', 'Caffeine', 'Other ingredients'], keywords: ['what is mushroom coffee', 'mushroom coffee ingredients', 'mushroom coffee label'], creditTo: 'https://dsld.od.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="What Is Mushroom Coffee" badges={['Label Filter', `${N} labels decoded`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Mushroom coffee is regular coffee, most often instant, with dried mushroom powder or extract mixed in.</B> It is not brewed from mushrooms, and it still has caffeine. We read {N} labels to see what is really in the scoop: {each} print how much of each mushroom you get, {total} print one total for all their mushrooms, and {none} print no mushroom amount at all.</P>
      <DrLabelFilter />
      <Takeaways>
        <li><B>Disclosure:</B> {each} of {N} labels give milligrams per mushroom, {total} give a total, {none} give nothing.</li>
        <li><B>Mushroom share:</B> {pct(shares[0])}% to {pct(shares[shares.length - 1])}% of the scoop on the {shares.length} labels that print both weights.</li>
        <li><B>Part used:</B> {fruit} say fruiting body, {myc} use mycelium too, {unk} do not say.</li>
        <li><B>Type:</B> {instant} are instant powders and {ground} are ground coffee.</li>
        <li><B>Caffeine:</B> {cLo} to {cHi} mg a serving on the {cafs.length} labels that state it.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="made">What Is Mushroom Coffee Made Of?</H2>
        <P><B>Three parts: coffee, mushrooms and extras.</B> The coffee is usually instant, so the whole scoop dissolves. The mushroom part is a dried powder or an extract. The extras are where brands differ most.</P>
        <Table head={['Label', 'Scoop', 'Mushrooms in it', 'Share of the scoop', 'The rest']}>{shares.map((x) => (<Row key={x.id}><td className={td} style={strong}>{x.brand} {x.name}</td><td className={td}>{x.id === 'ryze' ? 'About 6 g' : x.id === 'om' ? '5.9 g' : x.id === 'oml' ? '8 g' : '5 g'}</td><td className={td}>{x.amtText}</td><td className={td} style={strong}>{pct(x)}%</td><td className={td}>{x.id === 'mud' ? 'Coffee and other ingredients' : `Coffee. ${x.extra}`}</td></Row>))}</Table>
        <Bullets>
          <li><B>Mushrooms named most:</B> {top.slice(0, 4).map(([m, c]) => `${m.toLowerCase()} on ${c} labels`).join(', ')}.</li>
          <li><B>Extras we saw:</B> plant fibers (RYZE), cattle collagen and L-theanine (Everyday Dose), ginkgo or astragalus (Om), maple sugar, coconut milk, stevia and monk fruit.</li>
          <li><B>Coffee is not always first.</B> On the <A href={nih(297138)}>Herb Stop label</A> coconut milk leads the list, and on the older <A href={nih(305287)}>RYZE label</A> the mushroom blend does.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="terms">What Do the Words on the Label Mean?</H2>
        <Bullets>
          <li><B>Fruiting body:</B> the mushroom itself, the part that grows out of the wood or soil.</li>
          <li><B>Mycelium:</B> the thread-like growth the mushroom comes from. For supplements it is often grown on grain, such as oats or rice, and dried with it. Labels that list &quot;myceliated oats&quot; are telling you this.</li>
          <li><B>Extract:</B> mushroom that was soaked, usually in hot water, and dried down. It is more concentrated than plain powder, so the two cannot be compared gram for gram.</li>
          <li><B>Proprietary blend:</B> one weight for a mix. The {total} labels here that give a total, and the Everyday Dose blend, work this way.</li>
          <li><B>Beta-glucans:</B> a fiber from mushroom cell walls. A figure next to it is one of the few measured claims a label can make. Om prints 35% for its reishi extract, and the Dr. Mercola label prints 90 mg.</li>
        </Bullets>
        <P>Want the numbers for one mushroom? <To slug="/lions-mane-coffee">Lion&apos;s mane coffee, brand by brand</To> lists milligrams per cup, and <To slug="/ryze-ingredients">RYZE ingredients</To> and <To slug="/ryze-vs-everyday-dose">RYZE vs Everyday Dose</To> take two labels apart.</P>
      </Section>
      <Section>
        <H2 id="caffeine">Does Mushroom Coffee Have Caffeine?</H2>
        <P><B>Yes: {cLo} to {cHi} mg a serving on the labels that state it.</B> The mushrooms add none. Instant blends tend to sit at the low end because part of the scoop is not coffee, and ground mushroom coffee brews like regular coffee. {N - cafs.length} of the {N} labels give no figure. The full list is in the <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To>, and low-caffeine picks are in <To slug="/decaf-mushroom-coffee">decaf mushroom coffee</To>.</P>
      </Section>
      <Section>
        <H2 id="good">Is Mushroom Coffee Good for You?</H2>
        <P><B>Nobody has tested the drink itself in a human trial.</B> The claims on the bags come from small studies of the mushrooms, mostly at larger amounts than a scoop holds. We keep those apart from this page: <To slug="/mushroom-coffee-benefits">what the human trials found</To> and <To slug="/mushroom-coffee-side-effects">what FDA reports show</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Read on {read}:</B> {fresh} labels, from the <A href="https://dsld.od.nih.gov/">NIH Dietary Supplement Label Database</A> and Target store listings. NIH copies carry the date the label was entered, shown in the table, so a recipe may have changed since.</li>
          <li><B>Read earlier:</B> the other {N - fresh} rows come from our lion&apos;s mane coffee table, with the source and date recorded there. Those brand stores did not load for us on {read}, so we could not read them again that day.</li>
          <li><B>&quot;Not recorded&quot;</B> means we did not note the other ingredients when that label was read. It does not mean there are none.</li>
          <li><B>One row per product.</B> Brands sell several roasts and sizes, and a recipe can differ between them.</li>
          <li><B>Label claims only.</B> Nothing here was lab tested, and no brand asked or paid to be listed.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">One Safety Note</H2><P>Mushroom coffee is a store product. Do not try to make your own from wild mushrooms you cannot name with certainty. To learn what these fungi look like in the woods, start with <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane</A>, <A href="/inonotus-obliquus-chaga">chaga</A> and <A href="/trametes-versicolor-turkey-tail">turkey tail</A>, or try the <A href="/">free mushroom identifier</A>.</P></Section>
    </ToolShell>
  )
}
