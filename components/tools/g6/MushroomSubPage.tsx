import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SwapFinder, { type SwapFacts } from '@/components/tools/g6/SwapFinder'
import { SH, SWAPS, SRC, PLANT, byKey } from '@/components/tools/g6/swaps'
import { ING, fx, usd } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, primary, fdcUrl, fmt } from '@/lib/nutrition'
import { rangeOf, priceData } from '@/lib/mushroom-prices'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const dried = nutrition.foods.find((f) => f.form === 'dried')?.n.water as number
const facts: SwapFacts = Object.fromEntries(SH.map((s) => [s.k, { water: s.type ? primary(s.type).n.water : null, perLb: s.price ? rangeOf(s.price, s.dried ? 'dried' : 'fresh')?.mid ?? null : null }]))
const water = (k: string) => facts[k].water as number
const price = (k: string) => facts[k].perLb as number
const ratio = (k: string) => (100 - dried) / (100 - water(k))
const DESC = `Out of cremini? Use white mushrooms 1 to 1. Finder for ${Object.keys(SWAPS).length} mushrooms by dish, with water and price gaps: 1 oz dried shiitake replaces ${fmt(ratio('shiitake'))} oz fresh.`
const faq: Faq[] = [
  { q: 'What is the best substitute for cremini mushrooms?', a: 'White button mushrooms, 1 to 1. Both are Agaricus bisporus, so texture and cooking time are close. Portobello works too: it is a cremini that kept growing.' },
  { q: 'What can I use instead of shiitake mushrooms?', a: `Cremini with a little soy sauce for everyday cooking, or king oyster if you want the chew. If you have dried shiitake, 1 oz replaces about ${fmt(ratio('shiitake'), 0)} oz of fresh by dry weight.` },
  { q: 'What is a good substitute for dried porcini?', a: "Dried shiitake at the same weight. In an America's Test Kitchen comparison, most tasters preferred the soup made with shiitake, but porcini won in a mushroom sauce. Dried morels, chanterelles and black trumpets also passed in risotto with small changes." },
  { q: 'Can I swap fresh mushrooms for dried?', a: `Yes, by weight. Divide the fresh weight by about 9 for shiitake or 12 for white mushrooms. Dried ones taste stronger, so start lower and add the strained soaking water for flavor.` },
  { q: 'What can I use if I cannot eat mushrooms?', a: `Use one ingredient for body and one for savor. Eggplant is ${fmt(ING.eggplant.water)}% water, about the same as a white mushroom, so it browns and shrinks in a similar way. Add soy sauce, miso, sun-dried tomato or parmesan for the savory taste.` },
  { q: 'Can I use canned mushrooms instead of fresh?', a: 'Yes, in sauces, soups and casseroles. An 8 oz can (drained weight) replaces about 12 oz of fresh. Canned mushrooms are already cooked and salty, so add them late and hold the salt.' },
]
export const mushroomSubMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomSubPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Substitute', faq, dataset: { name: 'Mushroom substitutes by dish with water and price differences', description: DESC, variables: ['Substitute', 'Flavor', 'Texture', 'Water content', 'Price per pound'], keywords: ['mushroom substitute', 'cremini mushroom substitute', 'shiitake substitute', 'porcini substitute'], creditTo: 'https://fdc.nal.usda.gov/' } })
  const fresh = SH.filter((s) => !s.dried && s.type)
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Substitute" badges={['Kitchen Tool', 'USDA water data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>The best substitute for cremini is plain white mushrooms, 1 to 1, because they are the same species.</B> For shiitake use cremini plus a little soy sauce, for dried porcini use dried shiitake at the same weight, and for portobello use large cremini or king oyster. The finder below sorts the swaps by dish.</P>
      <Takeaways>
        <li><B>Fresh for fresh:</B> 1 to 1 by weight. Water runs from {fmt(Math.min(...fresh.map((s) => water(s.k))), 0)}% to {fmt(Math.max(...fresh.map((s) => water(s.k))), 0)}%, so the pan behaves almost the same.</li>
        <li><B>Dried for fresh:</B> 1 oz of dried shiitake replaces about {fmt(ratio('shiitake'), 0)} oz of fresh.</li>
        <li><B>Price:</B> morels list at about {usd(price('morel'))} a pound and shiitake at {usd(price('shiitake'))} (online sellers, {shortDate(priceData.checked)}).</li>
        <li><B>No mushrooms:</B> eggplant for body, soy sauce or parmesan for savor.</li>
      </Takeaways>
      <Section><H2 id="finder">Mushroom Substitute Finder</H2><SwapFinder facts={facts} driedWater={dried} checked={longDate(priceData.checked)} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Mushroom Substitution Chart</H2>
        <P><B>The first swap in each row is the closest one.</B> Flavor words come from published guides, linked under the table.</P>
        <Table head={['Missing', 'Tastes', 'First choice', 'Second choice', 'What changes']}>{Object.entries(SWAPS).map(([k, v]) => (<Row key={k}><td className={td} style={strong}>{byKey(k).name}</td><td className={td}>{byKey(k).flavor}</td><td className={td} style={strong}>{byKey(v[0].to).name}</td><td className={td}>{byKey(v[1].to).name}</td><td className={td} style={{ minWidth: 220 }}>{v[0].why}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="water">How Much Do the Water and Price Differ?</H2>
        <P><B>Water differs by a few grams per serving, but price differs by up to {fmt(price('morel') / price('shiitake'), 0)} times.</B> So let price and texture decide. Growers got an average of $4.56 a pound for specialty mushrooms in the 2025 to 2026 season, against $1.45 for the whole US crop, which is mostly white and brown mushrooms.</P>
        <Table head={['Fresh mushroom', 'Water', 'Water in 8 oz', 'Middle listed price per lb']}>{fresh.map((s) => (<Row key={s.k}><td className={td} style={strong}><A href={fdcUrl(primary(s.type as string).fdcId)}>{s.name}</A></td><td className={td}>{fmt(water(s.k))}%</td><td className={td}>{fmt((water(s.k) / 100) * 226.8, 0)} g</td><td className={td}>{facts[s.k].perLb ? usd(facts[s.k].perLb as number) : 'not in our price list'}</td></Row>))}</Table>
        <P>Prices are the middle listing from online specialty sellers, checked {longDate(priceData.checked)}. Our <To slug="/mushroom-price-per-pound">mushroom price per pound</To> page shows every listing.</P>
      </Section>
      <Section>
        <H2 id="porcini">Is Dried Shiitake as Good as Porcini?</H2>
        <P><B>In soup, yes. In a mushroom sauce, no.</B> America&apos;s Test Kitchen made both dishes with each mushroom. Most tasters liked the shiitake soup better because it was meatier. The shiitake sauce lost, because its mushroom flavor was mild. The same kitchen reports that dried shiitake has 15 times more flavor-building nucleotides than dried porcini.</P>
        <P>Drying also changes the numbers inside shiitake. The Umami Information Center lists 70 mg of free glutamate per 100 g fresh and 1,060 mg dried. See how much water to use in our <To slug="/how-to-rehydrate-dried-mushrooms">dried mushroom soaking tool</To>.</P>
      </Section>
      <Section>
        <H2 id="none">What Can You Use Instead of Mushrooms Altogether?</H2>
        <P><B>Pair something that fills the plate with something that tastes savory.</B> No single vegetable does both. For a mushroom allergy, ask your doctor what else to avoid.</P>
        <Table head={['Option', 'Job', 'Water', 'Sodium per 100 g', 'Glutamate per 100 g', 'How to use it']}>{PLANT.map((p) => (<Row key={p.k}><td className={td} style={strong}><A href={fdcUrl(ING[p.k].id)}>{p.name}</A></td><td className={td}>{p.job === 'bulk' ? 'Body' : 'Savor'}</td><td className={td}>{fmt(ING[p.k].water, 0)}%</td><td className={td}>{fx(ING[p.k].na)} mg</td><td className={td}>{p.glu ? `${p.glu} mg` : 'not listed'}</td><td className={td} style={{ minWidth: 200 }}>{p.how}</td></Row>))}</Table>
        <P>Missing a can of soup and not a mushroom? Use the <To slug="/cream-of-mushroom-soup-substitute">cream of mushroom substitute calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Flavor, texture and use:</B> {Object.values(SRC).map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{s.l}</A></span>))}. Read on {longDate(CHECKED)}.</li>
          <li><B>Water and sodium:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>. Dried for fresh = (100 minus {fmt(dried)}% water when dried) divided by (100 minus water when fresh).</li>
          <li><B>Glutamate:</B> <A href="https://www.umamiinfo.com/richfood">Umami Information Center</A>. <B>Grower prices:</B> USDA figures reported by <A href="https://perishablenews.com/produce/u-s-mushroom-industry-continues-to-face-challenges/">Perishable News</A>.</li>
          <li><B>Enoki:</B> <A href="https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-listeria-monocytogenes-enoki-mushrooms-november-2022">FDA</A> tells people who are pregnant, 65 or older, or have a weak immune system not to eat it raw.</li>
          <li><B>Limits:</B> the order of the swaps is our reading of these guides, not a lab ranking. Cook wild mushrooms such as morels and chanterelles, and buy them from a seller you trust.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
