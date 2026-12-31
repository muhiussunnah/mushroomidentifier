import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CreamSub from '@/components/tools/g6/CreamSub'
import { soup, fx, CAN_G, ING, type SoupOpts } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { fdcUrl } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import soups from '@/lib/data/g6-cream-soup.json'

type Label = { id: number; brand: string; form: string; tag: string; kcal: number; na: number; fat: number; date: string }
const rows = soups.rows as unknown as Label[]
const byId = (id: number) => rows.find((r) => r.id === id) as Label
const pick = (brand: string, tag: string) => rows.find((r) => r.brand === brand && r.form === 'condensed' && r.tag === tag) as Label
const regular = pick("Campbell's", '')
const perCan = (r: Label, k: 'kcal' | 'na' | 'fat') => (r[k] * CAN_G) / 100
const base: SoupOpts = { cans: 1, thick: false, dairyFree: false, glutenFree: false, noSalt: false, noMushroom: false }
const home = soup(base), thick = soup({ ...base, thick: true }), unsalted = soup({ ...base, noSalt: true }), df = soup({ ...base, dairyFree: true }), gf = soup({ ...base, glutenFree: true }), nm = soup({ ...base, noMushroom: true }), all = soup({ ...base, dairyFree: true, glutenFree: true, noSalt: true })
const CHECKED = soups.checked
const canNa = perCan(regular, 'na')
const cut = Math.round((1 - home.na / canNa) * 100)
const saltTsp = canNa / ((ING.salt.na * 6) / 100)
const buy: { r: Label; note: string }[] = [
  { r: regular, note: 'The can most recipes mean' }, { r: pick("Campbell's", '25% less sodium'), note: 'Same calories, a quarter less sodium' }, { r: pick("Campbell's", 'unsalted'), note: 'Lowest sodium of the condensed cans we read' },
  { r: pick("Campbell's", 'Healthy Request'), note: 'Less fat and about half the sodium' }, { r: pick("Campbell's", 'gluten free'), note: 'Sold as gluten free' }, { r: pick('Imagine', 'non-dairy, organic'), note: 'Sold as non-dairy' }, { r: pick('Pacific Foods', 'organic'), note: 'Organic, lower fat' },
]
const DESC = `Replace a 10.5 oz can of cream of mushroom soup with 6 oz mushrooms, 3/4 cup milk, butter and flour: ${fx(home.na)} mg sodium instead of ${fx(canNa)}. Calculator by the can.`
const faq: Faq[] = [
  { q: 'What can I use instead of a can of cream of mushroom soup?', a: 'A small white sauce with mushrooms. For one 10.5 oz can: 6 oz of chopped mushrooms, 1 1/2 tablespoons of butter, 1 1/2 tablespoons of flour, 3/4 cup of milk and a pinch of salt. It makes about the same weight as the can.' },
  { q: 'How do I make it dairy-free?', a: `Use olive oil for the butter and a plain unsweetened plant milk for the milk. With almond milk the batch has about ${fx(df.kcal)} calories. For a canned option, look for soups sold as non-dairy: ${soups.milk} of the ${soups.withIngredients} cream of mushroom labels we read list milk or cream.` },
  { q: 'How do I make it gluten-free?', a: `Swap the flour for half as much cornstarch, stirred into the cold milk first. Illinois Extension gives that ratio: 1 tablespoon of cornstarch thickens as much as 2 tablespoons of flour. Of ${soups.withIngredients} soup labels, ${soups.wheat} list wheat.` },
  { q: 'Is homemade lower in calories than the can?', a: `No. The medium version has about ${fx(home.kcal)} calories against ${fx(perCan(regular, 'kcal'))} in the can, because butter and whole milk are richer. What it saves is sodium: about ${cut}% less.` },
  { q: 'Do I add water or milk to the substitute?', a: 'Only if your recipe tells you to dilute the canned soup. The homemade version replaces the condensed soup straight from the can. If the recipe adds a can of milk or water, add the same amount here.' },
  { q: 'Can I make it without mushrooms?', a: 'Yes. Use 2.6 oz of very finely chopped cauliflower, cooked soft, for each can. It keeps the body of the sauce but not the mushroom taste, so season it with garlic, thyme or a little soy sauce if your diet allows them.' },
]
export const creamSubMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CreamSubPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Cream of Mushroom Substitute', faq, dataset: { name: 'Homemade cream of mushroom against the canned label, per 10.5 oz can', description: DESC, variables: ['Sodium per can', 'Calories per can', 'Fat per can', 'Ingredient grams'], keywords: ['cream of mushroom soup substitute', 'cream of mushroom substitute'], creditTo: 'https://fdc.nal.usda.gov/' } })
  const v: { n: string; r: ReturnType<typeof soup> }[] = [{ n: 'Medium, with butter, flour and milk', r: home }, { n: 'Thick, 3 tbsp per cup of milk', r: thick }, { n: 'Medium, no added salt', r: unsalted }, { n: 'Dairy-free, olive oil and almond milk', r: df }, { n: 'Gluten-free, cornstarch', r: gf }, { n: 'No mushrooms, cauliflower', r: nm }, { n: 'Dairy-free, gluten-free, no salt', r: all }]
  return (
    <ToolShell slug={slug} h1={title} crumb="Cream of Mushroom Substitute" badges={['Kitchen Calculator', 'USDA and label data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>To replace one 10.5 oz can of cream of mushroom soup, cook 6 oz of chopped mushrooms in 1 1/2 tablespoons of butter, stir in 1 1/2 tablespoons of flour, and thicken with 3/4 cup of milk.</B> That makes about {fx(home.finished)} g, close to the {CAN_G} g in the can, with about {fx(home.na)} mg of sodium instead of {fx(canNa)} mg.</P>
      <Takeaways>
        <li><B>Sodium:</B> about {cut}% less than the regular can. The can holds as much sodium as {fx(saltTsp, 1)} teaspoon of table salt.</li>
        <li><B>Calories:</B> homemade is higher, about {fx(home.kcal)} against {fx(perCan(regular, 'kcal'))} per can.</li>
        <li><B>Dairy-free:</B> olive oil for butter, plain unsweetened plant milk for milk.</li>
        <li><B>Gluten-free:</B> half as much cornstarch as flour.</li>
        <li><B>No time:</B> unsalted, gluten-free and non-dairy cans exist. The label table is below.</li>
      </Takeaways>
      <Section><H2 id="calculator">Substitute Calculator: How Many Cans Do You Need?</H2><CreamSub can={{ name: "Campbell's Condensed Cream of Mushroom", kcal: regular.kcal, na: regular.na, fat: regular.fat }} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="versions">How Do the Homemade Versions Compare With the Can?</H2>
        <P><B>Every homemade version cuts the sodium by at least {Math.round((1 - Math.max(...v.map((x) => x.r.na)) / canNa) * 100)}%.</B> Leaving out the salt takes it to about {fx(unsalted.na)} mg for the whole batch.</P>
        <Table head={['One can of', 'Sodium', 'Calories', 'Fat', 'Makes']}>
          <Row mark><td className={td} style={strong}>Canned, regular condensed</td><td className={td}>{fx(canNa)} mg</td><td className={td}>{fx(perCan(regular, 'kcal'))}</td><td className={td}>{fx(perCan(regular, 'fat'))} g</td><td className={td}>{CAN_G} g</td></Row>
          {v.map((x) => (<Row key={x.n}><td className={td} style={strong}>{x.n}</td><td className={td}>{fx(x.r.na)} mg</td><td className={td}>{fx(x.r.kcal)}</td><td className={td}>{fx(x.r.fat)} g</td><td className={td}>{fx(x.r.finished)} g</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="cans">Which Canned Soup Fits a Special Diet?</H2>
        <P><B>The unsalted can has {fx(perCan(byId(pick("Campbell's", 'unsalted').id), 'na'))} mg of sodium, the regular one {fx(canNa)} mg.</B> We worked these out per 10.5 oz can from the labels in USDA FoodData Central. The full list is on our page about <To slug="/cream-of-mushroom-soup-calories">cream of mushroom soup calories by brand</To>.</P>
        <Table head={['Condensed soup', 'Sodium per can', 'Calories per can', 'Why pick it', 'Label date']}>{buy.map(({ r, note }) => (<Row key={r.id}><td className={td} style={strong}><A href={fdcUrl(r.id)}>{r.brand}{r.tag ? `, ${r.tag}` : ', regular'}</A></td><td className={td}>{fx(perCan(r, 'na'))} mg</td><td className={td}>{fx(perCan(r, 'kcal'))}</td><td className={td}>{note}</td><td className={td}>{shortDate(r.date)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="pantry">Can You Keep a Dry Mix in the Pantry Instead?</H2>
        <P><B>Yes. North Dakota State University Extension prints a mix that stands in for any cream soup.</B> Combine 4 cups of nonfat dry milk, 1 cup of flour and 1 teaspoon of salt. One can of cream soup is 1 1/4 cups of the mix, 1 1/4 cups of water and 1 tablespoon of margarine, cooked until thick. Add cooked mushrooms for the flavor. A pound of fresh mushrooms cooks down to about 2 cups, so 6 oz gives roughly 3/4 cup.</P>
      </Section>
      <Section>
        <H2 id="thin">Why Did My Substitute Turn Out Thin?</H2>
        <P><B>Mushroom water, most of the time.</B> Raw white mushrooms are {fx(92.45, 0)}% water, and USDA&apos;s Food Buying Guide counts only 0.43 lb of cooked mushrooms from each pound. If that water stays in the pan, it thins the sauce. Cook the mushrooms until the pan is nearly dry before the flour goes in. Our <To slug="/how-long-to-cook-mushrooms">cooking time table</To> shows how long each method takes.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Sauce ratio:</B> <A href="https://iastate.pressbooks.pub/foodpreparationlab/chapter/6-1-starch-paste-characteristics-white-sauces/">Iowa State University food preparation lab manual</A>. It lists the medium sauce as a casserole base.</li>
          <li><B>Cornstarch swap:</B> <A href="https://extension.illinois.edu/blogs/simply-nutritious-quick-and-delicious/2022-11-04-good-gravy-you-need-thickening-agent">Illinois Extension</A>. <B>Dry mix:</B> <A href="https://www.ndsu.edu/agriculture/node/2192">NDSU Extension</A>.</li>
          <li><B>Cooked weight of mushrooms:</B> USDA Food Buying Guide for Child Nutrition Programs, <A href="https://www.dpi.nc.gov/media/13690/download?attachment">vegetable section</A>.</li>
          <li><B>Ingredients and labels:</B> USDA FoodData Central, read on {longDate(CHECKED)}: {([['butter', 'butter'], ['flour', 'flour'], ['milk', 'milk'], ['cornstarch', 'cornstarch'], ['oil', 'olive oil'], ['almondMilk', 'almond milk'], ['cauliflower', 'cauliflower']] as const).map(([k, l], i) => (<span key={k}>{i ? ', ' : ''}<A href={fdcUrl(ING[k].id)}>{l}</A></span>))}.</li>
          <li><B>Limits:</B> we sized the batch by arithmetic to match the weight of a can. Steam lost while you stir makes it smaller and thicker. Your brand of milk or butter changes the numbers a little, and salted butter adds sodium.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
