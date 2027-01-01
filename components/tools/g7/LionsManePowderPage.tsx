import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuPowderCalc, { type TrialAmount } from './SuPowderCalc'
import LabelTable from '@/components/tools/g6/LabelTable'
import { TRIALS, READ as TRIALS_READ, type Trial } from '@/components/tools/g6/trials'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g7-lions-powder.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, primary, fdcUrl } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { id: string; b: string; n: string; y: string; g: number | null; tsp: number | null; k: string; p: string; f: number; m: number; gr: number; x: number; bg: string; pol: string; org: number; oth: string; off: number }
const d = raw as unknown as { read: string; labels: number; n: number; brands: number; years: [string, string]; medianG: number; minG: number; maxG: number; servings: [number, number][]; tspLabels: number; tspMedian: number; tspMin: number; tspMax: number; share: Record<string, number>; old: number; rows: R[] }
const s = d.share; const n = d.n; const of = (v: number) => Math.round((100 * v) / n); const read = longDate(d.read); const fx = (v: number, dg = 1) => (Math.round(v * 10 ** dg) / 10 ** dg).toLocaleString('en-US', { maximumFractionDigits: dg })
const NIH = 'https://dsld.od.nih.gov/'
/* What each trial gave, from the paper or its PubMed summary (same trials as components/tools/g6/trials.ts). */
const FORM: Record<string, string> = { '18844328': 'dry powder in tablets', '32581767': 'mycelium in capsules', '36582308': 'powder baked into muffins', '38140277': 'extract', '38004235': 'powder in capsules', '40276537': '10:1 fruiting body extract', '43202155': 'fruiting body and mycelium in capsules', '42978868': 'powder in capsules' }
const lion = TRIALS.filter((t) => t.m.includes('lion') && t.m.length <= 2)
const amounts: TrialAmount[] = lion.filter((t): t is Trial & { mg: number } => t.mg !== null && t.id in FORM).map((t) => ({ id: t.id, y: t.y, mg: t.mg, who: t.who, len: t.len, form: FORM[t.id] }))
const byMg = [...amounts].sort((a, b) => a.mg - b.mg); const lo = byMg[0].mg / 1000; const hi = byMg[byMg.length - 1].mg / 1000
const res = (r: string) => lion.filter((t) => t.r === r).length
const lm = primary('lions-mane'); const dried = nutrition.foods.find((x) => x.form === 'dried') as (typeof nutrition.foods)[number]
const fresh = (100 - dried.n.water) / (100 - lm.n.water)
const one = d.servings.find((x) => x[0] === 1)?.[1] ?? 0; const below = amounts.filter((t) => t.mg > d.medianG * 1000).length
const DESC = `Lion's mane powder labels compared: ${n} powders from ${d.brands} brands. ${s.fruit} name the fruiting body, ${s.myc} mycelium, ${s.nopart} neither. With a serving calculator against trial amounts.`
const faq: Faq[] = [
  { q: "What is lion's mane powder?", a: `It is dried lion's mane that has been ground, or an extract of it dried to a powder. The label decides which. Of the ${n} powders we read, ${s.whole} are plain powder and ${s.extract} are extracts. ${s.fruit} name the fruiting body, ${s.myc} name mycelium and ${s.nopart} do not say which part is inside.` },
  { q: "How much lion's mane powder do people take a day?", a: `Labels and trials do not agree, and no official amount exists. The middle serving on the labels is ${fx(d.medianG)} g. The human trials gave ${fx(lo)} to ${fx(hi)} g a day, and ${below} of the ${amounts.length} gave more than that middle serving. That is what trials used, not advice.` },
  { q: "What are the benefits of lion's mane mushroom powder?", a: `They are not settled. In the ${lion.length} placebo-controlled trials we read, ${res('better')} showed a clear gain, ${res('mixed')} were mixed and ${res('none')} found nothing. The gains were mostly in older adults with memory trouble. No trial compared one store powder with another.` },
  { q: "Is lion's mane fruiting body better than mycelium?", a: 'No trial has compared the two head to head. They are different materials, and mycelium is often grown on oats or rice and dried with that grain, so part of the weight is grain. A label that names the part and prints a measured beta-glucan amount tells you the most.' },
  { q: "How much is a teaspoon of lion's mane powder?", a: `About ${fx(d.tspMedian)} g, going by the ${d.tspLabels} labels that print both grams and teaspoons. They range from ${fx(d.tspMin)} to ${fx(d.tspMax, 2)} g per teaspoon, because fine extracts and coarse powders pack differently. A small scale is more exact.` },
  { q: "How much fresh lion's mane makes a gram of powder?", a: `About ${fx(fresh)} g. USDA lists fresh lion's mane at ${fx(lm.n.water, 2)}% water and dried mushrooms at ${fx(dried.n.water)}%, so nearly nine tenths of the fresh weight is lost in drying. This holds for plain dried powder, not for extracts.` },
  { q: "Does lion's mane powder have side effects?", a: "Trials recorded few: belly discomfort, nausea and skin rash in the longest one. The FDA also holds reports from users, which are complaints and not proof. Our page on lion's mane side effects lists both." },
]
export const lionsManePowderMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LionsManePowderPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const rows = d.rows.map((r) => ({ id: r.id, b: r.b, n: r.n, c: [r.g ? `${fx(r.g, 2)} g${r.tsp ? `, ${fx(r.tsp, 2)} tsp` : ''}` : '', r.k, r.p, r.bg, r.pol, r.org ? 'Yes' : '', r.oth, r.off ? `${r.y}, off the market` : r.y], t: [r.f && 'f', r.m && 'm', r.gr && 'g', r.x ? 'x' : 'w', (r.bg || r.pol) && 'n', r.org && 'o', !r.f && !r.m && 'none', r.off && 'old'].filter(Boolean) as string[] }))
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: "Lion's Mane Powder", faq, dataset: { name: "Label facts for lion's mane powders in the US", description: DESC, variables: ['Brand', 'Product', 'Serving in grams', 'Extract or plain powder', 'Mushroom part', 'Beta-glucans', 'Polysaccharides', 'Organic', 'Other ingredients', 'Label year'], keywords: ["lion's mane powder", 'lion mushroom powder', "lion's mane mushroom powder", 'lions mane extract powder'], creditTo: NIH } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: "Lion's mane powder serving calculator", url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Lion's Mane Powder" badges={['Serving Calculator', `${n} powders compared`, 'NIH label data']} updated={shortDate(d.read)} schema={schema}>
      <P><B>Lion&apos;s mane powder is dried, ground lion&apos;s mane or a dried extract of it, and the {n} powders in the NIH label database differ on every point that matters: {s.fruit} name the fruiting body, {s.myc} name mycelium, and {s.nopart} do not say which part is inside.</B> Servings run from {fx(d.minG)} g to {fx(d.maxG)} g. Only {s.measured} print a measured amount of beta-glucans or polysaccharides. Enter your label below to see your grams a day next to what the human trials used.</P>
      <SuPowderCalc trials={amounts} tsp={d.tspMedian} tspLow={d.tspMin} tspHigh={d.tspMax} fresh={fresh} />
      <Takeaways>
        <li><B>Part used:</B> {s.fruit} of {n} name the fruiting body, {s.myc} mycelium ({s.both} name both) and {s.nopart} neither. {s.grain} name the oats or rice the mycelium grew on.</li>
        <li><B>Extract or plain:</B> {s.extract} are extracts, {s.ratio} of them with a ratio from 1:1 to 50:1. {s.whole} are plain powder.</li>
        <li><B>Serving:</B> {one} of {n} labels set it at 1 g. The trials gave {fx(lo)} to {fx(hi)} g a day.</li>
        <li><B>Measured content:</B> {s.beta} print beta-glucans and {s.poly} print polysaccharides. The other {n - s.measured} print no measured compound.</li>
        <li><B>Organic:</B> {s.organic} of {n} carry an organic claim.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">How Do Lion&apos;s Mane Powders Compare?</H2>
        <P><B>Search by brand, or filter by what the label says.</B> Each name opens the government copy of the label. A blank cell means the label does not print that item.</P>
        <LabelTable rows={rows} head={['Serving', 'Kind', 'Part used', 'Beta-glucans', 'Polysaccharides', 'Organic', 'Other ingredients', 'Label year']} filters={[['f', 'Fruiting body named'], ['m', 'Mycelium named'], ['g', 'Grain named'], ['none', 'Part not stated'], ['x', 'Extract'], ['w', 'Plain powder'], ['n', 'Prints a measured compound'], ['o', 'Organic'], ['old', 'No longer on the market']]} />
        <P>The table holds {n} products on the market and {d.old} older labels kept for reference. The counts on this page use the {n}.</P>
      </Section>
      <Section>
        <H2 id="part">Is Lion&apos;s Mane Powder Made From the Mushroom or the Mycelium?</H2>
        <P><B>It depends on the jar, and {of(s.nopart)}% of labels do not tell you.</B> The fruiting body is the white, shaggy mushroom. Mycelium is the thread-like growth underneath, and for supplements it is usually raised on grain.</P>
        <Bullets>
          <li><B>Mycelium on grain:</B> {s.grain} labels name brown rice or oats in the ingredient itself, with wording such as &quot;fermented brown rice biomass&quot; or &quot;cultured on organic oats&quot;. The weight on the label covers fungus and grain together.</li>
          <li><B>Fruiting body:</B> {s.fruit} labels say fruiting body, fruit body or sporocarp. One of them lists &quot;fruit body, primordia, spores and extracellular compounds&quot; in a single line.</li>
          <li><B>No grain claims:</B> one label names no part but states &quot;no added fillers, starch, grains or mycelium&quot;.</li>
          <li><B>Extract ratios:</B> 8:1, 20:1 and 50:1 tell you how much mushroom went in. They do not tell you how much of any compound came out.</li>
          <li><B>Fillers:</B> {s.other} labels list another ingredient. One extract powder lists dextrin, which is made from starch. The others are the grain.</li>
        </Bullets>
        <P>The terms are explained one by one in the <To slug="/mushroom-complex">mushroom complex label decoder</To>, and the wider powder aisle is in <To slug="/mushroom-powder">mushroom powder decoded</To>.</P>
      </Section>
      <Section>
        <H2 id="trials">How Much Lion&apos;s Mane Did the Human Trials Use?</H2>
        <P><B>From {fx(lo)} to {fx(hi)} g a day, in {amounts.length} trials that state an amount.</B> This is a record of what researchers gave. It is not a recommended amount, and the forms differ.</P>
        <Table head={['Trial', 'Amount a day', 'Form', 'People', 'Length']}>{byMg.map((t) => (<Row key={t.id}><td className={td}><A href={`https://pubmed.ncbi.nlm.nih.gov/${t.id}/`}>PubMed, {t.y}</A></td><td className={td} style={strong}>{fx(t.mg / 1000, 2)} g</td><td className={td} style={{ minWidth: 150 }}>{t.form}</td><td className={td} style={{ minWidth: 170 }}>{t.who}</td><td className={td}>{t.len}</td></Row>))}</Table>
        <P>{below} of the {amounts.length} trials gave more than the {fx(d.medianG)} g that the middle label calls a serving. Results are in <To slug="/mushroom-coffee-benefits">what the human trials found</To>, and the coffee version of this comparison is in <To slug="/lions-mane-coffee">lion&apos;s mane coffee by brand</To>.</P>
      </Section>
      <Section>
        <H2 id="benefits">What Are the Benefits of Lion&apos;s Mane Mushroom Powder?</H2>
        <P><B>A few small trials point to modest gains in memory or mood, and as many found little or nothing.</B> Of the {lion.length} placebo-controlled trials we read, {res('better')} showed a clear gain, {res('mixed')} were mixed and {res('none')} found no effect. The clearest gains came in adults over 40 or 50 with memory complaints, not in healthy students. None of the trials tested a specific store powder against another, so a label cannot borrow a trial&apos;s result.</P>
        <P>The other side is on our page about <To slug="/lions-mane-side-effects">lion&apos;s mane side effects</To>.</P>
      </Section>
      <Section>
        <H2 id="kitchen">How Much Fresh Lion&apos;s Mane Is in a Gram of Powder?</H2>
        <P><B>About {fx(fresh)} g of fresh mushroom for each gram of plain dried powder.</B> USDA lists <A href={fdcUrl(lm.fdcId)}>fresh lion&apos;s mane</A> at {fx(lm.n.water, 2)}% water and <A href={fdcUrl(dried.fdcId)}>dried shiitake</A>, the dried mushroom in our USDA set, at {fx(dried.n.water)}%. So a 1 g serving stands for about {fx(fresh / 28.35, 2)} ounces of fresh mushroom, and a pound of fresh lion&apos;s mane dries down to about {fx(453.6 / fresh, 0)} g of powder. To cook with the fresh mushroom, see <To slug="/how-to-cook-lions-mane">how to cook lion&apos;s mane</To> and <To slug="/lions-mane-mushroom-nutrition-facts">its nutrition facts</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href={NIH}>NIH Dietary Supplement Label Database</A>, read {read}. We took every powder marked on the market whose only active ingredient is lion&apos;s mane: {d.labels} labels. Package sizes and older versions of the same product count once, which leaves {n} products from {d.brands} brands.</li>
          <li><B>Age:</B> the labels were entered from {d.years[0]} to {d.years[1]}. A product may have changed since.</li>
          <li><B>Left out:</B> capsules, liquids, drink mixes, creamers and blends with other mushrooms or herbs.</li>
          <li><B>Reading:</B> a program read the ingredient lines and label statements, and we checked every row by hand. &quot;Extract&quot; is taken from the printed ingredient name. The label is the maker&apos;s claim, not a lab result.</li>
          <li><B>Teaspoons:</B> {d.tspLabels} labels print a serving in both grams and teaspoons. Their middle value is {fx(d.tspMedian)} g per teaspoon.</li>
          <li><B>Trial amounts:</B> PubMed, read {longDate(TRIALS_READ)}, from the same trials as our benefits page. Two trials that give no amount in the summary are not in the calculator.</li>
          <li><B>Water content:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>. The fresh-to-dry figure assumes powder as dry as USDA&apos;s dried shiitake.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Before You Buy</H2><P>Compare labels on three points: the part used, a serving in grams, and a measured beta-glucan figure. If you take medicine, are pregnant or have a mushroom allergy, ask your doctor or pharmacist first. This page compares labels and is not medical advice. To know the fungus itself, read our <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane guide</A>, check <To slug="/lions-mane-look-alikes">its look-alikes</To>, or grow your own with a <A href="/lions-mane-mushroom-grow-kit">lion&apos;s mane grow kit</A>.</P></Section>
    </ToolShell>
  )
}
