import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsVegCompare from '@/components/tools/g7/KsVegCompare'
import { VEG_NUTRIENTS, SPINACH, placeAmong, num, type VegFood } from '@/components/tools/g7/KsVegData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { rawByType, primary, fdcUrl, ordinal } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-ks-vegetable.json'

const data = raw as unknown as { checked: string; mushroomRecords: number; mushroomCategories: Record<string, number>; foods: VegFood[] }
const CHECKED = data.checked
const NCBI = 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=5341', PNAS = 'https://pubmed.ncbi.nlm.nih.gov/8265589/', DGA = 'https://www.dietaryguidelines.gov/sites/default/files/2020-12/Dietary_Guidelines_for_Americans_2020-2025.pdf', CFR = 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-C/section-101.44', AMS = 'https://www.ams.usda.gov/grades-standards/vegetables', NMSU = 'https://pubs.nmsu.edu/_e/E139/index.html', FDC = 'https://fdc.nal.usda.gov/', KALAC = 'https://pubmed.ncbi.nlm.nih.gov/23172575/'
const mush = rawByType().map((x) => ({ k: x.t.key, l: x.t.name, fdcId: x.f.fdcId, n: x.f.n }))
const white = primary('white')
const twenty = data.foods.filter((f) => f.group === 'veg' && f.fdcId !== SPINACH)
const beef = data.foods.find((f) => f.fdcId === 174031) as VegFood
const rank = VEG_NUTRIENTS.map((x) => { const v = white.n[x.key] ?? 0; const top = [...twenty].sort((a, b) => (b.n[x.key] ?? 0) - (a.n[x.key] ?? 0))[0]; return { ...x, v, place: placeAmong(v, twenty.map((t) => t.n[x.key] ?? 0)), top } })
const firsts = rank.filter((r) => r.place === 1 && r.key !== 'vitD').map((r) => r.label.replace(/ \(.*/, '').toLowerCase())
const place = (k: string) => (rank.find((r) => r.key === k) as { place: number }).place
const cat = Object.keys(data.mushroomCategories)[0]
const cup = white.portions.find((p) => p.label.startsWith('1 cup, pieces')) as { g: number }
const cupWhole = white.portions.find((p) => p.label.startsWith('1 cup, whole')) as { g: number }
const SYSTEMS: { s: string; a: string; d: React.ReactNode; u: string; who: string }[] = [
  { s: 'Biology', a: 'Not a plant, not a vegetable', d: 'Kingdom Fungi. The lineage of the white button mushroom runs Eukaryota, Opisthokonta, Fungi, Basidiomycota, Agaricales. Opisthokonta is the branch fungi share with animals.', u: NCBI, who: 'NCBI Taxonomy' },
  { s: 'US dietary guidance', a: 'Vegetable', d: 'The Dietary Guidelines for Americans list mushrooms in the Vegetables group, subgroup "Other Vegetables", next to asparagus, cauliflower, celery and onions. The 2,000-calorie pattern calls for 4 cups of other vegetables a week.', u: DGA, who: 'USDA and HHS' },
  { s: 'FDA food labeling', a: 'Vegetable', d: 'Mushrooms are named among "the 20 most frequently consumed raw vegetables" in the nutrition labeling rule for raw produce.', u: CFR, who: '21 CFR 101.44(b)' },
  { s: 'USDA food database', a: 'Vegetable', d: `All ${data.mushroomRecords} mushroom records in the SR Legacy release are filed under "${cat}".`, u: FDC, who: 'FoodData Central, our count' },
  { s: 'USDA grade standards', a: 'Vegetable', d: 'The US grade standards for mushrooms (U.S. No. 1, U.S. No. 2) sit in the Agricultural Marketing Service list of vegetable standards.', u: AMS, who: 'USDA AMS' },
]
const DESC = `Mushrooms are fungi, not plants, but USDA and FDA count them as vegetables. See all ${SYSTEMS.length} classifications and compare ${mush.length} mushrooms with ${twenty.length + 1} vegetables and 2 meats.`
const faq: Faq[] = [
  { q: 'Are mushrooms vegetables?', a: 'In biology, no. Mushrooms are fungi, a kingdom of their own. In nutrition and food law, yes: the Dietary Guidelines for Americans place mushrooms in the Vegetables group under "Other Vegetables", and FDA lists them among the 20 most frequently consumed raw vegetables.' },
  { q: 'Are mushrooms a plant?', a: 'No. Plants make their food from sunlight. Fungi cannot, and they are built differently: a 2013 review names chitin and glycogen among the main carbohydrates of mushrooms, where plants use cellulose and starch. A 1993 study of 25 proteins found that fungi and animals are each other\'s closest relatives, with plants on a separate branch.' },
  { q: 'Are mushrooms a fruit?', a: 'No. A fruit grows from the flower of a plant and carries seeds. A mushroom is the spore-bearing body of a fungus, often called a fruiting body, but it has no flower and no seeds.' },
  { q: 'What are mushrooms, then?', a: 'The above-ground, spore-making part of a fungus. The main body of the fungus is the mycelium, a web of fine threads in soil, wood or compost. The white button mushroom, Agaricus bisporus, sits in the kingdom Fungi, phylum Basidiomycota, order Agaricales.' },
  { q: 'Do mushrooms count as a serving of vegetables?', a: `Yes. Under the MyPlate rule, 1 cup of raw or cooked vegetables counts as 1 cup from the Vegetable Group, and mushrooms are in that group. USDA weighs a cup of raw white mushroom slices at ${cup.g} grams.` },
  { q: 'Are mushrooms a protein or a vegetable?', a: `A vegetable, in US dietary guidance. Raw white mushrooms have ${num(white.n.protein)} grams of protein per 100 grams in USDA data, which is ${ordinal(place('protein'))} among the 20 most eaten raw vegetables but far below broiled 90% lean ground beef at ${num(beef.n.protein)} grams.` },
]
export const vegetableMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function VegetablePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Are Mushrooms Vegetables', faq, dataset: { name: 'How mushrooms are classified, and how they compare with vegetables and meat', description: DESC, variables: ['Classification system', 'Nutrients per 100 g', 'Rank among 20 raw vegetables'], keywords: ['are mushrooms vegetables', 'are mushrooms a plant', 'are mushrooms a fruit', 'what are mushrooms'], creditTo: FDC } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom vs vegetable vs meat compare tool', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Are Mushrooms Vegetables" badges={['Classification', 'Compare Tool', 'USDA data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mushrooms are not vegetables in biology, because they are fungi and not plants, but USDA and FDA both count them as vegetables: all {data.mushroomRecords} mushroom records in USDA&apos;s standard database are filed under vegetables.</B> So the answer depends on who is asking. A biologist says fungus, a dietitian says vegetable, and the nutrition numbers sit somewhere between a leafy green and a meat.</P>
      <Section>
        <H2 id="table">How Is a Mushroom Classified?</H2>
        <P><B>Five systems, two answers.</B> Science groups living things by ancestry. Food rules group them by how people eat them.</P>
        <Table head={['System', 'Answer', 'What it says', 'Source']}>{SYSTEMS.map((x) => (<Row key={x.s}><td className={td} style={{ ...strong, minWidth: 120 }}>{x.s}</td><td className={td} style={{ ...strong, minWidth: 100 }}>{x.a}</td><td className={td} style={{ minWidth: 240 }}>{x.d}</td><td className={td}><A href={x.u}>{x.who}</A></td></Row>))}</Table>
      </Section>
      <Section><H2 id="compare">How Do Mushrooms Compare With Vegetables and Meat?</H2><P><B>Pick a mushroom and a food to see them side by side.</B> The last column shows where the mushroom would place among the 20 raw vegetables Americans eat most.</P><KsVegCompare mush={mush} foods={data.foods} /></Section>
      <Takeaways>
        <li><B>Biology:</B> kingdom Fungi. A 1993 study of 25 proteins put fungi next to animals, not plants.</li>
        <li><B>Dietary Guidelines:</B> Vegetables group, &quot;Other Vegetables&quot; subgroup, 4 cups a week in the 2,000-calorie pattern.</li>
        <li><B>FDA:</B> one of the 20 most frequently consumed raw vegetables.</li>
        <li><B>Nutrition:</B> among those 20, raw white mushrooms rank first for {firsts.join(', ')}, and {ordinal(place('vitC'))} for vitamin C.</li>
        <li><B>Not a meat swap on protein:</B> {num(white.n.protein)} g per 100 g against {num(beef.n.protein)} g for lean ground beef.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="rank">Where Do White Mushrooms Rank Among the 20 Most Eaten Vegetables?</H2>
        <P><B>Near the top for B vitamins and minerals, near the bottom for vitamin C and fiber.</B> We ranked raw white mushrooms against the other 19 vegetables on the FDA list, per 100 grams, with <A href={fdcUrl(white.fdcId)}>USDA values</A>.</P>
        <Table head={['Per 100 g raw', 'White mushroom', 'Place of 20', 'Highest on the list']}>{rank.map((r) => (<Row key={r.key} mark={r.place === 1}><td className={td} style={strong}>{r.label}</td><td className={`${td} whitespace-nowrap`}>{num(r.v, r.digits)} {r.unit}</td><td className={td}>{ordinal(r.place)}</td><td className={td}>{r.place === 1 ? 'White mushroom' : `${r.top.name}, ${num(r.top.n[r.key] ?? 0, r.digits)} ${r.unit}`}</td></Row>))}</Table>
        <P>Vitamin D needs a note. Every other vegetable on the list has none, and ordinary white mushrooms have only {num(white.n.vitD)} mcg. Mushrooms exposed to ultraviolet light hold far more: see <To slug="/vitamin-d-in-mushrooms">vitamin D in mushrooms</To>. For the full label of each type, start at <To slug="/mushroom-calories">mushroom calories</To> or <To slug="/protein-in-mushrooms">protein in mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="plant">Are Mushrooms Plants?</H2>
        <P><B>No. Fungi are a kingdom of their own, and they are closer kin to animals than to plants.</B> <A href={PNAS}>Baldauf and Palmer (1993)</A> compared 25 proteins and found four insertions and deletions shared only by animals and fungi. Their conclusion: animals and fungi are sister groups, and plants are an independent lineage.</P>
        <P>The chemistry agrees. A <A href={KALAC}>2013 review of mushroom composition</A> names chitin, glycogen, trehalose and mannitol as the main carbohydrates. Chitin is what insect shells are made of, and glycogen is how animals store sugar. Plants use cellulose and starch instead. A mushroom also has no chlorophyll, so it cannot make food from light. It feeds on wood, compost or soil through its <To slug="/mycelium">mycelium</To>.</P>
      </Section>
      <Section>
        <H2 id="cup">What Counts as a Cup of Mushrooms?</H2>
        <P><B>One cup of raw or cooked mushrooms counts as one cup of vegetables.</B> That is the general MyPlate rule for the Vegetable Group, as <A href={NMSU}>New Mexico State University Extension</A> restates it: 1 cup of raw or cooked vegetables, or 2 cups of raw leafy greens.</P>
        <P>By weight, USDA lists a cup of raw white mushroom slices at {cup.g} g and a cup of whole ones at {cupWhole.g} g. Cooked mushrooms pack tighter: a cup of boiled pieces weighs 156 g. The <To slug="/mushroom-conversion-calculator">mushroom conversion calculator</To> turns cups, ounces and pounds into each other.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Biology:</B> <A href={NCBI}>NCBI Taxonomy, Agaricus bisporus</A>; <A href={PNAS}>Baldauf and Palmer, PNAS 1993</A> (abstract); <A href={KALAC}>Kalac, J Sci Food Agric 2013</A> (abstract).</li>
          <li><B>Food rules:</B> <A href={DGA}>Dietary Guidelines for Americans, 2020 to 2025</A> (Table A3-2 and its footnotes, pages 144 and 145), <A href={CFR}>21 CFR 101.44</A>, <A href={AMS}>USDA AMS vegetable grade standards</A>.</li>
          <li><B>Numbers:</B> <A href={FDC}>USDA FoodData Central</A>, SR Legacy release, per 100 g. All sources read on {longDate(CHECKED)}.</li>
          <li><B>Limits:</B> myplate.gov did not load on the day we read the sources, so the cup rule is quoted from a university extension guide that restates it. Ranks use raw values; cooking changes them. A rank per 100 g is not a rank per serving.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Store mushrooms are food, and wild ones are a different subject.</B> If you found one outdoors, name it first with the <A href="/">free mushroom identifier</A> and a local expert before it goes anywhere near a plate.</P>
    </ToolShell>
  )
}
