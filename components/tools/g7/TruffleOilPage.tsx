import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcOilFilter, { type OilRow } from '@/components/tools/g7/KcOilFilter'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import oils from '@/lib/data/g7-truffle-oil.json'
import { ING } from '@/components/tools/g6/kmath'
import { fmt } from '@/lib/nutrition'

/* Labels: tools/gems7_kc_truffleoil.py from Open Food Facts records of oils sold in the US (raw files in data/gems7/kc/truffleoil). */
const CHECKED = oils.checked
const rows = oils.rows as unknown as (OilRow & { kcal100: number | null; fat100: number | null })[]
const OFF = 'https://world.openfoodfacts.org/', PUBCHEM = 'https://pubchem.ncbi.nlm.nih.gov/compound/15380', MUSTAFA = 'https://doi.org/10.3390/molecules25245948', EPPING = 'https://doi.org/10.3390/molecules27165169', PACIONI = 'https://doi.org/10.1016/j.foodchem.2013.09.016'
const NAOOA = 'https://www.aboutoliveoil.org/how-long-does-olive-oil-last', UGA = 'https://fieldreport.caes.uga.edu/publications/C1334/how-to-safely-make-infused-oils/', MAINE = 'https://extension.umaine.edu/publications/4385e/', URBANI = 'https://www.urbani.com/pages/faq', WM = 'https://www.worldmarket.com/p/truff-black-truffle-oil-606288.html'
const pct = (n: number, of: number) => Math.round((n / of) * 100)
const by = (color: string, cls?: string) => rows.filter((r) => r.color === color && (!cls || r.cls === cls)).length
/* Labels that print the usual tablespoon: 800 kcal and 93.3 g fat per 100 ml is 120 kcal and 14 g in 15 ml. */
const withKcal = rows.filter((r) => r.kcal100 != null)
const kcal120 = withKcal.filter((r) => Math.round((r.kcal100 as number) * 0.15) === 120).length
const kcalHi = Math.max(...withKcal.map((r) => Math.round((r.kcal100 as number) * 0.15)))
/* USDA FoodData Central 171413, olive oil: grams per cup / 16 tablespoons x kcal per 100 g. */
const oliveTbsp = ((ING.oil.cup as number) / 16) * (ING.oil.kcal / 100)
const two = rows.filter((r) => r.cls === 'flavor' && r.pct === '2%').length
const stated = rows.find((r) => r.cls === 'truffle' && r.pct) as OilRow
const DESC = `We read ${oils.total} truffle oil labels sold in the US: ${oils.truffle} list a real truffle and ${oils.flavor} list only aroma or flavoring. Filter by black or white.`
const faq: Faq[] = [
  { q: 'What is truffle oil made of?', a: `Oil and a truffle flavoring. On the ${oils.total} US labels we read, the oil is olive oil in every case, sometimes mixed with sunflower, canola or another vegetable oil. ${oils.flavor} labels list only aroma, flavoring or essence, and ${oils.truffle} also list a truffle.` },
  { q: 'Is there real truffle in truffle oil?', a: `In about one bottle in three. ${oils.truffle} of ${oils.total} labels list a truffle, dried truffle or an infusion of truffle. All ${oils.truffle} also list an added aroma, flavoring, essence or concentrate, so none relies on truffle alone.` },
  { q: 'What is the difference between black and white truffle oil?', a: 'White truffle oil copies the garlicky smell of the Alba white truffle, whose key aroma compound is 2,4-dithiapentane. Black truffle oil is sold as earthier. A 2022 lab study found 2,4-dithiapentane in a bottle sold as black truffle oil too, so the two can be closer than the labels suggest.' },
  { q: 'Does truffle oil go bad?', a: 'Yes. The oil turns rancid and the aroma fades. The North American Olive Oil Association says to go by the best-by date and to use olive oil within 3 months of opening. Keep the bottle closed, cool and out of the light.' },
  { q: 'Is truffle oil good for you?', a: `It has the nutrition of the oil it is made from. Most labels we read print 120 calories and 14 grams of fat per tablespoon. The truffle flavoring adds no meaningful nutrients, and where a label states the truffle content it is ${stated.pct}.` },
  { q: 'Is 2,4-dithiapentane safe?', a: 'It is an approved flavoring. FDA lists it among substances added to food as a flavoring agent, and the FAO and WHO expert committee on food additives found no safety concern at current intake levels when it is used as a flavoring.' },
  { q: 'Can you make truffle oil at home?', a: 'Extension services have no tested method for truffles in oil. For fresh garlic and herbs in oil, the University of Georgia says to refrigerate and throw the oil out after 4 days, because the bacteria that cause botulism can grow in oil at room temperature. Treat fresh truffle in oil with the same care.' },
]
export const truffleOilMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TruffleOilPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'What Is Truffle Oil', faq, dataset: { name: 'Ingredient lists of truffle oils sold in the United States', description: DESC, variables: ['Brand', 'Black or white', 'Base oil', 'Flavoring term', 'Real truffle listed', 'Truffle species'], keywords: ['what is truffle oil', 'what is truffle oil made of', 'black or white truffle oil', 'does truffle oil go bad'], creditTo: OFF } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Truffle oil label checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  const grid: [string, string][] = [['White truffle oil', 'white'], ['Black truffle oil', 'black'], ['Color not stated', 'not stated']]
  return (
    <ToolShell slug={slug} h1={title} crumb="What Is Truffle Oil" badges={['Label Data', `${oils.total} labels read`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Most truffle oil is olive oil with an added truffle aroma, built around the compound 2,4-dithiapentane, and it contains no truffle.</B> We read the ingredient lists of {oils.total} truffle oils sold in the United States. {oils.flavor} list only aroma, flavoring or essence, {oils.extract} list an extract or concentrate, and {oils.truffle} list a truffle. Even those {oils.truffle} add a flavoring on top.</P>
      <Section><H2 id="checker">Which Truffle Oils List Real Truffle?</H2><KcOilFilter rows={rows.map(({ kcal100: _k, fat100: _f, ...r }) => r)} /></Section>
      <Takeaways>
        <li><B>Real truffle:</B> {oils.truffle} of {oils.total} labels ({pct(oils.truffle, oils.total)}%) list one. None of them skips the added flavoring.</li>
        <li><B>Flavoring only:</B> {oils.flavor} labels ({pct(oils.flavor, oils.total)}%) list aroma, flavor, flavoring or essence and nothing from a truffle.</li>
        <li><B>Base oil:</B> olive oil on every label. {oils.evoo} say extra virgin, and {oils.otherOil} blend in sunflower, canola or another vegetable oil.</li>
        <li><B>Species:</B> only {oils.species} labels name one. Among black oils, {oils.summer} name the summer truffle and {oils.winter} the black winter truffle.</li>
        <li><B>How much truffle:</B> one label states it: {stated.pct}.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="count">What Is in Truffle Oil, Label by Label?</H2>
        <P><B>Olive oil and a flavoring, and in about one bottle in three a little truffle as well.</B> The words differ from brand to brand. &quot;Aroma&quot;, &quot;flavor&quot;, &quot;flavoring&quot; and &quot;essence&quot; all mean an added flavor. None of the {oils.total} labels names the compound inside it.</P>
        <Table head={['Type', 'Labels', 'List a truffle', 'Extract or concentrate only', 'Aroma or flavoring only']}>
          {grid.map(([l, k]) => (<Row key={k}><td className={td} style={strong}>{l}</td><td className={td}>{by(k)}</td><td className={td} style={strong}>{by(k, 'truffle')}</td><td className={td}>{by(k, 'extract')}</td><td className={td}>{by(k, 'flavor')}</td></Row>))}
          <Row mark><td className={td} style={strong}>All labels</td><td className={td} style={strong}>{oils.total}</td><td className={td} style={strong}>{oils.truffle}</td><td className={td} style={strong}>{oils.extract}</td><td className={td} style={strong}>{oils.flavor}</td></Row>
        </Table>
        <P>{oils.artificial} labels say &quot;artificial&quot; outright. A truffle counts here when the list names a truffle, dried truffle or an infusion of truffle. An ingredient such as &quot;white truffle aroma&quot; does not count, because it is a flavoring named after the truffle.</P>
      </Section>
      <Section>
        <H2 id="dithiapentane">What Is 2,4-Dithiapentane?</H2>
        <P><B>It is a small sulfur compound, formula C3H8S2, that smells of garlic and sulfur, and it is the main aroma of the Alba white truffle.</B> <A href={PUBCHEM}>PubChem</A> lists it as a flavoring agent under FEMA number 3878, with the flavor profile &quot;garlic, sulfur&quot;. A <A href={MUSTAFA}>2020 review of truffle aroma</A> reports that it was detected only in Tuber magnatum, the white truffle, where it is the major contributor to the smell.</P>
        <P>The same review says commercial truffle oils are produced with synthesized chemicals that occur in truffle aroma. Lab work agrees. <A href={PACIONI}>Pacioni and colleagues</A> analyzed 18 truffle flavored olive oils from the Italian market in 2014 and found 19 compounds attributable to truffles and 12 foreign compounds of doubtful origin. In a <A href={EPPING}>2022 study</A>, a fresh white truffle sample held 44% 2,4-dithiapentane in its measured aroma, and a store-bought truffle oil held 31%.</P>
        <P>Is it safe? FDA lists it among substances added to food. The FAO and WHO expert committee on food additives concluded &quot;no safety concern at current levels of intake when used as a flavouring agent&quot;, as PubChem records.</P>
      </Section>
      <Section>
        <H2 id="black-white">Black or White Truffle Oil: What Is the Difference?</H2>
        <P><B>White truffle oil copies the sharp, garlicky white truffle. Black truffle oil is sold as the earthier one, but the chemistry can be the same.</B> The oil tested in the 2022 study was labeled black truffle oil, named Tuber melanosporum and showed pieces in the bottle. It still contained 2,4-dithiapentane, the white truffle marker, and the authors wrote that it imitates white truffle. Pacioni&apos;s team called the use of this compound in black truffle flavorings an established malpractice.</P>
        <P>Labels tell a second story. Of the {by('black')} black truffle oils we read, {oils.summer} name the summer truffle (Tuber aestivum) and {oils.winter} name the black winter truffle (Tuber melanosporum). The summer truffle is the cheaper, milder one, as our <To slug="/truffle-price">truffle price check</To> shows. Both are finishing oils. <A href={URBANI}>Urbani</A>, a truffle seller, says fresh white truffles should never be heated because heat deteriorates the aroma, and a <A href={WM}>World Market listing</A> describes its black truffle oil as a finishing oil to drizzle on soup and pasta.</P>
      </Section>
      <Section>
        <H2 id="shelf-life">Does Truffle Oil Go Bad?</H2>
        <P><B>Yes. Go by the best-by date, and once the bottle is open, use it within about 3 months.</B> That is the advice of the <A href={NAOOA}>North American Olive Oil Association</A> for olive oil, the base of every oil in our table. It says heat, light and air shorten the life of the oil, and that oil past its prime smells like crayons or rancid walnuts. Store the bottle in a cool, dark cupboard with the cap tight.</P>
        <P>Homemade truffle oil is a different matter. Fresh ingredients under oil can grow the bacteria that cause botulism. <A href={UGA}>University of Georgia Extension</A> says oils infused with fresh garlic or herbs must stay in the refrigerator and be discarded 4 days after they are made. <A href={MAINE}>University of Maine Extension</A> calls dried ingredients the safest route and sets a limit of three months. Neither has tested truffles, so a fresh truffle under oil deserves at least the same caution.</P>
      </Section>
      <Section>
        <H2 id="nutrition">Is Truffle Oil Good for You?</H2>
        <P><B>It is as good for you as the oil in the bottle, no more.</B> {kcal120} of the {withKcal.length} labels with nutrition data work out to 120 calories per tablespoon (15 ml), and none is above {kcalHi}. The small differences come from rounding and from labels that count in grams or teaspoons. Fat is about 14 grams per tablespoon. Plain olive oil in the USDA data has {fmt(oliveTbsp, 0)} calories per tablespoon, so the flavoring changes nothing. The flavoring is present in small amounts: {two} labels state 2% aroma or flavor, and the one label that states its truffle content gives {stated.pct}.</P>
        <P>We found no human study of truffle oil and health, so claims made for fresh truffles do not carry over to a flavored oil.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href={OFF}>Open Food Facts</A>, products marked as sold in the United States, read on {longDate(CHECKED)}. {oils.usda} of the {oils.total} records came from the USDA branded food database, the rest were entered from the bottle by app users. Data under the Open Database License. {oils.noList} more truffle oils in the database had no ingredient list and were left out.</li>
          <li><B>Chemistry:</B> <A href={PUBCHEM}>PubChem, compound 15380</A>; <A href={MUSTAFA}>Mustafa and others, Molecules, 2020</A>; <A href={EPPING}>Epping and others, Molecules, 2022</A>; <A href={PACIONI}>Pacioni and others, Food Chemistry, 2014</A> (abstract).</li>
          <li><B>Storage:</B> <A href={NAOOA}>North American Olive Oil Association</A>, <A href={UGA}>University of Georgia Extension</A>, <A href={MAINE}>University of Maine Extension</A>.</li>
          <li><B>Limits:</B> a label record can be older than the bottle on the shelf, and each row shows the year its record was last updated. &quot;Aroma&quot; on a label does not say whether the flavor is synthetic or natural, and the lab studies tested oils sold in Europe. Our count covers labels in one database, not every truffle oil on sale.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Want the real thing?</B> See <To slug="/truffle-price">what fresh truffles cost per ounce</To>, <To slug="/truffle-season">which truffles are in season now</To> and <To slug="/where-do-truffles-grow">where truffles grow in the United States</To>.</P>
    </ToolShell>
  )
}
