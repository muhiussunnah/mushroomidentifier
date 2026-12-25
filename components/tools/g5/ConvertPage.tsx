import ToolShell from '@/components/tools/ToolShell'
import Convert, { type ConvType } from '@/components/tools/g5/Convert'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, TYPES, primary, fdcUrl, fmt } from '@/lib/nutrition'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const dryWater = nutrition.foods.find((f) => f.form === 'dried')?.n.water as number
const types: (ConvType & { id: number })[] = TYPES.map((t) => { const f = primary(t.key); const p = f.portions
  const s = p.find((x) => /cup/.test(x.label) && /slice|dice|^1 cup$/.test(x.label)); const w = p.find((x) => /cup/.test(x.label) && /whole/.test(x.label)); const one = p.find((x) => /medium|piece whole|^1 piece$/.test(x.label) && !/cup/.test(x.label))
  return { key: t.key, name: t.name, id: f.fdcId, water: f.n.water, cupSliced: s?.g ?? null, cupWhole: w?.g ?? null, piece: one ? { l: /medium/.test(one.label) ? 'medium mushrooms' : 'whole mushrooms', g: one.g } : null } })
const ratio = (t: ConvType) => (100 - dryWater) / (100 - t.water)
const white = types.find((t) => t.key === 'white') as (typeof types)[number]
const cs = white.cupSliced as number
const med = (white.piece as { g: number }).g
const sorted = [...types].sort((a, b) => ratio(b) - ratio(a))
const checked = longDate(nutrition.checked)
const DESC = `Mushroom conversion calculator: 8 oz is about ${fmt(226.8 / cs, 1)} cups sliced or ${fmt(226.8 / med, 0)} medium mushrooms. Cups, ounces, pieces and dried weight for ${types.length} types from USDA data.`
const faq: Faq[] = [
  { q: 'How many cups is 8 oz of mushrooms?', a: `About ${fmt(226.8 / cs, 1)} cups sliced. USDA weighs a cup of sliced raw white mushrooms at ${fmt(cs, 0)} grams, and 8 ounces is 226.8 grams. Whole white mushrooms take about ${fmt(226.8 / (white.cupWhole as number), 1)} cups.` },
  { q: 'How many mushrooms are in a pound?', a: `About ${fmt(453.6 / med, 0)} medium white mushrooms, at ${fmt(med, 0)} grams each in the USDA data. Large ones weigh 23 grams, which makes about ${fmt(453.6 / 23, 0)}.` },
  { q: 'How much dried mushroom equals fresh?', a: `One ounce of dried shiitake stands in for about ${fmt(ratio(types.find((t) => t.key === 'shiitake') as ConvType), 0)} ounces of fresh. For white mushrooms it is about ${fmt(ratio(white), 0)} to 1, because they hold more water.` },
  { q: 'How long does it take to dehydrate mushrooms?', a: 'Colorado State University Extension gives 8 to 10 hours in a dehydrator at 140°F, and up to twice as long in an oven. Thickness, humidity and the machine move the time. Our guide on how to dry mushrooms compares the extension advice step by step.' },
  { q: 'How much do mushrooms shrink when cooked?', a: 'A lot. USDA weighs a cup of raw sliced white mushrooms at 70 grams and a cup of boiled pieces at 156 grams, so it takes more than two raw cups to fill one cooked cup.' },
]
export const convertMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ConvertPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: nutrition.checked, crumb: 'Mushroom Conversion Calculator', faq, dataset: { name: 'Mushroom weights, cups and fresh to dried ratios', description: DESC, variables: ['Grams per cup', 'Grams per mushroom', 'Fresh to dried ratio'], keywords: ['8 oz mushrooms to cups', 'how many mushrooms in a pound', 'dried mushrooms to fresh ratio'], creditTo: 'https://fdc.nal.usda.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Conversion Calculator" badges={['Kitchen Calculator', 'USDA weights']} updated={shortDate(nutrition.checked)} schema={schema}>
      <P><B>8 ounces of mushrooms is about {fmt(226.8 / cs, 1)} cups sliced, {fmt(226.8 / med, 0)} medium mushrooms, or {fmt(8 / ratio(white), 1)} ounces dried.</B> The converter works for {types.length} kinds and goes in every direction: cups to ounces, pieces to pounds, dried to fresh.</P>
      <Takeaways>
        <li><B>1 cup sliced white mushrooms:</B> {fmt(cs, 0)} g, {fmt(cs / 28.35, 1)} oz.</li>
        <li><B>1 pound:</B> about {fmt(453.6 / cs, 1)} cups sliced or {fmt(453.6 / med, 0)} medium mushrooms.</li>
        <li><B>Fresh to dried:</B> from {fmt(ratio(sorted[sorted.length - 1]), 0)} to 1 ({sorted[sorted.length - 1].name.toLowerCase()}) up to {fmt(ratio(sorted[0]), 0)} to 1 ({sorted[0].name.toLowerCase()}).</li>
        <li><B>Rule of thumb:</B> divide the fresh weight by ten and you are close for most kinds.</li>
      </Takeaways>
      <Section><H2 id="converter">Convert Cups, Ounces, Pieces and Dried Mushrooms</H2><Convert types={types.map(({ id: _i, ...t }) => t)} dryWater={dryWater} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="cups">How Much Does a Cup of Mushrooms Weigh?</H2>
        <Table head={['Mushroom, raw', 'Cup sliced or diced', 'Cup whole', 'One mushroom', 'Cups in 8 oz']}>{types.filter((t) => t.cupSliced || t.piece).map((t) => (<Row key={t.key}><td className={td} style={strong}><A href={fdcUrl(t.id)}>{t.name}</A></td><td className={td}>{t.cupSliced ? `${fmt(t.cupSliced, 0)} g` : 'not weighed'}</td><td className={td}>{t.cupWhole ? `${fmt(t.cupWhole, 0)} g` : 'not weighed'}</td><td className={td}>{t.piece ? `${fmt(t.piece.g)} g` : 'not weighed'}</td><td className={td}>{t.cupSliced ? fmt(226.8 / t.cupSliced, 1) : ''}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="dried">Fresh to Dried Mushroom Ratio by Type</H2>
        <P><B>We worked the ratio out from water content, not from a rule of thumb.</B> Drying removes water and leaves everything else. USDA measured dried shiitake at {fmt(dryWater, 1)}% water, so we used that as the finish line for every kind.</P>
        <Table head={['Mushroom', 'Water when fresh', 'Fresh pounds for 1 pound dried', '1 pound fresh gives']}>{sorted.map((t) => (<Row key={t.key}><td className={td} style={strong}>{t.name}</td><td className={td}>{fmt(t.water, 1)}%</td><td className={td} style={strong}>{fmt(ratio(t), 1)}</td><td className={td}>{fmt(16 / ratio(t), 1)} oz dried</td></Row>))}</Table>
        <P>Sellers of dried morels state 6 to 10 pounds of fresh for one dried pound in our <A href="/morel-mushroom-price">morel price check</A>. The water math gives {fmt(ratio(types.find((t) => t.key === 'morel') as ConvType), 1)}, right inside that range.{liveToolTitle('/mushroom-calories') ? <> For calories per cup, see <A href="/mushroom-calories">mushroom calories</A>.</> : null}</P>
      </Section>
      <Section>
        <H2 id="method">How the Converter Works</H2>
        <Bullets>
          <li><B>Weights:</B> the cup and piece weights USDA publishes in FoodData Central, read on {checked}.</li>
          <li><B>Drying:</B> (100 minus water when dried) divided by (100 minus water when fresh).</li>
          <li><B>Limits:</B> wet or old mushrooms change the result, and a &quot;cup&quot; depends on how you slice. Weigh when it matters.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
