import ToolShell from '@/components/tools/ToolShell'
import PanCalc from '@/components/tools/g5/PanCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-cooked.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { primary, fdcUrl, fmt } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { id: number; name: string; usda: string; n: Record<string, number>; portions: { l: string; g: number }[] }
const data = raw as unknown as { checked: string; rows: R[] }
const row = (name: string) => data.rows.find((r) => r.name.startsWith(name)) as R
const plain = row('Cooked, no added fat'); const butter = row('Sauteed in butter'); const oil = row('Sauteed in oil'); const fried = row('Fried'); const stuffed = row('Stuffed'); const soup = row('Cream of mushroom'); const rawM = row('Raw')
const at = (r: R, g: number, k = 'kcal') => ((r.n[k] ?? 0) * g) / 100
const por = (r: R, l: string) => r.portions.find((p) => p.l === l)?.g ?? 0
const cup = (r: R) => { const g = por(r, '1 cup'); return g ? `${fmt(at(r, g), 0)} (${g} g)` : '' }
const checked = longDate(data.checked)
const list = [...data.rows].sort((a, b) => a.n.kcal - b.n.kcal)
const DESC = `Sauteed mushroom calories: ${fmt(butter.n.kcal, 0)} per 100 g in butter, ${fmt(oil.n.kcal, 0)} in oil, ${fmt(plain.n.kcal, 0)} with no fat. USDA values for fried, stuffed, pickled and cream of mushroom soup, with a pan calculator.`
const faq: Faq[] = [
  { q: 'How many calories are in sauteed mushrooms?', a: `USDA lists ${fmt(butter.n.kcal, 0)} calories per 100 grams for fresh mushrooms cooked with butter or margarine and ${fmt(oil.n.kcal, 0)} for mushrooms cooked with oil. A cup (160 g) comes to ${fmt(at(butter, 160), 0)} and ${fmt(at(oil, 160), 0)} calories.` },
  { q: 'How many calories are in fried mushrooms?', a: `${fmt(fried.n.kcal, 0)} calories per 100 grams for battered or breaded fried mushrooms. A fast food order (70 g) has ${fmt(at(fried, 70), 0)} and one whole fried mushroom (20 g) about ${fmt(at(fried, 20), 0)}.` },
  { q: 'How many calories are in stuffed mushrooms?', a: `One stuffed cap (25 g) has about ${fmt(at(stuffed, 25), 0)} calories in the USDA record, and 100 grams has ${fmt(stuffed.n.kcal, 0)}. Fillings vary a lot, so a cap full of sausage or cream cheese will run higher.` },
  { q: 'How many calories are in cream of mushroom soup?', a: `A cup (255 g) of prepared cream of mushroom soup has ${fmt(at(soup, 255), 0)} calories, ${fmt(at(soup, 255, 'fat'), 0)} grams of fat and ${fmt(at(soup, 255, 'sodium'), 0)} mg of sodium in the USDA record.` },
  { q: 'Do mushrooms lose calories when cooked?', a: `No. They lose water, so 100 grams of cooked mushrooms holds more mushroom than 100 grams of raw. That is why the figure rises from ${fmt(rawM.n.kcal, 0)} raw to ${fmt(plain.n.kcal, 0)} cooked without fat.` },
  { q: 'What is the lowest calorie way to cook mushrooms?', a: `Without added fat: ${fmt(plain.n.kcal, 0)} calories per 100 grams. Start them in a dry pan or with a splash of water or broth. They release enough water to cook in, and a teaspoon of butter at the end adds 34 calories instead of 102.` },
]
export const cookedMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CookedPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const max = Math.max(...data.rows.map((r) => r.n.kcal))
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'Cooked Mushroom Calories', faq, dataset: { name: 'Calories in cooked mushroom dishes', description: DESC, variables: ['Energy (kcal)', 'Fat (g)', 'Sodium (mg)'], keywords: ['sauteed mushroom calories', 'fried mushroom calories', 'stuffed mushroom calories'], creditTo: 'https://fdc.nal.usda.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Cooked Mushroom Calories" badges={['Nutrition Data', 'Pan Calculator']} updated={shortDate(data.checked)} schema={schema}>
      <P><B>Sauteed mushrooms have {fmt(butter.n.kcal, 0)} calories per 100 grams when cooked in butter and {fmt(oil.n.kcal, 0)} when cooked in oil, according to USDA. Fried ones have {fmt(fried.n.kcal, 0)}.</B> The mushrooms hardly change; the fat and the coating do. The calculator splits your own pan into mushroom calories and fat calories.</P>
      <Takeaways>
        <li><B>Sauteed, a cup:</B> {fmt(at(butter, 160), 0)} calories in butter, {fmt(at(oil, 160), 0)} in oil.</li>
        <li><B>Cooked without fat, a cup:</B> {fmt(at(plain, 155), 0)} calories.</li>
        <li><B>Fried:</B> {fmt(fried.n.kcal / plain.n.kcal, 1)} times the calories of plain cooked mushrooms, weight for weight.</li>
        <li><B>Stuffed:</B> about {fmt(at(stuffed, 25), 0)} calories a cap.</li>
        <li><B>Salt:</B> pickled mushrooms are highest, {fmt(row('Pickled').n.sodium, 0)} mg of sodium per 100 g.</li>
      </Takeaways>
      <Section><H2 id="calculator">Sauteed Mushroom Calorie Calculator</H2><P><B>Weigh the mushrooms raw and count the fat you add.</B> One tablespoon of butter in 8 ounces of mushrooms brings about two thirds of the calories in the pan.</P><PanCalc rawKcal={primary('white').n.kcal} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Cooked Mushroom Calories Compared</H2>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {list.map((r) => (<div key={r.id} className="py-1 text-sm"><div className="flex justify-between" style={{ color: 'var(--text-muted)' }}><span style={{ color: 'var(--text-primary)' }}>{r.name}</span><span>{fmt(r.n.kcal, 0)} per 100 g</span></div><div style={{ height: 10, width: `${(r.n.kcal / max) * 100}%`, background: r.n.kcal > 100 ? '#a83a16' : '#e8b06a', borderRadius: 4 }} /></div>))}
        </div>
        <Table head={['Dish', 'Calories per 100 g', 'Per cup', 'Fat', 'Carbs', 'Protein', 'Sodium']}>{data.rows.map((r) => (<Row key={r.id}><td className={td} style={strong}><A href={fdcUrl(r.id)}>{r.name}</A></td><td className={td}>{fmt(r.n.kcal, 0)}</td><td className={`${td} whitespace-nowrap`}>{cup(r)}</td><td className={`${td} whitespace-nowrap`}>{fmt(r.n.fat)} g</td><td className={`${td} whitespace-nowrap`}>{fmt(r.n.carbs)} g</td><td className={`${td} whitespace-nowrap`}>{fmt(r.n.protein)} g</td><td className={`${td} whitespace-nowrap`}>{fmt(r.n.sodium, 0)} mg</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="portions">Calories per Piece and per Serving</H2>
        <Table head={['Dish', 'Portion', 'Weight', 'Calories']}>{data.rows.flatMap((r) => r.portions.map((p) => (<Row key={r.id + p.l}><td className={td} style={strong}>{r.name}</td><td className={td}>{p.l}</td><td className={td}>{p.g} g</td><td className={td}>{fmt(at(r, p.g), 0)}</td></Row>)))}</Table>
      </Section>
      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <Bullets>
          <li><B>Dishes:</B> the USDA Food and Nutrient Database for Dietary Studies (FNDDS, published October 2024), read on {checked}. It describes foods as people eat them, with a typical amount of fat and salt.</li>
          <li><B>Calculator:</B> raw white mushrooms from USDA SR Legacy plus the fat you enter.</li>
          <li><B>Why the raw figure differs from other pages:</B> FNDDS lists {fmt(rawM.n.kcal, 0)} calories for raw mushrooms and SR Legacy 22 for white ones. They are separate USDA sources.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
