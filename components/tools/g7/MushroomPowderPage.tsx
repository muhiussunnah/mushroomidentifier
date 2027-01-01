import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuDryCalc, { type DryType } from './SuDryCalc'
import SuPowderDecoder from './SuPowderDecoder'
import { PTERMS } from './SuPowderTerms'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g7-powder.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, TYPES, primary, fdcUrl } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const d = raw as unknown as { read: string; allPowders: number; mushroomOnly: number; n: number; brands: number; years: [string, string]; single: number; mix: number; withGrams: number; medianG: number; tspLabels: number; tspMedian: number; tspLow: number; tspHigh: number; tspMin: number; tspMax: number; terms: Record<string, number>; cross: { orgNoPart: number; extractNoNumber: number; mycNoGrain: number; medianExtractG: number; medianPlainG: number; fullGrain: number; anyNumber: number; ratios: [number, number][] }; species: [string, number][]; singleSpecies: [string, number][] }
const t = d.terms; const n = d.n; const pct = (v: number) => Math.round((100 * v) / n); const read = longDate(d.read)
const fx = (v: number, dg = 1) => (Math.round(v * 10 ** dg) / 10 ** dg).toLocaleString('en-US', { maximumFractionDigits: dg })
const dried = nutrition.foods.find((x) => x.form === 'dried') as (typeof nutrition.foods)[number]; const dryWater = dried.n.water
const types: (DryType & { id: number })[] = TYPES.map((x) => { const f = primary(x.key); return { key: x.key, name: x.name, water: f.n.water, id: f.fdcId } })
const ratio = (w: number) => (100 - dryWater) / (100 - w)
const sorted = [...types].sort((a, b) => ratio(a.water) - ratio(b.water)); const least = sorted[0]; const most = sorted[sorted.length - 1]
const shiitake = types.find((x) => x.key === 'shiitake') as (typeof types)[number]; const white = types.find((x) => x.key === 'white') as (typeof types)[number]
const CSU = 'https://apps.chhs.colostate.edu/preservesmart/produce/drying/mushrooms'; const CLEMSON = 'https://hgic.clemson.edu/factsheet/drying-vegetables/'; const NCHFP = 'https://nchfp.uga.edu/how/dry/general-information-drying/packaging-and-storing-dried-foods/'
const NDSU = 'https://www.ndsu.edu/agriculture/sites/default/files/2022-12/fn1588.pdf'; const NIH = 'https://dsld.od.nih.gov/'; const LAW = 'https://www.law.cornell.edu/cfr/text/21/101.36'; const FDA = 'https://www.fda.gov/food/dietary-supplements/how-report-problem-dietary-supplements'
const ratios = d.cross.ratios; const rLo = ratios[0][0]; const rHi = ratios[ratios.length - 1][0]
const DESC = `Mushroom powder decoded: ${fx(ratio(least.water))} to ${fx(ratio(most.water))} lb of fresh mushrooms make 1 lb of powder (USDA), and only ${pct(t.betaNum)}% of ${n} supplement powders print a beta-glucan amount.`
const faq: Faq[] = [
  { q: 'What is mushroom powder?', a: `Mushroom powder is dried mushroom ground fine, or a mushroom extract dried to a powder. Two different products share the name. Cooking powders, such as porcini or shiitake powder, are foods used for flavor. Supplement powders, such as reishi, lion's mane or chaga, are sold by the gram with a Supplement Facts panel.` },
  { q: 'How do you make mushroom powder?', a: 'Slice cleaned mushrooms about a quarter inch thick and dry them at 140°F until they are brittle. Colorado State University Extension gives 8 to 10 hours in a dehydrator and up to twice that in an oven. Cool them, then grind in a blender, food processor or food mill and store the powder in an airtight jar.' },
  { q: 'How much fresh mushroom makes a pound of powder?', a: `Between ${fx(ratio(least.water))} and ${fx(ratio(most.water))} pounds, depending on the kind. Shiitake takes about ${fx(ratio(shiitake.water))} pounds and white button about ${fx(ratio(white.water))}, because button mushrooms hold more water. The figures come from USDA water content.` },
  { q: 'Is organic mushroom powder better?', a: `Organic tells you how the mushroom was farmed, and nothing about the part used or the amount. ${t.organic} of the ${n} supplement powders we read carry an organic claim, and ${d.cross.orgNoPart} of those do not name fruiting body or mycelium. Read the rest of the label the same way for either kind.` },
  { q: 'How much does a teaspoon of mushroom powder weigh?', a: `About ${fx(d.tspMedian)} grams. ${d.tspLabels} powder labels print a serving in both grams and teaspoons, and most fall between ${fx(d.tspLow)} and ${fx(d.tspHigh)} grams per teaspoon. Fine extracts pack lighter or heavier than coarse ground mushroom, so weigh it if the amount matters.` },
  { q: 'What does fruiting body mean on mushroom powder?', a: `It means the powder was made from the mushroom itself, not from the root-like mycelium. ${t.fruit} of the ${n} supplement powders say fruiting body, ${t.myc} say mycelium and ${t.nopart} name neither.` },
  { q: 'Can you make powder from wild mushrooms?', a: 'Only from mushrooms an expert has identified. Clemson Extension warns that the toxins of poisonous mushrooms are not destroyed by drying or by cooking. Once a mushroom is ground, nobody can check what it was.' },
]
export const mushroomPowderMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomPowderPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: 'Mushroom Powder', faq, dataset: { name: 'Mushroom powder: fresh-to-powder yield by type and label terms on supplement powders', description: DESC, variables: ['Mushroom', 'Water content', 'Fresh weight per 100 g of powder', 'Powder from 1 lb fresh', 'Label term', 'Labels that print the term', 'Grams per teaspoon'], keywords: ['mushroom powder', 'organic mushroom powder', 'dried mushroom powder', 'how to make mushroom powder', 'what is mushroom powder'], creditTo: 'https://fdc.nal.usda.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Fresh to powder calculator and mushroom powder label decoder', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Powder" badges={['Yield Calculator', 'Label Decoder', `${n} powders read`]} updated={shortDate(d.read)} schema={schema}>
      <P><B>Mushroom powder is dried mushroom ground fine, and it takes {fx(ratio(least.water))} to {fx(ratio(most.water))} pounds of fresh mushrooms to make one pound of it.</B> Two products share the name. Cooking powders, such as porcini or shiitake, are foods that add savory flavor. Supplement powders, such as reishi, lion&apos;s mane and chaga, are sold by the gram for a claimed health effect. The calculator below does the fresh-to-dry math, and the decoder further down reads a supplement label.</P>
      <SuDryCalc types={types.map(({ id: _i, ...x }) => x)} dryWater={dryWater} tsp={d.tspMedian} tspLow={d.tspLow} tspHigh={d.tspHigh} />
      <Takeaways>
        <li><B>Yield:</B> 1 lb of fresh shiitake gives about {fx(453.6 / ratio(shiitake.water), 0)} g of powder. 1 lb of white button gives about {fx(453.6 / ratio(white.water), 0)} g.</li>
        <li><B>A teaspoon</B> of powder weighs about {fx(d.tspMedian)} g on the {d.tspLabels} labels that print both units.</li>
        <li><B>Part used:</B> {pct(t.nopart)}% of {n} supplement powders name neither fruiting body nor mycelium.</li>
        <li><B>Measured content:</B> {t.betaNum} powders ({pct(t.betaNum)}%) print a beta-glucan amount. {d.cross.extractNoNumber} of the {t.extract} extracts print no measured compound at all.</li>
        <li><B>Home drying:</B> 140°F for 8 to 10 hours in a dehydrator, says Colorado State University Extension.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="yield">How Much Fresh Mushroom Makes 100 g of Powder?</H2>
        <P><B>From about {fx(100 * ratio(least.water), 0)} g to {fx(100 * ratio(most.water), 0)} g, depending on how watery the mushroom is.</B> Each row uses the USDA water figure for that mushroom and {fx(dryWater)}% water for the dried product, which is what USDA lists for dried shiitake.</P>
        <Table head={['Mushroom', 'Water when fresh', 'Fresh for 100 g of powder', 'Powder from 1 lb fresh', 'Fresh to powder']}>{sorted.map((x) => (<Row key={x.key}><td className={td} style={strong}><A href={fdcUrl(x.id)}>{x.name}</A></td><td className={td}>{fx(x.water, 2)}%</td><td className={td}>{fx(100 * ratio(x.water), 0)} g ({fx((100 * ratio(x.water)) / 453.6, 1)} lb)</td><td className={td}>{fx(453.6 / ratio(x.water), 0)} g</td><td className={td}>{fx(ratio(x.water))} to 1</td></Row>))}</Table>
        <P>For cups, pieces and whole dried mushrooms, use the <To slug="/mushroom-conversion-calculator">mushroom conversion calculator</To>. What drying does to protein and calories per 100 g is in <To slug="/dried-mushroom-nutrition">dried mushroom nutrition</To>.</P>
      </Section>
      <Section>
        <H2 id="kinds">What Is Mushroom Powder: a Food or a Supplement?</H2>
        <P><B>Either one, and the facts panel tells you which.</B> A food carries a Nutrition Facts panel. A dietary supplement carries a Supplement Facts panel under <A href={LAW}>a separate label rule</A>, and the <A href={FDA}>FDA does not approve supplements</A> before they are sold.</P>
        <Table head={['', 'Cooking powder', 'Supplement powder']}>
          <Row><td className={td} style={strong}>Sold as</td><td className={td}>A food or seasoning</td><td className={td}>A dietary supplement</td></Row>
          <Row><td className={td} style={strong}>Panel on the pack</td><td className={td}>Nutrition Facts</td><td className={td}>Supplement Facts</td></Row>
          <Row><td className={td} style={strong}>Typical mushrooms</td><td className={td}>Porcini, shiitake and other kitchen mushrooms</td><td className={td}>{d.singleSpecies.slice(0, 5).map(([k, c]) => `${k} (${c})`).join(', ')} among {d.single} single-mushroom powders</td></Row>
          <Row><td className={td} style={strong}>Amount used</td><td className={td}>By the spoon, to taste</td><td className={td}>{fx(d.medianG)} g is the middle serving on {d.withGrams} labels</td></Row>
          <Row><td className={td} style={strong}>What to read</td><td className={td}>The ingredient list: mushroom only, or mushroom with salt and flavorings</td><td className={td}>Part used, extract or plain, and a measured compound</td></Row>
        </Table>
        <P>The {n} supplement powders come from the NIH label database, which holds {d.allPowders} powder labels that name one of seven common mushrooms. Most of those are pre-workout mixes, greens and drink powders with a little mushroom in them. {d.mushroomOnly} labels are mushroom and nothing else, and they belong to {n} products: {d.single} with one mushroom and {d.mix} blends.</P>
      </Section>
      <Section>
        <H2 id="decoder">How Do You Read a Mushroom Powder Label?</H2>
        <P><B>Tick the words on your jar to see what each one means and how common it is.</B></P>
        <SuPowderDecoder counts={t} n={n} />
        <Table head={['Word on the label', `Powders that print it, of ${n}`, 'Share']}>{[...PTERMS].sort((a, b) => t[b.k] - t[a.k]).map((x) => (<Row key={x.k}><td className={td} style={strong}>{x.name}</td><td className={td}>{t[x.k]}</td><td className={td}>{pct(t[x.k])}%</td></Row>))}
          <Row><td className={td} style={strong}>Neither fruiting body nor mycelium named</td><td className={td}>{t.nopart}</td><td className={td}>{pct(t.nopart)}%</td></Row>
        </Table>
        <Bullets>
          <li><B>Extract without a number:</B> {t.extract} powders are extracts, and {d.cross.extractNoNumber} of them print neither a beta-glucan nor a polysaccharide figure.</li>
          <li><B>Ratios:</B> {t.ratio} powders print one, from {rLo}:1 up to {rHi}:1. A bigger first number is not a measured strength.</li>
          <li><B>Grain:</B> {t.grain} powders name oats, rice or &quot;myceliated&quot; grain in the ingredient line. {d.cross.mycNoGrain} more say mycelium and do not name what it grew on.</li>
          <li><B>Full spectrum:</B> {t.full} powders use the phrase, and {d.cross.fullGrain} of those also name a grain.</li>
          <li><B>Serving:</B> the middle extract serving is {fx(d.cross.medianExtractG)} g, and the middle plain powder serving is {fx(d.cross.medianPlainG)} g.</li>
        </Bullets>
        <P>Capsules and multi-mushroom blends are decoded in <To slug="/mushroom-complex">mushroom complex supplements</To>. One mushroom at a time: <To slug="/lions-mane-powder">lion&apos;s mane powder labels</To> and <To slug="/reishi-supplements">reishi supplements</To>. How much human testing stands behind each mushroom is in <To slug="/functional-mushrooms">functional mushrooms by trial count</To>.</P>
      </Section>
      <Section>
        <H2 id="organic">Is Organic Mushroom Powder Different?</H2>
        <P><B>Only in how it was grown.</B> {t.organic} of the {n} supplement powders ({pct(t.organic)}%) carry an organic claim, so it is the rule and not a mark of a better product. {d.cross.orgNoPart} of those organic powders still do not say whether the fruiting body or the mycelium is inside. Judge an organic mushroom powder by the same three lines as any other: part, amount and a measured compound.</P>
      </Section>
      <Section>
        <H2 id="make">How Do You Make Mushroom Powder at Home?</H2>
        <P><B>Dry sliced mushrooms at 140°F until brittle, then grind them.</B> The steps below follow university extension guides for drying vegetables.</P>
        <Bullets>
          <li><B>Clean and slice.</B> Wipe or brush, rinse quickly, discard tough stalks and slice about a quarter inch thick. Small mushrooms can stay whole, per <A href={CSU}>Colorado State University Extension</A>. Clemson adds that mushrooms can be dried without blanching.</li>
          <li><B>Dry at 140°F (60°C)</B> in a dehydrator or oven, in single layers. Colorado State gives 8 to 10 hours in a dehydrator and up to twice as long in an oven. <A href={NDSU}>North Dakota State University</A> says an oven works only if it can hold 140 to 145°F.</li>
          <li><B>Go past leathery for powder.</B> The guides call dried mushrooms done when &quot;dry and leathery&quot;. <A href={CLEMSON}>Clemson Extension</A> says vegetables should be dried until brittle, at about 10% moisture. For powder, aim for that brittle stage.</li>
          <li><B>Grind.</B> Clemson notes that powders are made with a food mill, food processor or blender.</li>
          <li><B>Store</B> in a clean, dry, airtight jar in a cool, dark place. The <A href={NCHFP}>National Center for Home Food Preservation</A> gives 4 months to 1 year for dried foods and says vegetables keep about half as long as fruits. Check the jar for moisture and throw out anything moldy.</li>
        </Bullets>
        <P>Our guide on <A href="/how-to-dry-mushrooms">how to dry mushrooms</A> compares the methods step by step, and <To slug="/how-to-rehydrate-dried-mushrooms">how to rehydrate dried mushrooms</To> covers the way back. A single-mushroom version of this page is at <To slug="/shiitake-mushroom-powder">shiitake mushroom powder</To>.</P>
        <P><B>Wild mushrooms:</B> Clemson warns that &quot;the toxins of poisonous varieties of mushrooms are not destroyed by drying or by cooking&quot;. Powder only mushrooms that an expert has identified.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Water content:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>, raw record for each mushroom and the dried shiitake record. USDA has no record for porcini or for a finished powder, so every dried figure assumes {fx(dryWater)}% water.</li>
          <li><B>Labels:</B> <A href={NIH}>NIH Dietary Supplement Label Database</A>, read {read}: powders marked on the market that name reishi, shiitake, cordyceps, maitake, lion&apos;s mane, turkey tail or chaga, with no other active ingredient. Drink mixes are left out. Package sizes count once.</li>
          <li><B>Counting:</B> a program read the ingredient lines and label statements for each word. &quot;Extract&quot; and ratios are taken from the printed ingredient name. Labels were entered from {d.years[0]} to {d.years[1]}.</li>
          <li><B>Teaspoons:</B> {d.tspLabels} labels that print a serving in grams and in teaspoons. They span {fx(d.tspMin)} to {fx(d.tspMax)} g per teaspoon.</li>
          <li><B>Drying:</B> <A href={CSU}>Colorado State University Extension, Preserve Smart</A>, <A href={CLEMSON}>Clemson HGIC 3085</A>, updated June 10, 2024, and <A href={NDSU}>NDSU FN1588</A>, all read {read}.</li>
          <li><B>Not covered:</B> cooking powders are not in the supplement database, so we have no label counts for them.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Before You Grind or Buy</H2><P>Cooking powder is a pantry item. Supplement powder is not a medicine, and if you take medicine or are pregnant, ask your doctor or pharmacist before using one. For wild mushrooms, check your find with the <A href="/">free mushroom identifier</A> and a local expert before it goes anywhere near a dehydrator.</P></Section>
    </ToolShell>
  )
}
