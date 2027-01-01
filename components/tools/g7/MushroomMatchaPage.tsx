import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrMatchaCalc from './DrMatchaCalc'
import { READ, MATCHAS, CAF, CAF_ROWS, KOCHMAN } from './DrMatchaData'
import { FDA_CAF } from './DrBrandLabels'
import To from '@/components/tools/g5/To'
import { fx } from '@/components/tools/g6/kmath'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const N = MATCHAS.length; const read = longDate(READ)
const cafs = MATCHAS.filter((m) => m.caf).sort((a, b) => (a.caf as number) - (b.caf as number)); const lo = cafs[0]; const hi = cafs[cafs.length - 1]
const withMatcha = MATCHAS.filter((m) => m.matcha); const ff = withMatcha[0]
const totals = MATCHAS.filter((m) => /^2,000 mg/.test(m.mushText)).length
const priced = MATCHAS.filter((m) => m.usd)
const DESC = `Mushroom matcha compared: ${N} products, ${lo.caf} to ${hi.caf} mg of caffeine where stated, and only ${withMatcha.length} label that prints the grams of matcha. Plus caffeine in plain matcha.`
const faq: Faq[] = [
  { q: 'What is mushroom matcha?', a: `It is matcha green tea powder with mushroom powder or extract mixed in, often with a creamer, collagen or herbs. Lion's mane and reishi are the mushrooms named most often. On the ${N} labels we read, only ${withMatcha.length} prints how much matcha is in a serving.` },
  { q: 'How much caffeine is in mushroom matcha?', a: `${lo.caf} to ${hi.caf} mg a serving on the ${cafs.length} products that state it. The low end is ${lo.brand} and the high end is ${hi.brand}, which adds coffee fruit extract. ${N - cafs.length} products give no figure.` },
  { q: 'How much caffeine is in plain matcha?', a: `Lab studies have measured about ${CAF.lo} to ${CAF.hi} mg of caffeine per gram of matcha powder, so a 2 g serving holds roughly ${fx(2 * CAF.lo)} to ${fx(2 * CAF.hi)} mg. One 2024 measurement came in far lower, at 2.2 mg per gram.` },
  { q: 'What are the benefits of mushroom matcha?', a: 'No human trial of a mushroom matcha product turned up in our search. Matcha brings caffeine and L-theanine, and the mushrooms have small trials at larger amounts than a scoop is likely to hold. Treat benefit claims on the bag as advertising until the blend itself is tested.' },
  { q: 'Which mushroom matcha has the most mushroom?', a: `Only one label lets you answer: Om prints 2,000 mg of mushroom powder per serving, for four mushrooms together, with myceliated oats in the ingredients. The other ${N - totals} give no mushroom amount, or hide it inside a larger blend.` },
  { q: 'Does mushroom matcha have sugar?', a: `Some do. Om lists 3 g of added sugars from maple sugar. Ancient Nutrition and Moon Juice use stevia. RYZE and Everyday Dose list no sweetener, and Further Food says sugar-free on its label.` },
]
export const mushroomMatchaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomMatchaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Mushroom Matcha', faq, dataset: { name: 'Mushroom matcha labels: matcha, caffeine and mushroom amounts', description: DESC, variables: ['Brand', 'Serving size', 'Matcha per serving', 'Caffeine', 'Mushrooms', 'Mushroom amount', 'Sweetener', 'Price per serving'], keywords: ['mushroom matcha', 'best mushroom matcha', 'mushroom matcha caffeine'], creditTo: 'https://dsld.od.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Matcha caffeine calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Matcha" badges={['Caffeine Calculator', `${N} products compared`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Mushroom matcha has {lo.caf} to {hi.caf} mg of caffeine a serving on the {cafs.length} labels that state it, and most labels do not say how much matcha or mushroom is inside.</B> Of {N} products, {withMatcha.length} prints the grams of matcha and {totals} prints a mushroom total. For comparison, plain matcha measures about {CAF.lo} to {CAF.hi} mg of caffeine per gram in lab studies.</P>
      <DrMatchaCalc />
      <Takeaways>
        <li><B>Caffeine stated:</B> {cafs.map((m) => `${m.brand} ${m.caf} mg`).join(', ')}.</li>
        <li><B>Matcha amount:</B> only {ff.brand} prints it, {ff.matchaText} in a {ff.g} g serving.</li>
        <li><B>Mushroom amount:</B> only Om prints a total, 2,000 mg for four mushrooms.</li>
        <li><B>Serving sizes differ fivefold:</B> from 2.5 g to 13 g, so compare per serving, not per scoop.</li>
        <li><B>Sweeteners:</B> Om adds maple sugar, 3 g of added sugars. Ancient Nutrition and Moon Juice use stevia.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Mushroom Matcha Compared, Label by Label</H2>
        <P><B>The rows are sorted by how much the label tells you.</B> Each source link opens the label copy or listing we read.</P>
        <Table head={['Product', 'Serving', 'Matcha in it', 'Caffeine', 'Mushrooms', 'Sweetener', 'Also inside', 'Source']}>{MATCHAS.map((m) => (<Row key={m.id} mark={!!m.matcha}>
          <td className={td} style={{ minWidth: 130 }}><span style={strong}>{m.brand}</span><span className="block text-xs">{m.name}</span></td>
          <td className={`${td} whitespace-nowrap`}>{m.g ? `${m.g} g` : 'Not recorded'}{m.kcal ? <span className="block text-xs">{m.kcal} calories</span> : null}</td>
          <td className={td} style={m.matcha ? { ...strong, minWidth: 110 } : { minWidth: 150 }}>{m.matchaText}</td>
          <td className={td} style={m.caf ? { ...strong, minWidth: 100 } : { minWidth: 100 }}>{m.cafText}</td>
          <td className={td} style={{ minWidth: 190 }}><span style={strong}>{m.mush.join(', ')}</span><span className="block text-xs">{m.mushText}</span></td>
          <td className={td} style={{ minWidth: 130 }}>{m.sweet}</td>
          <td className={td} style={{ minWidth: 160 }}>{m.extra}</td>
          <td className={td}><A href={m.u}>{m.src}</A><span className="block text-xs whitespace-nowrap">{m.labelDate ? `label of ${shortDate(m.labelDate)}` : `read ${shortDate(m.d)}`}</span></td>
        </Row>))}</Table>
      </Section>
      <Section>
        <H2 id="price">What Does Mushroom Matcha Cost per Serving?</H2>
        <P><B>We could read a price for {priced.length} of the {N}.</B> The other brand stores did not load for us, so they are left out, not guessed.</P>
        <Table head={['Product', 'Per serving', 'Basis', 'Date read']}>{priced.map((m) => (<Row key={m.id}><td className={td} style={strong}>{m.brand} {m.name}</td><td className={td} style={strong}>${(m.usd as number).toFixed(2)}</td><td className={td}>{m.usdText}</td><td className={`${td} whitespace-nowrap`}>{shortDate(m.usdDate)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="plain">How Much Caffeine Is in Plain Matcha?</H2>
        <P><B>About {CAF.lo} to {CAF.hi} mg per gram of powder in most lab measurements.</B> That makes a 1 g serving about {fx(CAF.lo)} to {fx(CAF.hi)} mg and a 2 g serving about {fx(2 * CAF.lo)} to {fx(2 * CAF.hi)} mg. With matcha you drink the whole ground leaf, so all of it counts.</P>
        <Table head={['What was measured', 'Caffeine', 'Source']}>{CAF_ROWS.map((r) => (<Row key={r.what}><td className={td}>{r.what}</td><td className={td} style={strong}>{r.mg}</td><td className={td}><A href={r.u}>{r.s}</A></td></Row>))}</Table>
        <P>This gives a check on the labels. {ff.brand} prints {ff.matchaText} of matcha, which would be about {fx((ff.matcha as number) * CAF.lo)} to {fx((ff.matcha as number) * CAF.hi)} mg of caffeine by these measurements, though its label states none. Everyday Dose states 40 mg, which fits about 1 to 3 g of matcha, and its older label capped the matcha and mushrooms together at 1,918 mg.</P>
      </Section>
      <Section>
        <H2 id="benefits">What Are the Benefits of Mushroom Matcha?</H2>
        <P><B>None has been tested for the blend.</B> We found no human trial of any mushroom matcha product. What you can count on is what the label measures: caffeine, and sugar if there is any. The <A href={KOCHMAN}>2020 review of matcha</A> describes its caffeine and other leaf compounds, and the mushroom trials are in our <To slug="/mushroom-coffee-benefits">table of human trials</To>. Most used 1,000 mg a day or more of one mushroom, and only one matcha label here prints any mushroom amount.</P>
        <P>How much of a mushroom survives in a hot drink is a separate question. See <To slug="/mushroom-tea">which compounds reach the cup</To>.</P>
      </Section>
      <Section>
        <H2 id="choose">How Do You Read a Mushroom Matcha Label?</H2>
        <Bullets>
          <li><B>Look for two numbers:</B> grams of matcha and milligrams of mushroom. Most labels give neither.</li>
          <li><B>Check where matcha sits in the ingredient list.</B> Ingredients run from most to least by weight. On the Ancient Nutrition label, MCTs come before matcha. On the Om label, maple sugar does.</li>
          <li><B>Watch the blend.</B> A proprietary blend gives one weight for several things. Everyday Dose puts matcha, lion&apos;s mane and chaga in one.</li>
          <li><B>Check the caffeine source.</B> The 135 mg on the Ancient Nutrition label comes from matcha plus coffee fruit extract.</li>
          <li><B>Animal ingredients:</B> Everyday Dose contains cattle collagen and Moon Juice lists pearl extract, so neither is vegan.</li>
        </Bullets>
        <P>The <A href={FDA_CAF}>FDA</A> cites 400 mg of caffeine a day as an amount not generally linked to bad effects in most adults. Coffee versions of these brands are in the <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To> and <To slug="/what-is-mushroom-coffee">mushroom coffee labels decoded</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> six from the <A href="https://dsld.od.nih.gov/">NIH Dietary Supplement Label Database</A>, read {read}. Each carries the date NIH entered it, from 2020 to 2024, so a recipe may have changed. The Moon Juice label is the oldest.</li>
          <li><B>Two rows</B> (MUD\WTR and Clevr) and the RYZE caffeine figure come from the brand pages behind our caffeine chart, read December 25, 2026. Those stores did not load for us on {read}, which is why several cells say &quot;not recorded&quot;.</li>
          <li><B>Prices:</B> Target for Everyday Dose on {read}. The Om and Clevr prices are the brand-page figures from December 25, 2026.</li>
          <li><B>Matcha caffeine:</B> two open-access papers, linked in the table. We read the 2020 lab study only as quoted by the 2024 paper.</li>
          <li><B>Label claims only.</B> Nothing was lab tested by us, and no brand asked or paid to be listed.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Before You Switch</H2><P>Matcha is still caffeine, and the mushrooms in these blends carry the same cautions as in coffee: ask first if you take blood thinners or diabetes medicine, or if you are pregnant. The details are in <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>.</P></Section>
    </ToolShell>
  )
}
