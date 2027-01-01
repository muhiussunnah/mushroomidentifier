import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrBlendSplit, { type SplitRow } from './DrBlendSplit'
import { READ, pack, nih, FDA_CAF } from './DrBrandLabels'
import { TRIALS } from '@/components/tools/g6/trials'
import fda from '@/lib/data/g6-coffee-effects.json'
import To from '@/components/tools/g5/To'
import { fx } from '@/components/tools/g6/kmath'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const r = pack('ryze-med'); const rd = pack('ryze-dark'); const rn = pack('ryze-nih'); const read = longDate(READ)
const TOTAL = 2000; const EVEN = TOTAL / r.mushrooms.length
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
/* Daily amounts in the placebo-controlled trials of one mushroom alone (g6/trials.ts). lo and hi name the trial they come from. */
const alone = (k: string) => TRIALS.filter((t) => t.m.length === 1 && t.m[0] === k).length
const RANGE: (SplitRow & { loId: string; hiId: string })[] = [
  { k: 'lion', name: "Lion's mane", lo: 1000, hi: 10000, n: alone('lion'), loId: '38140277', hiId: '36582308' },
  { k: 'cord', name: 'Cordyceps', lo: 1000, hi: 4000, n: alone('cord'), loId: '20804368', hiId: '27408987' },
  { k: 'reishi', name: 'Reishi', lo: 500, hi: 6000, n: alone('reishi'), loId: '39241163', hiId: '33265969' },
]
const ryzeReports = (fda as unknown as { rows: { p: string }[] }).rows.filter((x) => x.p.startsWith('RYZE')).length
const LINES: { what: string; is: string; amount: string }[] = [
  { what: 'Organic instant coffee', is: 'Brewed coffee dried into a powder that dissolves. It is where the caffeine comes from.', amount: 'Not stated' },
  { what: 'Cordyceps', is: 'An orange, club-shaped fungus.', amount: 'Not stated' },
  { what: 'Reishi', is: 'A hard, shiny bracket fungus that grows on wood.', amount: 'Not stated' },
  { what: 'King trumpet', is: 'A thick-stemmed oyster mushroom sold fresh in grocery stores.', amount: 'Not stated' },
  { what: 'Shiitake', is: 'The brown-capped cooking mushroom.', amount: 'Not stated' },
  { what: 'Turkey tail', is: 'A thin, striped bracket fungus that grows on dead wood.', amount: 'Not stated' },
  { what: "Lion's mane", is: 'A white, shaggy mushroom with hanging spines.', amount: 'Not stated' },
  { what: 'All six mushrooms together', is: 'Listed as the RYZE SUPER6 mushroom blend, organic.', amount: `${fx(TOTAL)} mg per serving, stated in the listing` },
  { what: 'Acacia fiber', is: 'A soluble fiber from the sap of acacia trees, also called gum acacia.', amount: 'Not stated' },
  { what: 'Inulin fiber', is: 'A soluble plant fiber. The label does not name the plant.', amount: 'Not stated' },
  { what: 'Tapioca fiber', is: 'A fiber made from cassava starch.', amount: 'Not stated' },
]
const MISSING = [
  ['Milligrams of each mushroom', 'One total for six. The facts panel NIH holds from 2023 prints no mushroom amount at all.'],
  ['Fruiting body or mycelium', 'Not stated. The listing says the mushrooms are grown organically in the USA.'],
  ['Extract or plain powder', 'Not stated. No extract ratio and no beta-glucan percentage.'],
  ['How much coffee', `Not stated. Mushrooms take about ${fx(TOTAL / 1000)} g of the ${fx(r.g)} g scoop, and coffee and fiber share the rest.`],
  ['Caffeine on the facts panel', `Not there. "About ${r.caf} mg" (medium) and "about ${rd.caf} mg" (dark) appear only in the listing text.`],
  ['Allergen statement', 'None on the listings we read.'],
]
const DESC = `Ryze ingredients line by line: instant coffee, ${r.mushrooms.length} mushrooms (${fx(TOTAL)} mg together) and 3 fibers. See what the label leaves out and how it compares with trial amounts.`
const faq: Faq[] = [
  { q: 'What are the ingredients in Ryze mushroom coffee?', a: `The bag we read lists organic instant coffee, an organic blend of six mushrooms (cordyceps, reishi, king trumpet, shiitake, turkey tail and lion's mane) and a prebiotic blend of acacia, inulin and tapioca fiber. An older label lists coconut milk and MCT oil in place of the fibers.` },
  { q: 'How much mushroom is in a serving of Ryze?', a: `The listing states ${fx(TOTAL)} mg of mushrooms per serving for all six together. It gives no amount for any single mushroom. An even split would be about ${fx(EVEN)} mg each, but the label does not say the split is even.` },
  { q: 'How much caffeine is in Ryze?', a: `About ${r.caf} mg a serving for the medium roast and about ${rd.caf} mg for the dark roast, by the store listings. The figure is not on the facts panel. An 8 ounce cup of brewed coffee has about 95 mg in USDA data.` },
  { q: 'Is Ryze legit?', a: `It is a real product with a real label: Target stocks it, and the NIH label database holds a copy of its label. Whether it does what the ads say is a different question. We found no published trial of RYZE itself, and the label does not print enough to compare it with the trials of its mushrooms.` },
  { q: 'Does Ryze have coconut or MCT oil?', a: `The label NIH entered in ${shortDate(rn.d).slice(-4)} lists organic coconut milk and organic MCT oil. The Target bags we read on ${read} list neither. Recipes differ between packs, so read the ingredient list on the bag you buy if coconut matters to you.` },
  { q: 'Does Ryze contain sugar, dairy or gluten?', a: `The Target listing shows 0 g of sugars and 0 g of added sugars, and its highlights say gluten free, no added sugars and vegan. Those are the seller's statements. The listings carry no allergen line.` },
  { q: 'Have people reported side effects from Ryze?', a: `FDA files hold ${ryzeReports} reports that name a RYZE coffee as the suspected product. A report is a complaint, not proof that the coffee was the cause. Our side effects page lists each one.` },
]
export const ryzeIngredientsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RyzeIngredientsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Ryze Ingredients', faq, dataset: { name: 'RYZE mushroom coffee label, line by line', description: DESC, variables: ['Ingredient', 'What it is', 'Amount stated', 'What is not disclosed', 'Trial amounts'], keywords: ['ryze ingredients', 'ryze mushroom coffee ingredients', 'is ryze legit'], creditTo: 'https://dsld.od.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom blend split calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Ryze Ingredients" badges={['Label Decoder', `${LINES.length} lines read`]} updated={shortDate(READ)} schema={schema}>
      <P><B>RYZE mushroom coffee lists three things: instant coffee, a blend of {r.mushrooms.length} mushrooms stated at {fx(TOTAL)} mg per serving, and three plant fibers.</B> That is the retail bag we read on {read}. The label does not say how much of each mushroom is inside, which part of the mushroom is used, or how much coffee you get. An older RYZE label has coconut milk and MCT oil where the fibers are now.</P>
      <Takeaways>
        <li><B>One number for six mushrooms:</B> {fx(TOTAL)} mg. An even split would be about {fx(EVEN)} mg each.</li>
        <li><B>Scoop:</B> about {fx(r.g)} g, {r.kcal} calories, {r.carb} g of carbohydrate with {r.fiber} g of fiber, {r.protein} g of protein, {r.fat} g of fat.</li>
        <li><B>Caffeine:</B> about {r.caf} mg medium roast, about {rd.caf} mg dark roast. Neither figure is on the facts panel.</li>
        <li><B>Two recipes exist.</B> The {shortDate(rn.d).slice(-4)} label at NIH: {rn.kcal} calories, {rn.fat} g fat, with coconut milk and MCT oil.</li>
        <li><B>Trials used more.</B> Lion&apos;s mane trials gave {fx(RANGE[0].lo)} mg a day or more, about three times an even share of the blend.</li>
      </Takeaways>
      <Section>
        <H2 id="label">What Is in RYZE, Line by Line?</H2>
        <P><B>Ingredients are listed from most to least by weight, so coffee comes first.</B> This is the medium roast bag. The dark roast lists the same things.</P>
        <Table head={['On the label', 'What it is', 'Amount stated']}>{LINES.map((x) => (<Row key={x.what}><td className={td} style={{ ...strong, minWidth: 130 }}>{x.what}</td><td className={td} style={{ minWidth: 220 }}>{x.is}</td><td className={td} style={x.amount === 'Not stated' ? {} : strong}>{x.amount}</td></Row>))}</Table>
        <P>The nutrition panel adds: {r.kcal} calories, {r.fat} g total fat, 0 mg sodium, {r.carb} g total carbohydrate, {r.fiber} g dietary fiber, 0 g sugars, {r.protein} g protein, 0.2 mg iron and 90 mg potassium per tablespoon. The bag holds {r.servings} servings.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="split">How Much of Each Mushroom Could That Be?</H2>
        <P><B>Nobody outside the company knows, because a blend total hides the split.</B> US label rules do not require a weight for each ingredient. Choose a mushroom and the share you are willing to assume, and compare it with what trials gave people.</P>
        <DrBlendSplit total={TOTAL} caf={r.caf as number} rows={RANGE.map(({ k, name, lo, hi, n }) => ({ k, name, lo, hi, n }))} mushrooms={r.mushrooms.length} />
      </Section>
      <Section>
        <H2 id="missing">What Does the RYZE Label Leave Out?</H2>
        <P><B>Six things a careful buyer would look for.</B> Most are not required by law, and many mushroom coffees leave out the same ones.</P>
        <Table head={['Not on the label', 'What we found instead']}>{MISSING.map(([a, b]) => (<Row key={a}><td className={td} style={{ ...strong, minWidth: 150 }}>{a}</td><td className={td}>{b}</td></Row>))}</Table>
        <P>Why the part matters: mycelium is often dried together with the grain it grew on, so some of a blend&apos;s weight can be grain. A label that names the part and the extract tells you more. Our <To slug="/what-is-mushroom-coffee">mushroom coffee label table</To> shows which brands print these details.</P>
      </Section>
      <Section>
        <H2 id="trials">How Does the Blend Compare With Human Trials?</H2>
        <P><B>An even share of the blend, about {fx(EVEN)} mg, is below the smallest daily amount these trials used for any one mushroom.</B> The trial figures come from the placebo-controlled studies in our <To slug="/mushroom-coffee-benefits">mushroom coffee benefits</To> table. None of them tested RYZE or any mushroom coffee.</P>
        <Table head={['Mushroom', 'Daily amount in trials', 'Even share of the RYZE blend', 'Cups to reach the lowest trial amount']}>
          {RANGE.map((x) => (<Row key={x.k}><td className={td} style={strong}>{x.name}</td><td className={td}><A href={`${PM}${x.loId}/`}>{fx(x.lo)} mg</A> to <A href={`${PM}${x.hiId}/`}>{fx(x.hi)} mg</A></td><td className={td}>{fx(EVEN)} mg</td><td className={td}>{fx(x.lo / EVEN, 1)}</td></Row>))}
          <Row><td className={td} style={strong}>Turkey tail</td><td className={td}><A href={`${PM}41620671/`}>12,000 mg</A>, mixed with another fungus, in one trial</td><td className={td}>{fx(EVEN)} mg</td><td className={td}>Cannot be worked out</td></Row>
          <Row><td className={td} style={strong}>Shiitake, king trumpet</td><td className={td}>Not in our trial table</td><td className={td}>{fx(EVEN)} mg</td><td className={td}>-</td></Row>
        </Table>
        <P>Three cups of the medium roast would be about {fx(3 * (r.caf as number))} mg of caffeine, and the <A href={FDA_CAF}>FDA</A> cites 400 mg a day for most adults. The table is arithmetic, not a reason to drink more. An extract and a plain powder are also not equal gram for gram, and the label does not say which one RYZE uses.</P>
      </Section>
      <Section>
        <H2 id="old">Why Do Some RYZE Labels List Coconut Milk and MCT Oil?</H2>
        <P><B>Because there are at least two recipes.</B> The <A href={nih(305287)}>label copy NIH entered on {longDate(rn.d)}</A> reads: {rn.ing.join(', ')}. Its panel shows a {rn.g} g serving, {rn.servings} servings, {rn.kcal} calories, {rn.fat} g of fat, {rn.carb} g of carbohydrate and {rn.fiber} g of fiber, and no mushroom amount. MCT oil is a fat, usually made from coconut. The <A href={r.u}>Target bag</A> has {r.fat} g of fat and no coconut on the list. If you avoid coconut, check the bag in your hand.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Current bag:</B> Target listings of the <A href={r.u}>medium roast</A> and <A href={rd.u}>dark roast</A>, 4.2 oz, read {read}. A listing is typed in by the seller and can differ from the printed bag.</li>
          <li><B>Older label:</B> <A href={nih(305287)}>NIH Dietary Supplement Label Database, label 305287</A>, with the label image.</li>
          <li><B>Brand site:</B> the <A href="https://www.ryzesuperfoods.com/products/mushroom-coffee">RYZE product page</A>, opened in a browser on {read}, showed no ingredient list or facts panel as text, so the label lines here come from the store listing and the NIH copy. Bags sold by the brand may carry a different recipe.</li>
          <li><B>Scoop weight:</B> the bag weight (4.2 oz) divided by {r.servings} servings. The older label prints 6 g.</li>
          <li><B>Trials:</B> PubMed, as listed in our benefits table. &quot;Alone&quot; means the trial gave one mushroom, not a mix.</li>
          <li><B>FDA reports:</B> <A href="https://open.fda.gov/apis/food/event/">openFDA food events</A>, counted for our <To slug="/mushroom-coffee-side-effects">side effects page</To>.</li>
          <li><B>No lab tests, no paid place.</B> Every figure is a label or listing claim.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Compare Before You Buy</H2><P>See how RYZE sits next to its closest rival in <To slug="/ryze-vs-everyday-dose">RYZE vs Everyday Dose</To>, or look up other brands in the <To slug="/mushroom-coffee-caffeine">caffeine chart</To>. If you take medicine or are pregnant, ask your pharmacist or doctor before you start any mushroom product.</P></Section>
    </ToolShell>
  )
}
