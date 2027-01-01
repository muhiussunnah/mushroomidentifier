import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrCostCalc, { type CostOpt } from './DrCostCalc'
import { READ, PACKS, pack, perServing, nih, SUPPCO, FDA_CAF, type Pack } from './DrBrandLabels'
import To from '@/components/tools/g5/To'
import { fx } from '@/components/tools/g6/kmath'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const r = pack('ryze-med'); const rd = pack('ryze-dark'); const rn = pack('ryze-nih'); const e = pack('dose-med'); const em = pack('dose-mild'); const en = pack('dose-nih')
const read = longDate(READ); const usd = (n: number) => `$${n.toFixed(2)}`
const opt = (p: Pack, label: string): CostOpt => ({ id: p.id, label, usd: p.usd as number, servings: p.servings, caf: p.caf as number })
const A_OPTS = [opt(r, `Medium roast, 4.2 oz, ${r.servings} servings`), opt(rd, `Dark roast, 4.2 oz, ${rd.servings} servings`)]
const B_OPTS = [opt(e, `Medium roast, 4.4 oz, ${e.servings} servings`), opt(em, `Mild roast, 3.6 oz, ${em.servings} servings`)]
const DESC = `Ryze vs Everyday Dose from the labels: ${r.mushrooms.length} mushrooms and about ${r.caf} mg of caffeine against ${e.mushrooms.length} mushrooms, ${e.protein} g of collagen protein and ${e.caf} mg. Cost calculator inside.`
const ROWS: [string, string, string][] = [
  ['Pack read', r.name, e.name],
  ['Type', 'Instant coffee powder', 'Instant coffee powder'],
  ['Serving', `1 tablespoon, about ${fx(r.g, 1)} g (bag weight divided by ${r.servings} servings)`, `1 tablespoon, about ${fx(e.g, 1)} g (bag weight divided by ${e.servings} servings)`],
  ['Calories', `${r.kcal}`, `${e.kcal}`],
  ['Protein', `${r.protein} g`, `${e.protein} g, from bovine collagen`],
  ['Carbohydrate and fiber', `${r.carb} g, of which ${r.fiber} g fiber`, `${em.carb} g on the mild roast listing, no fiber line`],
  ['Fat', `${r.fat} g`, 'No fat line on the listing'],
  ['Caffeine', `About ${r.caf} mg medium roast, about ${rd.caf} mg dark roast`, `${e.caf} mg medium roast, ${em.caf} mg mild roast`],
  ['Mushrooms named', r.mushrooms.join(', '), e.mushrooms.join(', ')],
  ['Mushroom amount', r.amount, e.amount],
  ['Part of the mushroom', r.part, e.part],
  ['Everything else in the scoop', 'Instant coffee and a prebiotic fiber blend: acacia, inulin and tapioca fiber', 'Hydrolyzed bovine collagen peptides, coffee and L-theanine'],
  ['Animal ingredients', 'None listed. The dark roast listing says vegan', 'Bovine collagen, so not vegan or vegetarian'],
  ['Allergen line', 'None on the listing', 'None on the listing'],
]
const NEED: [string, string, string][] = [
  ['Least caffeine per cup', `Everyday Dose mild roast, ${em.caf} mg`, `RYZE medium roast is close behind at about ${r.caf} mg`],
  ['Most protein', `Everyday Dose, ${e.protein} g`, `RYZE lists ${r.protein} g`],
  ['No animal ingredients', 'RYZE', 'Everyday Dose contains bovine collagen'],
  ['Most fiber', `RYZE, ${r.fiber} g`, 'Everyday Dose lists no fiber'],
  ['More kinds of mushroom', `RYZE, ${r.mushrooms.length}`, `Everyday Dose has ${e.mushrooms.length}`],
  ['Label names the mushroom part', 'Everyday Dose, fruiting body extract', 'RYZE does not say'],
  ['Amount of each mushroom printed', 'Neither', 'RYZE gives one total, Everyday Dose gives none'],
]
const faq: Faq[] = [
  { q: 'Which is better, Ryze or Everyday Dose?', a: `Neither has been shown to work better, because no published trial has tested either product. The labels differ in clear ways: RYZE has ${r.mushrooms.length} mushrooms, ${r.fiber} g of fiber and no animal ingredients. Everyday Dose has ${e.mushrooms.length} mushrooms, ${e.protein} g of collagen protein and L-theanine. Pick by the number that matters to you.` },
  { q: 'Which has less caffeine, Ryze or Everyday Dose?', a: `In the medium roasts, RYZE: about ${r.caf} mg a serving against ${e.caf} mg for Everyday Dose. Everyday Dose also sells a mild roast at ${em.caf} mg, and RYZE sells a dark roast at about ${rd.caf} mg. So the answer depends on the roast.` },
  { q: 'How much mushroom is in Ryze and Everyday Dose?', a: `RYZE states 2,000 mg per serving for its six mushrooms together and gives no amount for each one. Everyday Dose puts its two mushrooms inside a ${fx(9000)} mg blend with collagen and coffee, so the mushroom amount cannot be read from the label. An older Everyday Dose label capped that part at 2,275 mg including the coffee extract.` },
  { q: 'Is Everyday Dose or Ryze vegan?', a: 'The RYZE dark roast listing says vegan, and the ingredient list is coffee, mushrooms and plant fibers. Everyday Dose is not vegan. Its first ingredient is hydrolyzed bovine collagen, which comes from cattle.' },
  { q: 'Which costs less per cup?', a: `It depends on the bag and where you buy it. On ${read} we could read both at one store, Target, and the table on this page shows the price per serving of each bag that day. On the brands' own sites that day a 30-serving refill was $40.00 from RYZE ($1.33 a serving) and $36.00 from Everyday Dose ($1.20), after a cheaper first order at both. Put the price you are offered into the calculator.` },
  { q: 'Do Ryze and Everyday Dose use fruiting bodies or mycelium?', a: 'Everyday Dose prints fruiting body extract for both chaga and lion\'s mane. RYZE does not say which part it uses on the label or the listing we read. Its listing says the mushrooms are grown organically in the USA.' },
]
export const ryzeVsDoseMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

