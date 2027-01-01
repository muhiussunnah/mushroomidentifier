import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsKetoCalc, { type KetoFood } from '@/components/tools/g7/KsKetoCalc'
import { fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { rawByType, netCarbs, fdcUrl, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-ks-keto.json'

type Prep = { k: string; l: string; fdcId: number; usda: string; dataType: string; n: Record<string, number>; cupG: number | null; pieceG: number | null; pieceLabel: string | null }
const data = raw as unknown as { checked: string; foods: Prep[] }
const CHECKED = data.checked
const HARVARD = 'https://nutritionsource.hsph.harvard.edu/healthy-weight/diet-reviews/ketogenic-diet/', ADA = 'https://diabetes.org/food-nutrition/understanding-carbs/get-to-know-carbs', FDC = 'https://fdc.nal.usda.gov/'
const STRICT = 20, HIGH = 50
const cupOf = (f: Food) => f.portions.find((p) => /^1 cup(,? (sliced|pieces|diced))?/.test(p.label) && !/whole/.test(p.label))?.g ?? null
const rawRows = rawByType().map((x) => ({ t: x.t, f: x.f, net: netCarbs(x.f), cup: cupOf(x.f) })).sort((a, b) => a.net - b.net)
const PIECES: Record<string, string> = { canned: 'medium mushrooms', 'dried-shiitake': 'dried mushrooms', boiled: 'mushrooms', fried: 'whole mushrooms', stuffed: 'stuffed caps', pickled: 'whole mushrooms', butter: 'whole mushrooms', oil: 'whole mushrooms' }
const prep = (k: string) => data.foods.find((f) => f.k === k) as Prep
const net = (p: Prep) => Math.max(0, p.n.carbs - (p.n.fiber ?? 0))
const foods: KetoFood[] = [
  ...rawRows.map((r) => ({ k: `raw-${r.t.key}`, l: `${r.t.name}, raw`, carbs: r.f.n.carbs, fiber: r.f.n.fiber ?? 0, cupG: r.cup })),
  ...data.foods.map((p) => ({ k: p.k, l: p.l, carbs: p.n.carbs, fiber: p.n.fiber ?? 0, cupG: p.cupG, pieceG: p.pieceG, pieceLabel: PIECES[p.k] ?? null })),
]
const white = rawRows.find((r) => r.t.key === 'white') as (typeof rawRows)[number]
const whiteCup = ((white.cup as number) * white.net) / 100
const lo = rawRows[0], hi = rawRows[rawRows.length - 1]
/* The measure shown for each prepared food: label, grams. Weights are USDA's own household measures for that record. */
const CASES: { k: string; m: string; g: number }[] = [
  { k: 'fried', m: '1 fast food order', g: 70 }, { k: 'stuffed', m: '1 stuffed cap', g: 25 }, { k: 'tomato-sauce', m: '1 cup', g: 245 }, { k: 'gravy', m: '1 cup', g: 238 },
  { k: 'soup-condensed', m: '1/2 cup from the can', g: 126 }, { k: 'soup-water', m: '1 cup', g: 248 }, { k: 'pickled', m: '1 cup', g: 155 }, { k: 'dried-shiitake', m: '4 dried mushrooms', g: 15 },
  { k: 'shiitake-cooked', m: '1 cup pieces', g: 145 }, { k: 'canned', m: '1 cup', g: 156 }, { k: 'butter', m: '1 cup', g: 160 }, { k: 'boiled', m: '1 cup pieces', g: 156 }, { k: 'stir-fried', m: '1 cup sliced', g: 108 }, { k: 'grilled-portobello', m: '1 cup sliced', g: 121 },
]
const cases = CASES.map((c) => { const p = prep(c.k); return { ...c, p, net: net(p), got: (c.g * net(p)) / 100 } }).sort((a, b) => b.got - a.got)
const fried = cases.find((c) => c.k === 'fried') as (typeof cases)[number], dried = prep('dried-shiitake'), sauce = cases.find((c) => c.k === 'tomato-sauce') as (typeof cases)[number], cooked = cases.find((c) => c.k === 'shiitake-cooked') as (typeof cases)[number]
const DESC = `Mushrooms are keto: raw white mushrooms have ${fx(white.net, 1)} g net carbs per 100 g. Set a daily carb limit and see what ${rawRows.length} types and ${data.foods.length} prepared forms use of it.`
const faq: Faq[] = [
  { q: 'Are mushrooms keto?', a: `Yes. Raw mushrooms have ${fx(lo.net, 1)} to ${fx(hi.net, 1)} grams of net carbs per 100 grams across the ${rawRows.length} types in USDA FoodData Central. A cup of sliced raw white mushrooms has ${fx(whiteCup, 1)} grams, which is ${fx((whiteCup / STRICT) * 100)}% of a strict 20-gram day.` },
  { q: 'How many mushrooms can I eat on keto?', a: `It depends on your limit. At 20 grams of net carbs a day, about ${fx(STRICT / whiteCup, 1)} cups of sliced raw white mushrooms would use the whole day, so one or two cups leave plenty of room. At 50 grams the same math gives about ${fx(HIGH / whiteCup)} cups.` },
  { q: 'Are breaded mushrooms keto?', a: `Not really. USDA lists ${fx(fried.net, 1)} grams of net carbs per 100 grams for battered or breaded fried mushrooms, about ${fx(fried.net / white.net)} times raw white mushrooms. One fast food order of 70 grams has ${fx(fried.got, 1)} grams, which is ${fx((fried.got / STRICT) * 100)}% of a 20-gram day.` },
  { q: 'Are canned mushrooms keto?', a: `Plain canned mushrooms are. Drained, they have ${fx(net(prep('canned')), 1)} grams of net carbs per 100 grams. Canned sauces are different: a cup of canned tomato sauce with mushrooms has ${fx(sauce.got, 1)} grams of net carbs in USDA data.` },
  { q: 'Do dried mushrooms have more carbs?', a: `By weight, yes, because the water is gone. Dried shiitake have ${fx(net(dried), 1)} grams of net carbs per 100 grams. But one dried mushroom weighs only ${dried.pieceG} grams, so it carries about ${fx(((dried.pieceG as number) * net(dried)) / 100, 1)} grams.` },
  { q: 'Which mushroom has the fewest carbs?', a: `Among raw types in USDA data, ${lo.t.name.toLowerCase()} is lowest at ${fx(lo.net, 1)} grams of net carbs per 100 grams and ${hi.t.name.toLowerCase()} is highest at ${fx(hi.net, 1)} grams. All of them fit a keto day in normal portions.` },
]
export const ketoMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function KetoPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Are Mushrooms Keto', faq, dataset: { name: 'Mushroom net carbs against a daily keto limit', description: DESC, variables: ['Net carbs per 100 g', 'Net carbs per cup', 'Share of a 20 g day', 'Cups that fill a daily limit'], keywords: ['are mushrooms keto', 'are mushrooms keto friendly', 'are mushrooms low carb'], creditTo: FDC } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom carb budget calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Are Mushrooms Keto" badges={['Calculator', 'USDA data', `${foods.length} foods`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Yes, mushrooms are keto friendly: a cup of sliced raw white mushrooms has {fx(whiteCup, 1)} g of net carbs, about {fx((whiteCup / STRICT) * 100)}% of a strict 20 g day.</B> Every raw type in USDA data stays under {fx(Math.ceil(hi.net))} g of net carbs per 100 g. What breaks the budget is the coating, the sauce or a cup of rehydrated shiitake. Set your limit and check your portion.</P>
      <KsKetoCalc foods={foods} />
      <Takeaways>
        <li><B>Raw mushrooms:</B> {fx(lo.net, 1)} to {fx(hi.net, 1)} g net carbs per 100 g across {rawRows.length} types.</li>
        <li><B>White button:</B> {fx(STRICT / whiteCup, 1)} cups of raw slices would fill a whole 20 g day.</li>
        <li><B>Battered or breaded:</B> {fx(fried.net, 1)} g net carbs per 100 g, {fx(fried.net / white.net)} times raw.</li>
        <li><B>Cooked shiitake:</B> USDA lists {fx(cooked.net, 1)} g net per 100 g, so one cup uses {fx((cooked.got / STRICT) * 100)}% of a 20 g day.</li>
        <li><B>The limit itself:</B> under 50 g of carbohydrate a day, as low as 20 g (Harvard T.H. Chan School of Public Health).</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="budget">How Much of a Keto Day Does a Cup of Mushrooms Use?</H2>
        <P><B>Between {fx(Math.min(...rawRows.filter((r) => r.cup).map((r) => ((r.cup as number) * r.net) / 100 / STRICT * 100)))}% and {fx(Math.max(...rawRows.filter((r) => r.cup).map((r) => ((r.cup as number) * r.net) / 100 / STRICT * 100)))}% of a 20 g day, for the types USDA gives a cup weight.</B> The last column turns it around: the cups of that mushroom alone that would use all 20 g. For the carb, fiber and sugar figures behind these, see <To slug="/carbs-in-mushrooms">carbs in mushrooms</To>.</P>
        <Table head={['Mushroom, raw', 'Net carbs in 100 g', 'Share of a 20 g day', 'Net carbs in 1 cup', 'Share of a 20 g day', 'Cups that fill 20 g']}>{rawRows.map((r) => { const c = r.cup ? (r.cup * r.net) / 100 : null; return (<Row key={r.t.key}><td className={td} style={strong}><A href={fdcUrl(r.f.fdcId)}>{r.t.name}</A></td><td className={`${td} whitespace-nowrap`}>{fx(r.net, 1)} g</td><td className={td}>{fx((r.net / STRICT) * 100)}%</td><td className={`${td} whitespace-nowrap`}>{c ? `${fx(c, 1)} g (${fx(r.cup as number)} g cup)` : 'no cup weight'}</td><td className={td}>{c ? `${fx((c / STRICT) * 100)}%` : ''}</td><td className={td}>{c ? fx(STRICT / c, 1) : ''}</td></Row>) })}</Table>
      </Section>
      <Section>
        <H2 id="forms">Which Mushroom Dishes Are Not Keto Friendly?</H2>
        <P><B>Breading, stuffing and sauces: one 70 g order of battered fried mushrooms has {fx(fried.got, 1)} g of net carbs, {fx((fried.got / STRICT) * 100)}% of a 20 g day.</B> The table sorts prepared forms by the net carbs in one usual measure. Plain cooked mushrooms stay low at the bottom.</P>
        <Table head={['Prepared mushrooms', 'Net carbs in 100 g', 'Measure', 'Net carbs in it', 'Share of a 20 g day']}>{cases.map((c) => (<Row key={c.k} mark={c.got / STRICT >= 0.5}><td className={td} style={{ ...strong, minWidth: 170 }}><A href={fdcUrl(c.p.fdcId)}>{c.p.l}</A></td><td className={`${td} whitespace-nowrap`}>{fx(c.net, 1)} g</td><td className={td}>{c.m} ({c.g} g)</td><td className={`${td} whitespace-nowrap`}>{fx(c.got, 1)} g</td><td className={td} style={c.got / STRICT >= 0.5 ? { color: '#8a5a00', fontWeight: 600 } : undefined}>{fx((c.got / STRICT) * 100)}%</td></Row>))}</Table>
        <P>Two rows need a note. USDA&apos;s record for cooked shiitake shows {fx(cooked.p.n.carbs, 1)} g of carbohydrate per 100 g, about twice its raw shiitake record ({fx((rawRows.find((r) => r.t.key === 'shiitake') as (typeof rawRows)[number]).f.n.carbs, 1)} g). And dried shiitake look alarming at {fx(net(dried), 1)} g net per 100 g, yet four dried caps weigh 15 g. Weigh dried mushrooms before soaking and the numbers stay honest. More on both in <To slug="/dried-mushroom-nutrition">dried mushroom nutrition</To> and <To slug="/canned-mushrooms">canned mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="limit">What Carb Limit Do Keto Diets Use?</H2>
        <P><B>Usually under 50 g of carbohydrate a day, and as low as 20 g.</B> The <A href={HARVARD}>Harvard T.H. Chan School of Public Health</A> describes the diet that way and adds that there is no single standard version. Popular plans put carbohydrate at 5 to 10% of calories, which Harvard works out to about 40 g on a 2,000-calorie day. The same review lists mushrooms among the non-starchy vegetables keto plans include.</P>
        <P>The calculator offers 20, 30 and 50 g, or your own number. It does not pick one for you. People with diabetes, kidney disease or on medication should set any carb limit with their care team.</P>
      </Section>
      <Section>
        <H2 id="net">Should You Count Net Carbs or Total Carbs?</H2>
        <P><B>&quot;Net carbs&quot; has no legal definition, so the choice is yours.</B> The <A href={ADA}>American Diabetes Association</A> says the term is not used by the Food and Drug Administration, and that FDA recommends total carbohydrate from the Nutrition Facts label. Harvard calls net carbs an unregulated term invented by food manufacturers.</P>
        <P>For mushrooms the gap is small. Raw white mushrooms have {fx(white.f.n.carbs, 1)} g of total carbohydrate and {fx(white.f.n.fiber, 1)} g of fiber per 100 g, so counting total instead of net adds {fx(white.f.n.fiber, 1)} g. Switch the calculator to total carbs to see your day the stricter way. One more detail: mushrooms contain the sugar alcohol mannitol, but USDA lists no sugar alcohol figure for them, so nothing is subtracted for it here. See <To slug="/are-mushrooms-low-fodmap">mushrooms and FODMAPs</To> for what is known about mannitol.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Carbs and fiber:</B> <A href={FDC}>USDA FoodData Central</A>, per 100 g. Raw types use the standard (SR Legacy) record, or the 2021 lab record where that is all USDA has. Fried, stuffed, pickled and fat-added forms are survey (FNDDS) records published October 31, 2024.</li>
          <li><B>Cup and piece weights:</B> the household measures USDA lists for each record. Five raw types have none.</li>
          <li><B>Keto limits:</B> <A href={HARVARD}>Harvard T.H. Chan School of Public Health, diet review</A>. <B>Net carbs:</B> <A href={ADA}>American Diabetes Association</A>. All read on {longDate(CHECKED)}.</li>
          <li><B>Limits:</B> survey records describe an average recipe. A restaurant&apos;s breading or a brand&apos;s sauce can differ, so read the label when there is one. The page gives carb arithmetic, not medical advice.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Store mushrooms only.</B> Carb counts say nothing about whether a wild mushroom is edible. For related numbers, see <To slug="/fiber-in-mushrooms">fiber in mushrooms</To> and the <To slug="/glycemic-index-of-mushrooms">glycemic index of mushrooms</To>.</P>
    </ToolShell>
  )
}
