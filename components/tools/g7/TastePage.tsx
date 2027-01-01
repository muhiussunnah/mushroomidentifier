import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcTastePick from '@/components/tools/g7/KcTastePick'
import { TASTES, OTHERS, UIC, UICM, PHAT, MAU, TSAI07, TSAI08, gluText } from '@/components/tools/g7/kcTaste'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fmt, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const t = (k: string) => TASTES.find((x) => x.k === k) as (typeof TASTES)[number]
const fresh = (t('shiitake').glu as [number, number])[0], dried = (t('shiitake-dried').glu as [number, number])[0], gmp = t('shiitake-dried').gmp as number
const white = t('white').glu as [number, number]
/* Water in fresh and dried shiitake, USDA FoodData Central 169242 and 168436: how much of the jump is plain concentration. */
const food = (id: number) => nutrition.foods.find((f) => f.fdcId === id) as Food
const conc = (100 - food(168436).n.water) / (100 - food(169242).n.water)
const withGlu = TASTES.filter((x) => x.glu).length
const DESC = `Mushrooms taste savory and earthy. Flavor chart for ${TASTES.length} types with measured glutamate: ${white[0]} to ${white[1]} mg per 100 g in white mushrooms, ${dried.toLocaleString('en-US')} in dried shiitake.`
const faq: Faq[] = [
  { q: 'What do mushrooms taste like?', a: `Savory and earthy, with a soft, meaty bite. The savory part is umami, the taste of free glutamate. White mushrooms hold ${white[0]} to ${white[1]} mg of it per 100 grams, and the Mushroom Council says their flavor grows stronger when they are cooked.` },
  { q: 'Which mushroom has the mildest taste?', a: "White button is the mildest common one. The Mushroom Council calls its flavor slightly milder than other varieties. Lion's mane is mild and slightly sweet, and oyster mushrooms are delicate." },
  { q: 'Which mushroom has the strongest taste?', a: `Dried shiitake, by the numbers: ${dried.toLocaleString('en-US')} mg of free glutamate and ${gmp} mg of guanylate per 100 grams in the Umami Information Center data. Among fresh mushrooms, shiitake and maitake are described as rich and woodsy.` },
  { q: 'Do mushrooms taste like meat?', a: 'They share the savory taste. Meat gets it mostly from inosinate and mushrooms from glutamate and guanylate, and the compounds strengthen each other when combined. Portobello, cremini and shiitake are the types the Mushroom Council describes as meaty.' },
  { q: 'Why do some mushrooms taste bitter?', a: 'Some are bitter raw and lose it in the pan: the Mushroom Council says this of beech mushrooms. A lab study of common white mushrooms also found more bitter-tasting free amino acids than savory ones, 19.7 to 26.9 against 10.6 to 13.5 mg per gram of dry weight.' },
  { q: 'Do mushrooms taste better cooked or raw?', a: 'Stronger when cooked. The Mushroom Council says the flavor of white, cremini, portobello and shiitake mushrooms intensifies with cooking, while raw white mushrooms are crisp and mild.' },
]
export const tasteMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TastePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'What Mushrooms Taste Like', faq, dataset: { name: 'Mushroom flavor chart with free glutamate and guanylate by type', description: DESC, variables: ['Mushroom type', 'Flavor and texture', 'Free glutamate (mg/100 g)', 'Guanylate (mg/100 g)', 'Lab finding'], keywords: ['what do mushrooms taste like', 'mushroom flavor chart', 'mushroom umami', 'glutamate in mushrooms'], creditTo: UIC } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom flavor picker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="What Mushrooms Taste Like" badges={['Flavor Chart', 'Measured umami']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mushrooms taste savory and earthy, and the savory part can be measured: white mushrooms hold {white[0]} to {white[1]} mg of free glutamate per 100 grams, and dried shiitake {dried.toLocaleString('en-US')} mg.</B> Glutamate is the compound behind umami, the taste people call meaty or brothy. The type changes the rest: oyster mushrooms lean toward seafood, beech mushrooms toward nuts, maitake toward the woods.</P>
      <KcTastePick />
      <Takeaways>
        <li><B>Mildest:</B> white button, {gluText(t('white'))} mg of glutamate per 100 g.</li>
        <li><B>Strongest:</B> dried shiitake, {dried.toLocaleString('en-US')} mg of glutamate plus {gmp} mg of guanylate.</li>
        <li><B>Drying:</B> shiitake goes from {fresh} to {dried.toLocaleString('en-US')} mg, about {fmt(dried / fresh, 0)} times more per 100 g.</li>
        <li><B>Like seafood:</B> oyster and lion&apos;s mane, in the Mushroom Council&apos;s words.</li>
        <li><B>For scale:</B> tomatoes hold 150 to 250 mg of glutamate, Parmesan 1,200 to 1,680.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Mushroom Flavor Chart by Type</H2>
        <P><B>{TASTES.length} types, {withGlu} with a published glutamate figure.</B> The flavor notes are from the growers&apos; trade group or the Umami Information Center, retold briefly. The numbers are free glutamate and guanylate in milligrams per 100 grams.</P>
        <Table head={['Mushroom', 'Flavor and texture', 'Glutamate', 'Guanylate', 'Lab finding']}>{TASTES.map((x) => (<Row key={x.k}><td className={td} style={strong}>{x.name}</td><td className={td} style={{ minWidth: 220 }}>{x.note}. {x.noteUrl ? <A href={x.noteUrl}>{x.noteBy}</A> : null}</td><td className={td} style={strong}>{gluText(x)}</td><td className={td}>{x.gmp ? `${x.gmp}${x.k === 'enoki' ? ' (heated)' : ''}` : 'not listed'}</td><td className={td} style={{ minWidth: 180 }}>{x.lab ? <>{x.lab}. <A href={x.labUrl as string}>Study</A></> : ''}</td></Row>))}</Table>
        <P>White button, cremini and portobello are one species, Agaricus bisporus, at different ages and colors, so they share one glutamate range. For 34 kinds with filters by use and price, see <To slug="/types-of-edible-mushrooms">types of edible mushrooms</To>. To swap one kind for another, use the <To slug="/mushroom-substitute">mushroom substitute finder</To>.</P>
      </Section>
      <Section>
        <H2 id="umami">Why Do Mushrooms Taste Meaty?</H2>
        <P><B>Because they carry the same taste compounds that make broth and aged cheese savory.</B> The <A href={UIC}>Umami Information Center</A> explains that glutamate is one source of umami and that two nucleotides add to it: inosinate, found mainly in meat and fish, and guanylate, which is more abundant in mushrooms. When two of these meet, the taste is stronger than the sum of the parts. That is why mushrooms do so much for a stew, a gravy or a bowl of rice.</P>
        <Table head={['Food', 'Free glutamate, mg per 100 g']}>{[...OTHERS.slice(0, 2), { name: 'White, cremini and portobello mushrooms', glu: gluText(t('white')) }, { name: 'Fresh shiitake', glu: `${fresh}` }, { name: 'Beech (shimeji) mushrooms', glu: gluText(t('beech')) }, ...OTHERS.slice(2, 4), { name: 'Dried shiitake', glu: dried.toLocaleString('en-US') }, ...OTHERS.slice(4)].map((o) => (<Row key={o.name} mark={/mushroom|shiitake/i.test(o.name)}><td className={td} style={strong}>{o.name}</td><td className={td}>{o.glu}</td></Row>))}</Table>
        <P>Fresh mushrooms sit above meat and below tomatoes for glutamate. Dried shiitake comes close behind Parmesan.</P>
      </Section>
      <Section>
        <H2 id="dried">Why Do Dried Mushrooms Taste Stronger?</H2>
        <P><B>Less water, and new flavor made during drying.</B> The <A href={UICM}>Umami Information Center</A> lists {fresh} mg of glutamate per 100 grams for fresh shiitake and {dried.toLocaleString('en-US')} mg for dried, {fmt(dried / fresh, 0)} times as much. Water loss alone explains about {fmt(conc, 0)} times: USDA measured {fmt(food(169242).n.water, 1)}% water in fresh shiitake and {fmt(food(168436).n.water, 1)}% in dried. The center adds that guanylate rises when shiitake is dried, and lists {gmp} mg per 100 grams in the dried mushroom. The two sets of samples differ, so read the gap as a direction, not an exact factor.</P>
        <P>To put that flavor to work, see <To slug="/how-to-rehydrate-dried-mushrooms">how to rehydrate dried mushrooms</To> and <To slug="/shiitake-mushroom-powder">shiitake mushroom powder</To>.</P>
      </Section>
      <Section>
        <H2 id="sweet-bitter">Are Mushrooms Sweet or Bitter Too?</H2>
        <P><B>A little of both, under the savory taste.</B> In a <A href={TSAI07}>2007 study of common white mushrooms</A>, the sugar alcohol mannitol was the main soluble sugar, at 157 to 260 mg per gram of dry weight, rising as the mushroom matured. The same study found 19.7 to 26.9 mg of bitter-tasting free amino acids per gram, more than the 10.6 to 13.5 mg of glutamate-like ones. The Mushroom Council notes the same pattern in the kitchen: beech mushrooms are bitter raw and turn sweet, savory and nutty once cooked.</P>
        <P>Type matters more than any single number. In a <A href={PHAT}>2016 comparison of 17 mushrooms</A> sold in Korea, the calculated umami strength ranged from 1.51 to 3,890 mg of MSG equivalent per gram of dry weight. <A href={TSAI08}>Dried porcini</A> came out lowest of three dried kinds for glutamate-like compounds in another study, a reminder that a prized mushroom is not always the most savory one.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Glutamate and guanylate:</B> <A href={UIC}>Umami Information Center, Umami Information by Food</A>, its <A href={UICM}>mushroom page</A> and its <A href="https://www.umamiinfo.com/japaneseumami/whatisdashi">page on dashi</A>, read on {longDate(CHECKED)}. The center notes that values vary with the sample and the season.</li>
          <li><B>Flavor notes:</B> Mushroom Council variety pages, linked in the chart.</li>
          <li><B>Lab studies (abstracts):</B> <A href={PHAT}>Phat, Moon and Lee, Food Chemistry, 2016</A>; <A href={MAU}>Mau and others, Food Chemistry, 2001</A>; <A href={TSAI07}>Tsai and others, Food Chemistry, 2007</A>; <A href={TSAI08}>Tsai and others, Food Chemistry, 2008</A>. Water: USDA FoodData Central.</li>
          <li><B>Limits:</B> we found no published glutamate figure for oyster, maitake or lion&apos;s mane in the sources we could open, so those rows carry a flavor note and a lab ranking only. Taste words are descriptions, not measurements, and people differ.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>This page is about mushrooms sold as food.</B> Never taste a wild mushroom to find out what it is. Taste does not tell a poisonous mushroom from an edible one. Start with the <A href="/">free mushroom identifier</A> and confirm with a local expert.</P>
    </ToolShell>
  )
}
