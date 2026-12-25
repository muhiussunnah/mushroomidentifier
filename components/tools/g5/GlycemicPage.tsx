import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, typeInfo, rawByType, fdcUrl, fmt, netCarbs, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const GI = 'https://glycemicindex.com/gi-search/?food_name=mushroom'
const rows = rawByType().map((x) => x.f).sort((a, b) => netCarbs(a) - netCarbs(b))
const white = rows.find((f) => f.type === 'white') as Food
const top = rows[rows.length - 1]
const name = (f: Food) => typeInfo(f.type).name
const shii = nutrition.foods.find((f) => f.type === 'shiitake' && f.form === 'cooked') as Food
/** Grams of raw mushroom that hold 50 g of net carbs, the amount a standard GI test needs. */
const need = (f: Food) => Math.round((50 / netCarbs(f)) * 100)
const lb = (g: number) => fmt(g / 453.592, 1)
const checked = longDate(nutrition.checked)
const DESC = `Glycemic index of mushrooms: no tested value exists for plain mushrooms, because a test needs ${lb(need(white))} lb of them. We worked out the highest possible glycemic load for ${rows.length} types from USDA carbs.`
const faq: Faq[] = [
  { q: 'What is the glycemic index of mushrooms?', a: `There is no tested number for plain mushrooms. The University of Sydney database, the main reference, lists only mushroom soups. Websites that give an exact figure such as 10 or 15 are estimating. What can be worked out is the ceiling: a 100 gram serving of white mushrooms cannot have a glycemic load above ${fmt(netCarbs(white))}.` },
  { q: 'What is the glycemic load of mushrooms?', a: `Very low. Glycemic load is GI times grams of carbohydrate divided by 100. Even if mushrooms had the highest possible GI of 100, 100 grams of raw white mushrooms would come to ${fmt(netCarbs(white))}, and ${name(top).toLowerCase()}, the highest type, to ${fmt(netCarbs(top))}. A load of 10 or less counts as low.` },
  { q: 'Why has nobody tested mushrooms?', a: `A standard GI test feeds people 50 grams of available carbohydrate. For white mushrooms that is about ${lb(need(white))} pounds in one sitting. Labs skip foods with so little carbohydrate.` },
  { q: 'Do mushrooms raise blood sugar?', a: `They hold little that could: ${fmt(netCarbs(white))} grams of net carbs per 100 grams for white mushrooms. What you eat with them matters far more. Bread crumbs, rice, pasta and thickened soups bring most of the carbohydrate. If you manage diabetes, follow the plan from your care team.` },
  { q: 'Does mushroom soup have a glycemic index?', a: 'Yes. The Sydney database lists two chicken and mushroom soups at 46 and 69 and a mushroom barley soup at 45. The starch in those soups comes from flour, noodles or barley, not from the mushrooms.' },
]
export const glycemicMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GlycemicPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: nutrition.checked, crumb: 'Glycemic Index of Mushrooms', faq, dataset: { name: 'Highest possible glycemic load of mushrooms', description: DESC, variables: ['Net carbohydrate per 100 g', 'Highest possible glycemic load per 100 g', 'Weight holding 50 g of net carbs'], keywords: ['glycemic index of mushrooms', 'glycemic load of mushrooms'], creditTo: 'https://fdc.nal.usda.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Glycemic Index of Mushrooms" badges={['Data Check', `Checked ${shortDate(nutrition.checked)}`]} updated={shortDate(nutrition.checked)} schema={schema}>
      <P><B>Plain mushrooms have no tested glycemic index. We searched the University of Sydney database on {checked} and found only three mushroom soups.</B> The reason is simple: a standard GI test uses 50 grams of carbohydrate, and white mushrooms would take about {lb(need(white))} pounds to supply it. What you can know for certain is the ceiling on their glycemic load, and it is very low.</P>
      <Takeaways>
        <li><B>Tested GI for plain mushrooms:</B> none in the Sydney database.</li>
        <li><B>Highest possible glycemic load, 100 g white mushrooms:</B> {fmt(netCarbs(white))}. Ten or less counts as low.</li>
        <li><B>Highest of {rows.length} types:</B> {name(top).toLowerCase()}, {fmt(netCarbs(top))} per 100 g.</li>
        <li><B>Exact GI numbers you see online</B> for plain mushrooms are estimates.</li>
      </Takeaways>
      <Section>
        <H2 id="load">The Highest Glycemic Load Mushrooms Could Have</H2>
        <P><B>We assumed the worst case, a GI of 100, the same as pure glucose, and the load still stays low.</B> The real figure can only be lower. The last column shows why labs do not run the test.</P>
        <Table head={['Mushroom, raw', 'Net carbs per 100 g', 'Highest possible load per 100 g', 'Weight needed for a GI test']}>
          {rows.map((f) => (<Row key={f.fdcId}><td className={td} style={strong}><A href={fdcUrl(f.fdcId)}>{name(f)}</A></td><td className={td}>{fmt(netCarbs(f))} g</td><td className={td} style={strong}>{fmt(netCarbs(f))}</td><td className={td}>{lb(need(f))} lb</td></Row>))}
        </Table>
        <P>Cooked shiitake is the densest cooked record at {fmt(netCarbs(shii))} g of net carbs per 100 g, because it loses water in the pan. Its worst case load for a 72 g serving of four mushrooms is {fmt((netCarbs(shii) * 72) / 100)}, still low.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="tested">Which Mushroom Foods Have a Tested GI?</H2>
        <P><B>Three, and all are soups.</B> This is every result for &quot;mushroom&quot; in the <A href={GI}>University of Sydney GI search</A>.</P>
        <Table head={['Food', 'GI', 'Carbohydrate in the serving', 'Glycemic load']}>
          {[['Chicken and mushroom soup', '46', '20 g', '9'], ['Chicken and mushroom soup, second test', '69', '20 g', '14'], ["Mushroom barley soup, ready to serve, President's Choice Blue Menu", '45', '20 g', '9']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}
        </Table>
        <P>A GI of 55 or less is low, 56 to 69 medium and 70 or more high.</P>
      </Section>
      <Section>
        <H2 id="method">How Did We Work This Out?</H2>
        <Bullets>
          <li><B>Net carbs:</B> carbohydrate minus fiber, from USDA FoodData Central.</li>
          <li><B>Highest possible load:</B> net carbs times a GI of 100, divided by 100. It is a ceiling, not an estimate of the real value.</li>
          <li><B>Weight for a test:</B> the raw weight that holds 50 g of net carbs, the usual test portion.</li>
          <li><B>This is food data, not medical advice.</B></li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
