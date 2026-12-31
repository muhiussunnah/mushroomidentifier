import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CookTimer from '@/components/tools/g6/CookTimer'
import { COOK, METHODS, rowsFor, range, span, type Method } from '@/components/tools/g6/cook'
import { COOKED_YIELD } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fdcUrl, fmt, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const sources = new Set(COOK.map((r) => r.by)).size
const main: Record<Method, string> = { saute: 'White or cremini', roast: 'White or cremini, whole', air: 'White or cremini, whole', grill: 'Portobello and other large caps', boil: 'White or cremini', steam: 'White or cremini, whole', micro: 'White or cremini, sliced' }
const R = Object.fromEntries(METHODS.map((m) => [m.k, range(rowsFor(m.k, main[m.k]))])) as Record<Method, ReturnType<typeof range>>
const s = (m: Method) => span(R[m].lo, R[m].hi)
const done: Record<Method, string> = { saute: 'The liquid is gone and the cut sides are golden', roast: 'Edges are brown and the pan is nearly dry', air: 'Shrunken and browned', grill: 'Grill marks on both sides, tender in the middle', boil: 'Tender when pierced', steam: 'Hot through and tender', micro: 'Soft, sitting in their own juice' }
const heat: Partial<Record<Method, string>> = { saute: 'not stated in degrees', grill: '4 to 6 inches from the heat', boil: 'boiling water', steam: 'over boiling water' }
const food = (id: number) => nutrition.foods.find((f) => f.fdcId === id) as Food
const raw = food(169251)
const cooked = [169252, 169253, 169402, 169254].map(food)
const MT = 'https://dphhs.mt.gov/publichealth/cdepi/diseases/MorelMushrooms', FDA = 'https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023'
const DESC = `Saute mushrooms ${s('saute')} minutes, roast ${s('roast')}, air fry ${s('air')}, microwave ${s('micro')}. Timer with ${COOK.length} published times from ${sources} sources, by method, type and cut.`
const faq: Faq[] = [
  { q: 'How long do you saute mushrooms?', a: `${s('saute')} minutes, depending on what you want. The short times give tender mushrooms with some juice. The long ones, from America's Test Kitchen and Monterey Mushrooms, cook off the water first and brown them well.` },
  { q: 'How long do you air fry mushrooms?', a: `${s('air')} minutes for whole mushrooms at 375 to 400 F, and about 5 minutes for 1/4 inch slices at 400 F. Shake the basket halfway. Test with a fork before you add more time.` },
  { q: 'How long do you boil mushrooms?', a: '5 to 10 minutes in salted water. Dried mushrooms need 15 to 30 minutes at a simmer. Food Republic boils them first and browns them after for a deeper flavor.' },
  { q: 'Can you overcook mushrooms?', a: 'It is hard to do. Food Republic, citing New Scientist, says their cells contain chitin, which does not break down in ordinary cooking heat. So they stay firm where vegetables go soft. They can still dry out or burn once the liquid is gone.' },
  { q: 'Do mushrooms have to be cooked?', a: 'Store-bought white, cremini and portobello mushrooms are widely eaten raw. Wild mushrooms should always be cooked. FDA also tells people who are pregnant, 65 or older, or have a weak immune system not to eat raw enoki.' },
  { q: 'How long do morels need to cook?', a: 'Montana health officials say to cook them thoroughly, and give no exact time. Raw and partly cooked morels made 51 people ill at one restaurant in 2023, and two of them died. FDA warns that even good cooking is no guarantee.' },
]
export const cookTimesMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CookTimesPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Cook Times', faq, dataset: { name: 'Published mushroom cooking times by method and type', description: DESC, variables: ['Method', 'Mushroom and cut', 'Minutes', 'Temperature', 'Source'], keywords: ['how long to cook mushrooms', 'air fry mushrooms', 'how long to boil mushrooms'], creditTo: 'https://www.mushroomcouncil.com/how-to/prepare/' } })
  const others = COOK.filter((r) => !r.cut.startsWith('White') && r.m !== 'grill')
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Cook Times" badges={['Kitchen Timer', `${sources} sources`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mushrooms cook in {s('saute')} minutes on the stove, about 20 minutes in a 400 to 450 F oven, and about 10 minutes in an air fryer.</B> The microwave needs only {s('micro')} minutes. We collected {COOK.length} published times from {sources} sources, and the tool shows the full range for each method.</P>
      <Takeaways>
        <li><B>Saute:</B> {s('saute')} minutes. The longest times are for deep browning.</li>
        <li><B>Roast:</B> {s('roast')} minutes. Four of eight sources use 450 F.</li>
        <li><B>Air fry:</B> {s('air')} minutes whole, about 5 sliced.</li>
        <li><B>Boil:</B> {s('boil')} minutes fresh, 15 to 30 dried.</li>
        <li><B>Wild mushrooms:</B> cook them through, always.</li>
      </Takeaways>
      <Section><H2 id="timer">Mushroom Cooking Timer</H2><CookTimer /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Mushroom Cooking Times by Method</H2>
        <P><B>The microwave is the fastest and the oven the slowest.</B> Times are for white and cremini mushrooms, except grilling, which is for large caps.</P>
        <Table head={['Method', 'Minutes', 'Temperature', 'Sources', 'Done when']}>{METHODS.map((m) => (<Row key={m.k}><td className={td} style={strong}>{m.l}</td><td className={td} style={strong}>{s(m.k)}</td><td className={td}>{R[m.k].temps.length > 1 ? `${R[m.k].temps[0].replace(' F', '')} to ${R[m.k].temps[R[m.k].temps.length - 1]}` : R[m.k].temps[0] ?? heat[m.k]}</td><td className={td}>{R[m.k].n}</td><td className={td} style={{ minWidth: 190 }}>{done[m.k]}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="types">How Long Do Shiitake, Oyster and Other Types Take?</H2>
        <P><B>Oyster mushrooms are the quickest, at about 7 minutes in a pan. Shiitake and chanterelles need 12 to 13.</B> We found few published times for specialty kinds, so each row below rests on one source.</P>
        <Table head={['Mushroom', 'Method', 'Minutes', 'How', 'Source']}>{others.map((r) => (<Row key={r.cut + r.m}><td className={td} style={strong}>{r.cut}</td><td className={td}>{METHODS.find((m) => m.k === r.m)?.l}{r.temp ? `, ${r.temp}` : ''}</td><td className={td} style={strong}>{span(r.lo, r.hi)}</td><td className={td} style={{ minWidth: 180 }}>{r.how}</td><td className={td}><A href={r.u}>{r.by}</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="shrink">How Much Do Mushrooms Shrink When You Cook Them?</H2>
        <P><B>Plan on losing about half the weight.</B> USDA&apos;s Food Buying Guide gets {fmt(COOKED_YIELD * 16)} oz of cooked, drained mushrooms from 1 lb of fresh, a loss of {Math.round((1 - COOKED_YIELD) * 100)}%. A German federal food table measured much less for gently stewed mushrooms: 18%. USDA drains the mushrooms first, and the German figure is for gentle stewing. If you keep the juice, you keep more of the weight.</P>
        <Table head={['White mushrooms', 'Water left', 'Calories per 100 g', 'Potassium per 100 g']}>{[raw, ...cooked].map((f) => (<Row key={f.fdcId}><td className={td} style={strong}><A href={fdcUrl(f.fdcId)}>{f.fdcId === raw.fdcId ? 'Raw' : f.form.charAt(0).toUpperCase() + f.form.slice(1)}</A></td><td className={td}>{fmt(f.n.water)}%</td><td className={td}>{fmt(f.n.kcal, 0)}</td><td className={td}>{fmt(f.n.potassium, 0)} mg</td></Row>))}</Table>
        <P>Butter and oil change the calories far more than time does. See <To slug="/sauteed-mushroom-calories">sauteed mushroom calories</To>.</P>
      </Section>
      <Section>
        <H2 id="wild">Which Mushrooms Must Be Cooked Through?</H2>
        <P><B>All wild mushrooms, and morels above all.</B> In 2023 a restaurant in Bozeman, Montana served raw and undercooked morels. <A href={MT}>State officials counted</A> 51 people ill, three in hospital and two deaths. Raw morels were linked more strongly to illness than partly cooked ones, but both made people sick.</P>
        <P><A href={FDA}>FDA says</A> cooking lowers the risk from morels but gives &quot;no guarantee of safety&quot;. No amount of cooking makes a poisonous species edible. If anyone feels ill after eating mushrooms, call Poison Control at <A href="tel:18002221222">1-800-222-1222</A>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Times:</B> {Array.from(new Map(COOK.map((r) => [r.by, r.u])).entries()).map(([by, u], i) => (<span key={by}>{i ? ', ' : ''}<A href={u}>{by}</A></span>))}. All read on {longDate(CHECKED)}.</li>
          <li><B>Weight and water:</B> USDA Food Buying Guide, <A href="https://www.dpi.nc.gov/media/13690/download?attachment">vegetable section</A>, USDA FoodData Central, and <A href="https://publikationen.bibliothek.kit.edu/9642002/1928">Bognar 2002</A>, the German table.</li>
          <li><B>Limits:</B> sources use different pan sizes, amounts and cuts, and often do not say which. A full pan can double the time. Use the range to know when to start checking.</li>
          <li><B>Left out:</B> Betty Crocker prints 5 to 10 minutes for roasting without a temperature, so we did not count it.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
