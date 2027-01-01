import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcPanTool from '@/components/tools/g7/KcPanTool'
import { SRC, LM_METHODS, SQIN_PER_OZ, PANS, YIELD_LOW, yieldHigh, OZ_PER_SERVING, type SrcKey } from '@/components/tools/g7/kcLions'
import { ING } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fdcUrl, fmt, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const food = (id: number) => nutrition.foods.find((f) => f.fdcId === id) as Food
const lm = food(1999626), shiitakeCooked = food(168437)
const HIGH = yieldHigh(lm.n.water, shiitakeCooked.n.water)
const lbArea = 16 * SQIN_PER_OZ
const floor10 = (PANS.find((p) => p.k === 'f10') as { area: number }).area
const butterTbsp = ((ING.butter.cup as number) / 16) * (ING.butter.kcal / 100)
const S = ({ k, children }: { k: SrcKey; children?: React.ReactNode }) => <A href={SRC[k].u}>{children ?? SRC[k].n}</A>
const names = Array.from(new Set(LM_METHODS.map((r) => SRC[r.s].n)))
const DESC = `Dry saute lion's mane 2 to 4 minutes, then brown it in butter 2 to 3 minutes a side. Batch tool by pan size; 1 lb cooks down to ${fmt(16 * YIELD_LOW, 0)} to ${fmt(16 * HIGH, 0)} oz.`
const faq: Faq[] = [
  { q: "How long does lion's mane take to cook?", a: "About 6 to 10 minutes in a pan: 2 to 4 minutes dry, then 2 to 3 minutes a side in butter or oil. In the oven, published recipes roast it for 15 to 25 minutes at 400 to 450 F. Each batch needs the full time, so a crowded kitchen plan should count batches." },
  { q: "Do you wash lion's mane before cooking?", a: "Brush it or wipe it with a damp paper towel. The Mushroom Council allows a brief rinse under running water followed by a pat dry, but says not to submerge it, because lion's mane is very absorbent. North Spore, a grower, says to skip rinsing altogether." },
  { q: "Can you eat lion's mane raw?", a: "GroCycle, a mushroom farm, says you can, but that raw lion's mane is tough, fibrous and slightly bitter, and that cooking softens it and mellows the taste. The Missouri Department of Conservation says to make sure wild mushrooms are cooked and to try only a small amount the first time." },
  { q: "Why is my lion's mane soggy?", a: "Most often the pan was too full or the fat went in too early. Monterey Mushrooms says pieces should never touch in the pan, and Smallhold cooks lion's mane in small batches to avoid overcrowding. Start dry, in one layer, and add butter only after the water is out." },
  { q: "What does lion's mane taste like?", a: "The Mushroom Council describes a mildly sweet flavor and a tender texture that mimics scallops, crab or lobster. That is why it is shredded for meatless crab cakes and sliced thick as a steak." },
  { q: "Can you cook lion's mane in an air fryer?", a: "Yes, though we found no published time for plain pieces from a grower or test kitchen. Cosori, an air fryer maker, cooks lion's mane cakes at 385 F for 10 minutes after a 400 F preheat. For plain pieces, start checking early and shake the basket." },
  { q: "Can you freeze cooked lion's mane?", a: "Yes. The Mushroom Council says fresh mushrooms should never be frozen, but that sauteed mushrooms keep in the freezer for up to one month. In the refrigerator, it gives fresh lion's mane up to a week in a paper bag or the original pack." },
]
export const cookLionsManeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CookLionsManePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: "How to Cook Lion's Mane", faq, dataset: { name: "Lion's mane cooking times, pan loads and cooked yield", description: DESC, variables: ['Method', 'Cut', 'Temperature', 'Minutes', 'Source', 'Pan area per ounce', 'Cooked yield'], keywords: ["how to cook lion's mane", "how to cook lion's mane mushrooms", "lion's mane cooking time"], creditTo: SRC.mc.u } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: "Lion's mane pan size and batch calculator", url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Cook Lion's Mane" badges={['Kitchen Tool', `${names.length} sources`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Cook lion&apos;s mane in a dry pan over medium-high heat for 2 to 4 minutes, then add butter or oil and brown it for 2 to 3 minutes a side: 6 to 10 minutes in all.</B> Keep it in one layer. A pound of pieces covers about {fmt(lbArea, 0)} square inches, more than twice the {fmt(floor10, 0)} square inch floor of a typical 12-inch skillet, so a pound means three batches. Expect {fmt(16 * YIELD_LOW, 0)} to {fmt(16 * HIGH, 0)} ounces of cooked mushroom from it.</P>
      <KcPanTool yieldHigh={HIGH} />
      <Takeaways>
        <li><B>Pan:</B> 2 to 4 minutes dry, then 4 to 6 minutes in fat. The Mushroom Council, GroCycle, Farm Fresh To You and Second Harvest all start without fat.</li>
        <li><B>Oven:</B> 15 to 25 minutes at 400 to 450 F, in one layer.</li>
        <li><B>Room:</B> about {fmt(SQIN_PER_OZ, 1)} sq in of pan for each ounce, worked out from a Saveur test kitchen recipe.</li>
        <li><B>Shrink:</B> 1 lb raw gives {fmt(16 * YIELD_LOW, 0)} to {fmt(16 * HIGH, 0)} oz cooked. Raw lion&apos;s mane is {fmt(lm.n.water, 1)}% water.</li>
        <li><B>Servings:</B> 1 lb serves {16 / OZ_PER_SERVING} as a side.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="methods">Lion&apos;s Mane Cooking Times by Method</H2>
        <P><B>The pan is the fastest way and the one most sources use.</B> Each row is one published instruction, with the amount and cut it was written for. We found no extension service time for lion&apos;s mane, so the rows come from the growers&apos; trade group, two growers, a food bank, a produce service, an air fryer maker, a grill maker and two recipe publishers.</P>
        <Table head={['Method', 'Amount and cut', 'Heat', 'Minutes', 'How', 'Source']}>{LM_METHODS.map((r) => (<Row key={r.m + r.cut}><td className={td} style={{ ...strong, minWidth: 130 }}>{r.m}</td><td className={td} style={{ minWidth: 130 }}>{r.cut}</td><td className={td}>{r.temp}</td><td className={td} style={strong}>{r.min}</td><td className={td} style={{ minWidth: 190 }}>{r.how}</td><td className={td}><A href={SRC[r.s].u}>{SRC[r.s].n}</A></td></Row>))}</Table>
        <P>For white, cremini, shiitake and oyster mushrooms, see <To slug="/how-long-to-cook-mushrooms">how long to cook mushrooms by method</To>.</P>
      </Section>
      <Section>
        <H2 id="wash">Should You Wash or Squeeze Lion&apos;s Mane?</H2>
        <P><B>Brush it clean, rinse only if you must, and never soak it.</B> The <S k="mc" /> says to brush off debris with your fingers, a soft brush or a damp paper towel, or to rinse briefly under running water and pat dry. It warns against submerging lion&apos;s mane, because it is very absorbent and water changes the texture. <S k="ns" />, a grower, goes further: skip the rinse, because lion&apos;s mane &quot;absorbs water like a sponge&quot;.</P>
        <P>Squeezing has two uses. <S k="ya" /> says a lion&apos;s mane that did get rinsed can be wrung out like a sponge before cooking. And <S k="cos" /> squeezes out as much liquid as possible after simmering shredded lion&apos;s mane for cakes. For steaks the pressing happens in the pan: a second heavy pan or a grill weight on top, as <S k="ya" /> and <S k="bge" /> describe.</P>
      </Section>
      <Section>
        <H2 id="bitter">Why Does Lion&apos;s Mane Taste Bitter Sometimes?</H2>
        <P><B>Usually because it is old.</B> The <S k="mdc" /> says of the wild mushroom that it &quot;is tasty only when young and fresh&quot; and that it &quot;gets sour and bitter as it matures&quot;. Yellowing is the sign to look for. <S k="ffty" /> tells cooks to cut off any dry or yellowing parts, and <S k="ns" /> says to pick before the mushroom begins to yellow.</P>
        <P>Undercooking is the second cause. <S k="gro" />, a mushroom farm, describes raw lion&apos;s mane as tough and slightly bitter and says cooking mellows the flavor. It also warns against the other extreme: overcooked in a pan it turns very crisp and loses its delicate taste, and boiled too long it goes rubbery or mushy.</P>
      </Section>
      <Section>
        <H2 id="shrink">How Much Does Lion&apos;s Mane Shrink When Cooked?</H2>
        <P><B>Plan on losing a third to more than half of the weight.</B> No lab has published a cooking yield for lion&apos;s mane, so we bracket it with two USDA figures.</P>
        <Table head={['Figure', 'Where it comes from', '1 lb raw becomes']}>
          <Row><td className={td} style={strong}>{fmt(YIELD_LOW * 100, 0)}% of raw weight</td><td className={td} style={{ minWidth: 220 }}><S k="fbg" />: 1 lb of fresh mushrooms gives 0.43 lb cooked, sliced and drained</td><td className={td} style={strong}>{fmt(16 * YIELD_LOW, 1)} oz</td></Row>
          <Row><td className={td} style={strong}>{fmt(HIGH * 100, 0)}% of raw weight</td><td className={td} style={{ minWidth: 220 }}>Water math: <A href={fdcUrl(lm.fdcId)}>raw lion&apos;s mane</A> is {fmt(lm.n.water, 2)}% water. Cooked down to the {fmt(shiitakeCooked.n.water, 2)}% USDA measured in <A href={fdcUrl(shiitakeCooked.fdcId)}>cooked shiitake</A>, the solids stay and the water leaves</td><td className={td} style={strong}>{fmt(16 * HIGH, 1)} oz</td></Row>
        </Table>
        <P>The formula for the second row is (100 minus {fmt(lm.n.water, 2)}) divided by (100 minus {fmt(shiitakeCooked.n.water, 2)}). A hard, dry sear lands near the low figure. A quick saute that keeps some juice lands near the high one. To convert between cups, ounces and dried weight, use the <To slug="/mushroom-conversion-calculator">mushroom conversion calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="serves">How Many People Does a Pound of Lion&apos;s Mane Serve?</H2>
        <P><B>Four as a side dish, at 4 ounces of raw mushroom each.</B> <S k="sh" /> makes two half-cup servings from 8 ounces, and <S k="gro" /> makes four portions from 16 ounces.</P>
        <P>Per 100 grams raw, USDA lists {fmt(lm.n.kcal, 0)} calories, {fmt(lm.n.protein, 1)} g of protein and {fmt(lm.n.fiber, 1)} g of fiber for lion&apos;s mane. A tablespoon of butter adds about {fmt(butterTbsp, 0)} calories, more than a 4 ounce serving of the mushroom itself. The full table is in <To slug="/lions-mane-mushroom-nutrition-facts">lion&apos;s mane nutrition facts</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Times and methods:</B> {(Object.keys(SRC) as SrcKey[]).filter((k) => LM_METHODS.some((r) => r.s === k)).map((k, i) => (<span key={k}>{i ? ', ' : ''}<A href={SRC[k].u}>{SRC[k].n}{k === 'mcCakes' ? ' (cakes)' : k === 'mcPrep' ? ' (general)' : k === 'smCut' ? ' (cutlets)' : ''}</A></span>))}. All read on {longDate(CHECKED)}.</li>
          <li><B>Cleaning and taste:</B> <S k="mc" />, <S k="ns" />, <S k="cd" />, <S k="mdc" />.</li>
          <li><B>Pan math:</B> <S k="sav">Saveur</S> roasts 1 1/4 lb (8 cups) of mixed mushrooms, lion&apos;s mane included, in one layer on a large rimmed baking sheet. We took that as a half sheet pan, 18 by 13 inches. <S k="atk" /> measured 9 1/4 to 10 3/4 inches of flat cooking surface on 12-inch cast iron skillets and 8.4 to 8.8 inches on 10-inch ones, so measure the floor of your pan, not the rim. <S k="mm" /> gives the rule that pieces should never touch.</li>
          <li><B>Shrink and nutrition:</B> <S k="fbg" /> (vegetable section) and USDA FoodData Central records {lm.fdcId} and {shiitakeCooked.fdcId}.</li>
          <li><B>Limits:</B> the area figure comes from one recipe for mixed mushroom pieces and is an estimate for lion&apos;s mane. Dense or wet mushrooms, a weak burner and thick cuts all add time. The cooked weight is a range, not a measurement.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Found yours in the woods?</B> Check it against the <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane identification guide</A> and the <To slug="/lions-mane-look-alikes">lion&apos;s mane look-alikes</To>, or upload a photo to the <A href="/">free mushroom identifier</A>, before it goes in the pan. Cook wild mushrooms through, and try a small amount the first time.</P>
    </ToolShell>
  )
}
