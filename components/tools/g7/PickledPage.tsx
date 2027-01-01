import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcBrineCalc from '@/components/tools/g7/KcBrineCalc'
import { NCHFP, RECIPE, PROCESS, JARS, BASE } from '@/components/tools/g7/kcPickle'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { fmt } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const GENERAL = 'https://nchfp.uga.edu/how/pickle/general-information-pickling/general-information-on-pickling/', SAFE = 'https://nchfp.uga.edu/how/can/general-information/ensuring-safe-canned-foods/', CAN = 'https://nchfp.uga.edu/how/can/how-do-i-can-vegetables/mushrooms-whole-or-sliced/'
const SPOILED = 'https://nchfp.uga.edu/how/can/general-information/identifying-and-handling-spoiled-canned-food/'
const LISTERIA = 'https://nchfp.uga.edu/papers/2004/04iftpickle-poster.html', ASK = 'https://ask.extension.org/kb/faq.php?id=287737', ILL = 'https://extension.illinois.edu/food-preservation/pickling'
/* Derived from the tested quantities, nothing added: tablespoons of vinegar per pound of mushrooms, and vinegar to oil. */
const perLb = BASE.vinegar / (BASE.mushroomOz / 16)
const ozPerJar = BASE.mushroomOz / JARS
const DESC = `Tested USDA recipe for pickled mushrooms: 2 1/2 cups of 5% vinegar and 2 cups of oil for 7 lb, ${PROCESS[0].min} minutes in boiling water. Scale it by jar and altitude.`
const faq: Faq[] = [
  { q: 'How do you pickle mushrooms safely?', a: `Use the tested recipe. Simmer small button mushrooms for 5 minutes in water with bottled lemon juice, drain, pack them in half-pint jars with a boiling mix of 5% white vinegar, oil and herbs, and process the jars ${PROCESS[0].min} minutes in a boiling-water canner, longer above 1,000 feet.` },
  { q: 'What is the vinegar ratio for pickled mushrooms?', a: `The tested recipe uses 2 1/2 cups of 5% white vinegar and 2 cups of oil for 7 pounds of mushrooms. That is about ${fmt(perLb, 1)} tablespoons of vinegar per pound and 5 parts vinegar to 4 parts oil. No water is added to the packing liquid.` },
  { q: 'Can you pickle wild mushrooms?', a: 'There is no tested home process for them. The recipe is written for small, unopened store mushrooms, and the National Center for Home Food Preservation warns against canning wild mushrooms. Dry or freeze wild mushrooms instead, and only ones an expert has identified.' },
  { q: 'Do pickled mushrooms need to be refrigerated?', a: 'Sealed jars processed by the tested method are home-canned food and go on the pantry shelf. Quick pickles that were never processed are not canned, and must stay in the refrigerator from the start. Once any jar is open, keep it cold.' },
  { q: 'Can I use apple cider vinegar?', a: 'The tested recipe says white vinegar of 5 percent acidity. The same source recommends white distilled and cider vinegars of 5 percent acidity for pickling in general and warns against any vinegar of unknown strength. Check the label for the number 5.' },
  { q: 'Can I use less oil or less vinegar?', a: 'Do not cut the vinegar. The source says not to alter vinegar, food or water proportions, because a minimum, even level of acid is what stops botulism bacteria from growing. It gives no tested version with less oil either.' },
  { q: 'Can I pickle mushrooms in pint jars?', a: 'Not by this recipe. Its table gives processing times for half-pint jars only. Make more half-pints instead.' },
]
export const pickledMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function PickledPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Pickled Mushrooms', faq, dataset: { name: 'Tested quantities and processing times for marinated whole mushrooms', description: DESC, variables: ['Ingredient', 'Amount for 9 half-pints', 'Processing minutes', 'Altitude'], keywords: ['pickled mushrooms', 'marinated mushrooms canning', 'pickled mushroom brine ratio'], creditTo: NCHFP } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Pickled mushroom brine calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Pickled Mushrooms" badges={['Canning Calculator', 'USDA tested recipe']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Pickled mushrooms are small button mushrooms, simmered 5 minutes in lemon water, packed in a boiling mix of 5% vinegar and oil, and processed {PROCESS[0].min} minutes in boiling water.</B> One home recipe has been lab tested: the marinated whole mushrooms of the USDA canning guide. It uses 2 1/2 cups of white vinegar and 2 cups of oil for 7 pounds of mushrooms, which fills about {JARS} half-pint jars. The calculator scales it to the jars you have and does not change a single ratio.</P>
      <KcBrineCalc />
      <Takeaways>
        <li><B>Acid:</B> {fmt(perLb, 1)} tbsp of 5% vinegar per pound of mushrooms, and no water in the packing liquid.</li>
        <li><B>Per jar:</B> about {fmt(ozPerJar, 0)} oz of fresh mushrooms, 1/4 garlic clove and 2 to 3 peppercorns.</li>
        <li><B>Time:</B> {PROCESS.map((x) => x.min).join(', ')} minutes, rising with altitude.</li>
        <li><B>Jar size:</B> half-pints only. No tested time exists for pints.</li>
        <li><B>Mushrooms:</B> store-bought buttons with closed caps. No tested recipe covers wild mushrooms.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="recipe">What Is the Tested Recipe for Pickled Mushrooms?</H2>
        <P><B>These are the quantities exactly as the <A href={NCHFP}>National Center for Home Food Preservation</A> prints them, for about {JARS} half-pints.</B> The recipe comes from the USDA Complete Guide to Home Canning, revised in 2015.</P>
        <Table head={['Ingredient', 'Amount', 'What it does']}>{RECIPE.map((r) => (<Row key={r.k}><td className={td} style={strong}>{r.item}</td><td className={td} style={strong}>{r.amount}</td><td className={td} style={{ minWidth: 200 }}>{r.role}</td></Row>))}</Table>
        <Bullets>
          <li><B>1. Prepare.</B> Choose very fresh mushrooms with unopened caps under 1 1/4 inch across. Wash them and cut the stems to 1/4 inch.</li>
          <li><B>2. Simmer.</B> Cover with water, add the lemon juice, bring to a boil and simmer 5 minutes. Drain.</li>
          <li><B>3. Heat the liquid.</B> Mix the oil, vinegar, oregano, basil and salt in a saucepan. Stir in the onion and pimento and heat to boiling.</li>
          <li><B>4. Fill.</B> Put 1/4 garlic clove and 2 to 3 peppercorns in each half-pint jar. Add the mushrooms, then the hot, well-mixed liquid. Leave 1/2 inch of headspace.</li>
          <li><B>5. Process.</B> Adjust the lids and process in a boiling-water canner for the time in the table below.</li>
        </Bullets>
        <Table head={['Altitude', ...PROCESS.map((x) => x.l)]}><Row><td className={td} style={strong}>Minutes, hot pack, half-pints</td>{PROCESS.map((x) => (<td key={x.k} className={td} style={strong}>{x.min}</td>))}</Row></Table>
      </Section>
      <Section>
        <H2 id="ph">Why Does the Vinegar Ratio Matter So Much?</H2>
        <P><B>Because mushrooms are a low-acid food, and low-acid food sealed away from air is where botulism grows.</B> The <A href={SAFE}>canning guide</A> puts the line at pH 4.6. Foods above it, which includes all fresh vegetables, can let Clostridium botulinum produce its toxin within 3 to 4 days when three things meet: a moist, low-acid food, a temperature between 40 and 120 F, and less than 2 percent oxygen. A jar of mushrooms under oil offers all three unless enough acid is added.</P>
        <P>That is why the <A href={GENERAL}>pickling rules</A> read as they do: do not alter vinegar, food or water proportions, do not use vinegar of unknown acidity, and use only recipes with tested proportions, because there must be a minimum, uniform level of acid throughout the product. Plain mushrooms with no acid need a pressure canner instead: <A href={CAN}>45 minutes</A> at 10 to 15 pounds of pressure, depending on the canner and altitude.</P>
      </Section>
      <Section>
        <H2 id="fridge">Are Refrigerator Pickled Mushrooms Safe?</H2>
        <P><B>They are a short-lived fresh food, not a preserved one, and no tested recipe stands behind them.</B> The National Center for Home Food Preservation lists one mushroom pickle, the canned one above. Quick pickles kept cold skip the processing step, so they depend on the refrigerator and on enough vinegar.</P>
        <P>Cold does not stop everything. In a <A href={LISTERIA}>University of Georgia study</A> of home-fermented refrigerator dill pickles, Listeria stayed alive well past the point at which people would start eating them. The study covered fermented cucumbers only, and says so. An Oregon extension expert answering a reader on <A href={ASK}>Ask Extension</A> said USDA has reservations about refrigerator pickles because Listeria grows at refrigerator temperatures, and advised against serving them to pregnant women, the elderly or people with weak immune systems.</P>
        <P>The same expert noted that pickles put straight into the refrigerator are safer than ones left on the counter first. No source we read gives a tested keeping time for refrigerator pickled mushrooms. For long keeping without canning, <To slug="/can-you-freeze-mushrooms">freeze mushrooms</To> or <A href="/how-to-dry-mushrooms">dry them</A>.</P>
      </Section>
      <Section>
        <H2 id="wild">Can You Pickle Wild Mushrooms or Other Kinds?</H2>
        <P><B>Not with a tested home recipe.</B> The recipe names small whole mushrooms with unopened caps, which means white or brown buttons from the store. For plain canned mushrooms the same source says it outright: &quot;Do not can wild mushrooms.&quot; The source gives no reason, and it publishes no tested process for any wild species.</P>
        <P>Vinegar does not make a poisonous mushroom harmless either. If you forage, have each kind identified first. Our <A href="/">free mushroom identifier</A> is a starting point, never the last word before eating.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Recipe and times:</B> <A href={NCHFP}>National Center for Home Food Preservation, Marinated Whole Mushrooms</A>, adapted from the USDA Complete Guide to Home Canning, Agriculture Information Bulletin 539, revised 2015. Read on {longDate(CHECKED)}.</li>
          <li><B>Acidity and botulism:</B> the Center&apos;s pages on <A href={GENERAL}>pickling</A>, <A href={SAFE}>safe canned foods</A> and <A href={CAN}>canning mushrooms</A>. <A href={ILL}>Illinois Extension</A> repeats the rule: follow tested recipes exactly and use vinegar with 5% acidity.</li>
          <li><B>Refrigerator pickles:</B> <A href={LISTERIA}>Kim and others, University of Georgia, 2004</A> and <A href={ASK}>Ask Extension</A>.</li>
          <li><B>Limits:</B> the recipe was tested as written, at about {JARS} half-pints. The calculator keeps every proportion and changes only the batch size. The sources we read forbid changing proportions and do not discuss batch size, so ask your county extension office if you are unsure. We have not tested anything ourselves.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Before you open a jar:</B> check the lid. The <A href={SPOILED}>canning guide</A> says a lid with a concave center has a good seal, and that you should not taste food from a jar with an unsealed lid or any sign of spoilage, such as spurting liquid, an unnatural smell or mold. To work out how many pounds to buy, use the <To slug="/mushroom-conversion-calculator">mushroom conversion calculator</To>.</P>
    </ToolShell>
  )
}
