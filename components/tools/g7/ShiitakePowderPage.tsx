import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcPowderCalc from '@/components/tools/g7/KcPowderCalc'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fdcUrl, fmt, NUTRIENTS, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import data from '@/lib/data/g7-dried-nutrition.json'

/* USDA records: tools/gems7_kc_dried.py. Raw copies of every page cited here: data/gems7/kc/shiitake, /taste and /usda. */
type Rec = { fdcId: number; key: string; form: string; n: Record<string, number>; measures: { label: string; g: number }[] }
const recs = data.records as unknown as Rec[]
const dried = recs.find((r) => r.key === 'shiitake' && r.form === 'dried') as Rec, fresh = recs.find((r) => r.key === 'shiitake' && r.form === 'raw') as Rec
const CHECKED = data.checked
const RATIO = (100 - dried.n.water) / (100 - fresh.n.water)
const lab = nutrition.foods.find((f) => f.fdcId === 1999628) as Food
const RATIO_LAB = (100 - dried.n.water) / (100 - lab.n.water)
/* A teaspoon: the Assi shiitake powder label in Open Food Facts gives a serving of 3 tsp (12 g). */
const TSP = 12 / 3
const LABEL = 'https://world.openfoodfacts.org/product/0081652054412'
/* Umami Information Center, mg per 100 g of dried shiitake. */
const GLU = 1060, GMP = 150, GLU_FRESH = 70
const UIC = 'https://www.umamiinfo.com/richfood/foodstuff/mushroom.html', DASHI = 'https://www.umamiinfo.com/japaneseumami/whatisdashi', WEN = 'https://doi.org/10.1016/j.foodchem.2022.133378', VMD = 'https://www.jstage.jst.go.jp/article/fstr/26/3/26_339/_article/-char/en', JS2000 = 'https://www.jstage.jst.go.jp/article/nskkk1995/47/5/47_5_347/_article/-char/en', ZHU = 'https://doi.org/10.1615/intjmedmushrooms.2018029006'
const DEHYD = 'https://nchfp.uga.edu/how/dry/drying-general/food-dehydrators/', PACK = 'https://nchfp.uga.edu/how/dry/drying-general/packaging-and-storing-dried-foods/', MRH = 'https://mountainroseherbs.com/shiitake-mushroom-powder'
const piece = (fresh.measures[0] as { g: number }).g, driedOne = (dried.measures.find((m) => m.label.startsWith('1')) as { g: number }).g
const per = (key: string, g: number) => (dried.n[key] * g) / 100
const dvD = NUTRIENTS.find((x) => x.key === 'vitD')?.dv as number
const LOADS = [4, 8, 16, 32, 80]
const SPOON: [string, string, number][] = [['Calories', '', per('kcal', 1)], ['Protein', 'g', per('protein', 1)], ['Fiber', 'g', per('fiber', 1)], ['Potassium', 'mg', per('potassium', 1)], ['Vitamin D', 'mcg', per('vitD', 1)], ['Free glutamate', 'mg', GLU / 100], ['Guanylate', 'mg', GMP / 100]]
const DESC = `1 lb of fresh shiitake makes about ${fmt(16 / RATIO, 1)} oz of powder, an ${fmt(RATIO, 1)} to 1 ratio from USDA water data. Yield and cost calculator, plus what a teaspoon holds.`
const faq: Faq[] = [
  { q: 'How much shiitake powder does a pound of fresh mushrooms make?', a: `About ${fmt(16 / RATIO, 1)} ounces, or ${fmt(453.592 / RATIO, 0)} grams. Fresh shiitake is ${fmt(fresh.n.water, 1)}% water in USDA data and dried shiitake ${fmt(dried.n.water, 1)}%, so it takes ${fmt(RATIO, 1)} parts of fresh for 1 part of powder.` },
  { q: 'How much shiitake powder equals one fresh mushroom?', a: `About ${fmt(piece / RATIO, 1)} grams, a rounded half teaspoon. USDA weighs a whole fresh shiitake at ${fmt(piece, 0)} grams. One dried shiitake weighs ${fmt(driedOne, 1)} grams, which is just under a teaspoon of powder.` },
  { q: 'Can I make powder from dried shiitake from the store?', a: 'Yes, and it is the easy way. Grinding does not change the weight, so one ounce of dried shiitake gives one ounce of powder.' },
  { q: 'How long does shiitake powder keep?', a: 'The National Center for Home Food Preservation gives 4 months to 1 year for dried foods, and says vegetables keep about half as long as dried fruit, which lasts a year at 60 F and 6 months at 80 F. Keep the jar cool, dry and dark, and check it for clumps.' },
  { q: 'Why does shiitake powder taste so savory?', a: `Dried shiitake holds ${GLU.toLocaleString('en-US')} mg of free glutamate and ${GMP} mg of guanylate per 100 grams in the Umami Information Center data, against ${GLU_FRESH} mg of glutamate in fresh shiitake. Both compounds carry the savory taste called umami.` },
  { q: 'Is shiitake powder a good source of vitamin D?', a: `Not by the teaspoon. USDA lists ${fmt(dried.n.vitD, 1)} mcg per 100 grams of dried shiitake, which is ${fmt(per('vitD', TSP), 2)} mcg in a teaspoon, under 1% of the Daily Value. Mushrooms exposed to UV light hold far more.` },
]
export const shiitakePowderMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ShiitakePowderPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Shiitake Mushroom Powder', faq, dataset: { name: 'Shiitake powder: fresh to powder yield and content per teaspoon', description: DESC, variables: ['Fresh weight', 'Powder weight', 'Teaspoons', 'Calories', 'Protein', 'Glutamate', 'Guanylate'], keywords: ['shiitake mushroom powder', 'shiitake powder', 'fresh to dried shiitake ratio', 'how to make shiitake powder'], creditTo: 'https://fdc.nal.usda.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Shiitake powder yield calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Shiitake Mushroom Powder" badges={['Kitchen Calculator', 'USDA water data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Shiitake mushroom powder is dried shiitake ground fine, and one pound of fresh mushrooms makes about {fmt(16 / RATIO, 1)} ounces of it.</B> The ratio is {fmt(RATIO, 1)} to 1 by weight, worked out from USDA water content. A teaspoon weighs about {fmt(TSP, 0)} grams and stands for {fmt((TSP * RATIO) / 28.3495, 1)} ounces of fresh shiitake.</P>
      <KcPowderCalc ratio={RATIO} tsp={TSP} wf={fresh.n.water} wd={dried.n.water} />
      <Takeaways>
        <li><B>Yield:</B> 1 lb fresh gives {fmt(16 / RATIO, 1)} oz of powder, about {fmt(453.592 / RATIO / TSP, 0)} teaspoons.</li>
        <li><B>Back the other way:</B> 1 oz of powder replaces {fmt(RATIO, 1)} oz of fresh shiitake.</li>
        <li><B>One teaspoon:</B> {fmt(per('kcal', TSP), 0)} calories, {fmt(per('protein', TSP), 1)} g protein, {fmt((GLU * TSP) / 100, 0)} mg of free glutamate.</li>
        <li><B>Flavor:</B> {GLU.toLocaleString('en-US')} mg of glutamate per 100 g dried, against {GLU_FRESH} mg fresh.</li>
        <li><B>Storage:</B> cool, dry and dark, 4 months to 1 year for dried foods.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="yield">How Much Powder Do Fresh Shiitake Make?</H2>
        <P><B>A little over a tenth of the fresh weight.</B> Drying removes water and leaves the rest. <A href={fdcUrl(fresh.fdcId)}>Fresh shiitake</A> is {fmt(fresh.n.water, 1)}% water and <A href={fdcUrl(dried.fdcId)}>dried shiitake</A> {fmt(dried.n.water, 1)}%, so the ratio is (100 minus {fmt(dried.n.water, 1)}) divided by (100 minus {fmt(fresh.n.water, 1)}), or {fmt(RATIO, 1)}.</P>
        <Table head={['Fresh shiitake', 'Powder, ounces', 'Powder, grams', 'Teaspoons']}>{LOADS.map((oz) => (<Row key={oz}><td className={td} style={strong}>{oz < 16 ? `${oz} oz` : `${oz / 16} lb`}</td><td className={td} style={strong}>{fmt(oz / RATIO, 2)}</td><td className={td}>{fmt((oz * 28.3495) / RATIO, 0)}</td><td className={td}>{fmt((oz * 28.3495) / RATIO / TSP, 0)}</td></Row>))}</Table>
        <P>Wetter mushrooms give less. USDA&apos;s 2021 lab analysis of shiitake found {fmt(lab.n.water, 1)}% water, which works out to {fmt(RATIO_LAB, 1)} to 1. For current prices of fresh and dried shiitake, see the <To slug="/shiitake-mushroom-price">shiitake price check</To>.</P>
      </Section>
      <Section>
        <H2 id="teaspoon">What Is in a Teaspoon of Shiitake Powder?</H2>
        <P><B>Very few calories and a lot of savory taste.</B> Nutrients are the USDA values for dried shiitake. Glutamate and guanylate are from the <A href={UIC}>Umami Information Center</A>. The teaspoon weight of {fmt(TSP, 0)} g comes from <A href={LABEL}>one brand&apos;s label</A>, 3 teaspoons for 12 grams, so weigh your own powder if it matters.</P>
        <Table head={['Per', ...SPOON.map((s) => s[0])]}>{[['1 teaspoon', TSP], ['1 tablespoon', TSP * 3], ['100 g', 100]].map(([l, g]) => (<Row key={l as string}><td className={td} style={strong}>{l} ({fmt(g as number, 0)} g)</td>{SPOON.map((s) => (<td key={s[0]} className={td}>{fmt(s[2] * (g as number), (s[2] * (g as number)) < 10 ? 1 : 0)}{s[1] ? ` ${s[1]}` : ''}</td>))}</Row>))}</Table>
        <P>Vitamin D is low unless the mushrooms saw UV light before or during drying. See <To slug="/vitamin-d-in-mushrooms">vitamin D in mushrooms</To> for the measured difference. The full label is in <To slug="/shiitake-mushroom-nutrition-facts">shiitake nutrition facts</To> and <To slug="/dried-mushroom-nutrition">dried mushroom nutrition</To>.</P>
      </Section>
      <Section>
        <H2 id="flavor">What Does Drying Do to the Flavor?</H2>
        <P><B>It concentrates the savory compounds and changes their mix.</B> The <A href={UIC}>Umami Information Center</A> lists {GLU_FRESH} mg of free glutamate per 100 grams for fresh shiitake and {GLU.toLocaleString('en-US')} mg for dried, plus {GMP} mg of guanylate, and says guanylate rises when shiitake is dried. It also warns that dried shiitake has a strong character that can unbalance a stock, so <A href={DASHI}>be careful how much you use</A>.</P>
        <P>The details depend on how the drying is done. In a <A href={WEN}>2022 study of hot-air drying at 50 C</A>, free amino acids and organic acids rose significantly after 12 hours while 5&apos;-nucleotides and soluble sugars fell, and the calculated umami value still came out higher. A <A href={VMD}>2020 study</A> compared vacuum microwave drying with hot air and measured how much guanylic acid could be extracted from each. And a <A href={JS2000}>Japanese study of six shiitake varieties</A> found that the amount of 5&apos;-nucleotides formed during soaking and heating changes with soak time and temperature, and differs from variety to variety.</P>
        <P>Powder has one built-in advantage. <A href={ZHU}>Researchers in 2019</A> found that guanosine monophosphate and related compounds dissolve out of dried shiitake into the water used to rinse, soak and cook them. With powder, nothing is poured away.</P>
      </Section>
      <Section>
        <H2 id="make">How Do You Make and Store Shiitake Powder?</H2>
        <Bullets>
          <li><B>1. Dry.</B> Slice the caps and dry them until they snap. The <A href={DEHYD}>National Center for Home Food Preservation</A> says food dehydrators are designed to dry foods fast at 140 F. Our guide on <A href="/how-to-dry-mushrooms">how to dry mushrooms</A> has the steps.</li>
          <li><B>2. Cool completely.</B> Warm food sweats in the jar, and that moisture can feed mold, says the <A href={PACK}>same source</A>.</li>
          <li><B>3. Grind</B> in a blender or spice grinder, then sift. Regrind the coarse bits.</li>
          <li><B>4. Pack</B> in clean, dry jars in amounts you will use up, because each opening lets in air and moisture.</li>
          <li><B>5. Store cool, dry and dark.</B> Recommended storage times for dried foods run from 4 months to 1 year. Dried fruit keeps 1 year at 60 F and 6 months at 80 F, and vegetables about half as long. Check now and then that the powder is still dry.</li>
        </Bullets>
        <P>Buying it instead? Read the ingredient line. <A href={MRH}>Mountain Rose Herbs</A>, for example, lists its organic shiitake powder under one botanical name, Lentinula edodes, with China as the origin. For capsules, extracts and blends, see <To slug="/mushroom-powder">the mushroom powder label decoder</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Yield and nutrients:</B> USDA FoodData Central records {fresh.fdcId}, {dried.fdcId} and {lab.fdcId}, read on {longDate(CHECKED)}. <B>Teaspoon weight:</B> <A href={LABEL}>Assi shiitake powder label</A> in Open Food Facts.</li>
          <li><B>Flavor:</B> <A href={UIC}>Umami Information Center</A>; <A href={WEN}>Wen and others, Food Chemistry, 2022</A>; <A href={VMD}>Food Science and Technology Research, 2020</A>; <A href={JS2000}>Nippon Shokuhin Kagaku Kogaku Kaishi, 2000</A>; <A href={ZHU}>Zhu and others, 2019</A>. We read the abstracts.</li>
          <li><B>Drying and storage:</B> National Center for Home Food Preservation on <A href={DEHYD}>dehydrators</A> and <A href={PACK}>packaging and storing dried foods</A>.</li>
          <li><B>Limits:</B> the yield is water math, not a kitchen trial, and fresh shiitake vary in water. The studies measured whole dried mushrooms, not store powders. We could open only one seller&apos;s listing, so there is no label comparison on this page.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Use shiitake powder in food that gets cooked,</B> such as soups, gravies, rice and rubs, and start small. To turn whole dried shiitake back into mushrooms instead, see <To slug="/how-to-rehydrate-dried-mushrooms">how to rehydrate dried mushrooms</To>.</P>
    </ToolShell>
  )
}