/* Read on the brands' own product pages in a browser on January 1, 2027 (raw notes: data/gems7/dr/brand-sites-2027-01-01.json). */
const OWN_SITE = [
  { brand: 'RYZE', pack: 'Mushroom Coffee, 30 servings', first: 27, list: 50, refill: 40, servings: 30, every: 'ships every 30 days', terms: '30-day money back guarantee. Adjust shipments or cancel anytime. Free US shipping.' },
  { brand: 'Everyday Dose', pack: 'Coffee+, 30 servings', first: 29, list: 45, refill: 36, servings: 30, every: 'renews monthly', terms: '"Love it or your money back". Cancel any time.' },
]

export default function RyzeVsDosePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Ryze vs Everyday Dose', faq, dataset: { name: 'RYZE and Everyday Dose mushroom coffee labels compared', description: DESC, variables: ['Serving size', 'Calories', 'Protein', 'Caffeine', 'Mushrooms named', 'Mushroom amount', 'Price per serving'], keywords: ['ryze vs everyday dose', 'everyday dose vs ryze', 'ryze caffeine', 'everyday dose ingredients'], creditTo: 'https://dsld.od.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom coffee cost per cup calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  const bags = PACKS.filter((p) => p.usd)
  return (
    <ToolShell slug={slug} h1={title} crumb="Ryze vs Everyday Dose" badges={['Cost Calculator', 'Labels read side by side']} updated={shortDate(READ)} schema={schema}>
      <P><B>RYZE is coffee with {r.mushrooms.length} mushrooms and plant fiber at about {r.caf} mg of caffeine a cup. Everyday Dose is coffee with {e.mushrooms.length} mushrooms, {e.protein} g of collagen protein and L-theanine at {e.caf} mg.</B> Those are the medium roasts. Neither label tells you how much of each mushroom is in the scoop. We read the retail bags of both at the same store on {read}, plus the older label copies kept by the National Institutes of Health.</P>
      <DrCostCalc a={A_OPTS} b={B_OPTS} aName="RYZE" bName="Everyday Dose" store="Target" date={read} />
      <Takeaways>
        <li><B>Caffeine:</B> about {r.caf} mg (RYZE medium) against {e.caf} mg (Everyday Dose medium). The lowest of the four roasts is Everyday Dose mild at {em.caf} mg.</li>
        <li><B>Mushrooms:</B> {r.mushrooms.length} kinds against {e.mushrooms.length}. RYZE states 2,000 mg for all six. Everyday Dose states no mushroom amount.</li>
        <li><B>Protein:</B> {e.protein} g in Everyday Dose, from cattle collagen. RYZE has {r.protein} g and no animal ingredients.</li>
        <li><B>Fiber:</B> {r.fiber} g in RYZE, from three added plant fibers.</li>
        <li><B>Both recipes have changed.</B> The RYZE label NIH holds from 2023 lists coconut milk and MCT oil. The bag at Target lists neither.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="labels">Ryze vs Everyday Dose: The Labels Side by Side</H2>
        <P><B>Everything here is copied from the store listing of each bag on {read}.</B> Where a line is missing from a listing, the table says so.</P>
        <Table head={['', 'RYZE', 'Everyday Dose']}>{ROWS.map(([k, a, b]) => (<Row key={k}><td className={td} style={{ ...strong, minWidth: 120 }}>{k}</td><td className={td} style={{ minWidth: 200 }}>{a}</td><td className={td} style={{ minWidth: 200 }}>{b}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="price">What Does Each Cost per Serving?</H2>
        <P><B>Price divided by the servings printed on the bag.</B> These are shelf prices at one store on one day. A coupon was showing on the Everyday Dose bags and is not counted.</P>
        <Table head={['Bag', 'Store', 'Price', 'Servings', 'Per serving', 'Date read']}>{bags.map((p) => (<Row key={p.id}><td className={td}><span style={strong}>{p.brand}</span><span className="block text-xs">{p.name}</span></td><td className={td}><A href={p.u}>{p.src}</A></td><td className={td}>{usd(p.usd as number)}</td><td className={td}>{p.servings}</td><td className={td} style={strong}>{usd(perServing(p))}</td><td className={`${td} whitespace-nowrap`}>{shortDate(p.d)}</td></Row>))}</Table>
        <P><B>On their own sites both brands sell a 30-serving bag on a monthly plan, and the first bag costs less than the refills.</B> We opened both product pages in a browser on {read}. Each was running a New Year sale that day, so the first-order prices below will change. The refill price is the one to compare.</P>
        <Table head={['Brand site', 'Pack', 'First order that day', 'Every refill after', 'Per serving on refills', 'Terms stated on the page']}>
          {OWN_SITE.map((x) => (<Row key={x.brand}><td className={td}><span style={strong}>{x.brand}</span></td><td className={td}>{x.pack}</td><td className={td}>{usd(x.first)}<span className="block text-xs">sale, list price {usd(x.list)}</span></td><td className={td}>{usd(x.refill)}<span className="block text-xs">{x.every}</span></td><td className={td}><span style={strong}>{usd(x.refill / x.servings)}</span></td><td className={td}>{x.terms}</td></Row>))}
        </Table>
        <P>Everyday Dose also sells 60 servings a month: {usd(49)} for the first order that day, then {usd(66)} a month, which is {usd(66 / 60)} a serving. Its page carried other refill prices for other offers ({usd(38)} and {usd(40)} a month for 30 servings), so check the figure shown at your own checkout and type it into the calculator.</P>
      </Section>
      <Section>
        <H2 id="caffeine">Which Has Less Caffeine?</H2>
        <P><B>It depends on the roast: the four bags run from {em.caf} to {e.caf} mg a serving.</B> Everyday Dose mild is lowest at {em.caf} mg, then RYZE medium at about {r.caf} mg. RYZE dark and Everyday Dose medium are both at about {e.caf} mg, close to an 8 ounce cup of brewed coffee. The <A href={FDA_CAF}>FDA</A> cites 400 mg a day as an amount not generally linked to bad effects in most adults. None of these figures is on a facts panel. They come from each listing&apos;s description. More brands are in our <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To>.</P>
      </Section>
      <Section>
        <H2 id="mushrooms">How Much Mushroom Is in Each Cup?</H2>
        <P><B>RYZE gives one number for six mushrooms, and Everyday Dose gives none.</B></P>
        <Bullets>
          <li><B>RYZE:</B> &quot;2,000mg of Adaptogenic Mushrooms per Serving&quot; in the listing. That is about a third of a {fx(r.g, 1)} g scoop. Split evenly it would be about {fx(2000 / r.mushrooms.length)} mg of each mushroom, but the label does not say the split is even.</li>
          <li><B>Everyday Dose:</B> the facts panel shows one proprietary blend of {fx(9000)} mg (medium) or {fx(7300)} mg (mild). Collagen, coffee, L-theanine, chaga and lion&apos;s mane are all inside it. With {e.protein} g of protein on the panel, more than half of that blend has to be collagen.</li>
          <li><B>A clue from an older label:</B> the <A href={nih(315153)}>Everyday Dose label NIH entered in May 2024</A> split the scoop into 4,725 mg of collagen and a 2,275 mg blend of coffee extract, L-theanine, chaga and lion&apos;s mane. On that label the two mushrooms together were below 2,275 mg.</li>
          <li><B>Part used:</B> Everyday Dose prints fruiting body extract, and the 2024 label adds &quot;standardized to over 15% beta-glucans&quot;. RYZE does not name the part.</li>
        </Bullets>
        <P>For what trials of these mushrooms used, see <To slug="/mushroom-coffee-benefits">mushroom coffee benefits</To>. The full RYZE label is taken apart line by line in <To slug="/ryze-ingredients">RYZE ingredients</To>.</P>
      </Section>
      <Section>
        <H2 id="changed">Have the Recipes Changed?</H2>
        <P><B>Yes, both.</B> The NIH label database keeps a copy of each label on the day it was entered, which lets you compare.</P>
        <Table head={['Label', 'Source', 'Serving', 'Calories', 'What it lists']}>{[rn, r, en, e].map((p) => (<Row key={p.id}><td className={td}><span style={strong}>{p.brand}</span><span className="block text-xs">{p.src === 'NIH' ? `Label entered ${shortDate(p.d)}` : `Store listing, ${shortDate(p.d)}`}</span></td><td className={td}><A href={p.u}>{p.src === 'NIH' ? 'NIH label database' : 'Target'}</A></td><td className={td}>{fx(p.g, 1)} g</td><td className={td}>{p.kcal}</td><td className={td} style={{ minWidth: 260 }}>{p.ing.join('. ')}</td></Row>))}</Table>
        <P>RYZE went from a creamy mix with coconut milk and MCT oil ({rn.kcal} calories, {rn.fat} g fat) to coffee, mushrooms and fiber ({r.kcal} calories, {r.fat} g fat) on the Target bag. The brand may still sell the older recipe elsewhere, so read the bag you buy. Everyday Dose went from printing its collagen amount to folding everything into one blend.</P>
      </Section>
      <Section>
        <H2 id="need">Which One Fits What You Need?</H2>
        <P><B>We name one only where a number on the label decides it.</B> Taste, and how either makes you feel, are not on a label.</P>
        <Table head={['If you want', 'The label points to', 'The other one']}>{NEED.map(([k, a, b]) => (<Row key={k}><td className={td} style={strong}>{k}</td><td className={td}>{a}</td><td className={td}>{b}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Store listings:</B> Target, read {read}: <A href={r.u}>RYZE medium roast</A>, <A href={rd.u}>RYZE dark roast</A>, <A href={e.u}>Everyday Dose medium roast</A> and <A href={em.u}>mild roast</A>. Listings are typed in by the seller and can lag behind the bag.</li>
          <li><B>Older labels:</B> NIH Dietary Supplement Label Database, <A href={nih(305287)}>RYZE</A> (entered {shortDate(rn.d)}) and <A href={nih(315153)}>Everyday Dose</A> (entered {shortDate(en.d)}).</li>
          <li><B>Blend contents for the medium roast:</B> the <A href={SUPPCO}>SuppCo label record</A> and the Target listing of the mild roast, which print the same five ingredients.</li>
          <li><B>Brand sites:</B> the <A href="https://www.ryzesuperfoods.com/products/mushroom-coffee">RYZE</A> and <A href="https://www.everydaydose.com/products/30-serving-mushroom-coffee">Everyday Dose</A> product pages, opened in a browser on {read}. Sale prices, gifts and refill prices change often. Neither page showed a full facts panel as text, so the label lines above come from the store listings.</li>
          <li><B>Serving weight:</B> for bags that print only &quot;1 Tbsp&quot;, we divided the bag weight by the servings.</li>
          <li><B>No lab tests.</B> Every figure is a label or listing claim. No brand asked or paid to be here.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Before You Switch Coffees</H2><P>Both drinks contain caffeine and mushroom ingredients that can matter if you take blood thinners or diabetes medicine, or if you are pregnant. Read what has been reported in <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>, and see <To slug="/what-is-mushroom-coffee">what mushroom coffee is</To> for how other brands label theirs.</P></Section>
    </ToolShell>
  )
}
