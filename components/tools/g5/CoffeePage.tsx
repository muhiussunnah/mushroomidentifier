import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CaffeineCalc, { type Drink } from './CaffeineCalc'
import raw from '@/lib/data/g5-coffee.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { b: string; p: string; t: string; mg: number | null; r: [number, number] | null; per: string; m: string[]; usd: number | null; d: boolean; u: string; store: string }
const data = raw as unknown as { checked: string; rows: R[] }
const checked = longDate(data.checked)
const known = data.rows.filter((x) => x.mg != null) as (R & { mg: number })[]
const silent = data.rows.filter((x) => x.mg == null)
const coffee = known.filter((x) => !x.d && (x.t === 'instant' || x.t === 'ground'))
const inst = coffee.filter((x) => x.t === 'instant').map((x) => x.mg); const grd = coffee.filter((x) => x.t === 'ground').map((x) => x.mg)
const brands = Array.from(new Set(data.rows.map((x) => x.b)))
const top = known[0]; const BREW = 95
const get = (b: string, p: string) => known.find((x) => x.b === b && x.p.startsWith(p)) as R & { mg: number }
const rMed = get('RYZE', 'Mushroom Coffee, Medium'); const rDark = get('RYZE', 'Mushroom Coffee, Dark'); const mud = get('MUD\\WTR', 'Original'); const mudC = get('MUD\\WTR', 'Coffee'); const fs = get('Four Sigmatic', 'Focus Ground'); const fsI = get('Four Sigmatic', 'Focus Instant')
const TYPE: Record<string, string> = { instant: 'Instant', ground: 'Ground coffee', 'tea or matcha': 'Tea or matcha', cacao: 'Cacao', other: 'Herbal' }
const mg = (x: R) => (x.r ? `${x.r[0]} to ${x.r[1]} mg` : `${x.mg} mg`)
const drinks: Drink[] = known.map((x, i) => ({ id: `d${i}`, label: `${x.b} ${x.p}`, mg: x.mg, per: x.per }))
const others: Drink[] = [{ id: 'brew', label: 'Brewed coffee, 8 oz', mg: 95, per: '' }, { id: 'esp', label: 'Espresso shot', mg: 63, per: '' }, { id: 'black', label: 'Black tea, 12 oz', mg: 71, per: '' }, { id: 'green', label: 'Green tea, 12 oz', mg: 37, per: '' }]
const DESC = `Mushroom coffee caffeine chart: ${known.length} drinks from ${brands.length} brands in milligrams per cup, from ${top.mg} mg down to zero, next to regular coffee. RYZE, MUD\\WTR, Four Sigmatic and more, checked ${checked}.`
const faq: Faq[] = [
  { q: 'How much caffeine is in mushroom coffee?', a: `Most instant mushroom coffees state ${Math.min(...inst)} to ${Math.max(...inst)} mg a cup and ground ones ${Math.min(...grd)} to ${Math.max(...grd)} mg. An 8 ounce cup of brewed coffee has about ${BREW} mg in USDA data. The caffeine comes from the coffee, not from the mushrooms.` },
  { q: 'How much caffeine is in RYZE mushroom coffee?', a: `RYZE says about ${rMed.mg} mg a cup for the medium roast. For the dark roast the same page says both 90 mg and about 80 to 90 mg. Its matcha is listed at about 30 mg.` },
  { q: 'How much caffeine is in MUD\\WTR?', a: `${mud.mg} mg in a tablespoon of the original cacao blend, ${mudC.mg} mg in the coffee version and 55 mg in the matcha, by the maker's labels. The Rest blend is listed at 0 mg.` },
  { q: 'How much caffeine is in Four Sigmatic?', a: `${fsI.mg} mg in a Focus instant packet and about ${fs.mg} mg in a 12 ounce cup of the Focus ground coffee. The Half-Caf is about 75 mg and the High-Caf about 180 mg.` },
  { q: 'Does mushroom coffee have less caffeine than regular coffee?', a: `Instant blends do. ${inst.filter((x) => x <= 50).length} of the ${inst.length} we checked have 50 mg or less, about half of a regular cup. Ground mushroom coffee often does not. It is ordinary ground coffee with mushroom extract added, so a big mug can match a regular one.` },
  { q: 'Is there mushroom coffee without caffeine?', a: `Yes. MUD\\WTR Rest is listed at 0 mg. Decaf versions exist from Four Sigmatic, Laird Superfood and NeuRoast, but decaf is not zero: NeuRoast gives about 5 mg a serving, and the FDA puts decaf coffee at 2 to 15 mg per 8 ounces.` },
]
export const coffeeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CoffeePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'Mushroom Coffee Caffeine', faq, dataset: { name: 'Caffeine in mushroom coffee by brand', description: DESC, variables: ['Brand', 'Product', 'Caffeine per serving', 'Mushrooms', 'Price per cup'], keywords: ['mushroom coffee caffeine', 'ryze caffeine', 'mud wtr caffeine', 'four sigmatic caffeine'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Coffee Caffeine" badges={['Caffeine Calculator', `${known.length} drinks`]} updated={shortDate(data.checked)} schema={schema}>
      <P><B>Instant mushroom coffee has {Math.min(...inst)} to {Math.max(...inst)} mg of caffeine a cup, about half to nearly all of a regular {BREW} mg cup. Ground mushroom coffee can have {Math.max(...grd)} mg.</B> The chart uses the numbers each maker prints. Pick yours to see what your day adds up to.</P>
      <CaffeineCalc drinks={drinks} others={others} start={drinks.find((x) => x.label.startsWith('RYZE Mushroom Coffee, Medium'))?.id ?? drinks[0].id} />
      <Section>
        <H2 id="chart">Mushroom Coffee Caffeine Chart</H2>
        <P><B>Milligrams per serving, highest first.</B> The pale rows are ordinary drinks for comparison.</P>
        <div className="rounded-2xl p-4 md:p-5 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {[...known.map((x) => ({ l: `${x.b} ${x.p}`, mg: x.mg as number, t: mg(x), ref: false })), { l: 'Brewed coffee, 8 oz (USDA)', mg: 95, t: '95 mg', ref: true }, { l: 'Black tea, 12 oz (FDA)', mg: 71, t: '71 mg', ref: true }, { l: 'Green tea, 12 oz (FDA)', mg: 37, t: '37 mg', ref: true }].sort((a, b) => b.mg - a.mg).map((x) => (
            <div key={x.l} className="grid items-center gap-x-3 py-1.5 text-sm grid-cols-[1fr_auto] md:grid-cols-[290px_1fr_90px]" style={{ borderTop: '1px solid var(--border)' }}>
              <span style={x.ref ? { color: 'var(--text-faint)', fontStyle: 'italic' } : strong}>{x.l}</span>
              <span className="order-3 md:order-none col-span-2 md:col-span-1 rounded" style={{ height: 12, width: `${Math.max(0.5, (x.mg / top.mg) * 100)}%`, background: x.ref ? '#c9d3c9' : 'var(--accent)', display: 'block' }} />
              <span className="text-right" style={strong}>{x.t}</span>
            </div>))}
        </div>
      </Section>
      <Takeaways>
        <li><B>Highest:</B> {top.b} {top.p}, {top.mg} mg. It has added caffeine extract from coffee beans.</li>
        <li><B>Middle of {coffee.length} coffees:</B> {[...coffee].sort((a, b) => a.mg - b.mg)[Math.floor(coffee.length / 2)].mg} mg.</li>
        <li><B>Instant or ground matters more than the brand.</B> Ground coffee is brewed strong and in bigger cups.</li>
        <li><B>No number given:</B> {Array.from(new Set(silent.filter((x) => !x.d).map((x) => x.b))).join(', ')} sell drinks with no milligram figure we could find.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Caffeine, Mushrooms and Cost per Cup by Brand</H2>
        <Table head={['Drink', 'Type', 'Caffeine', 'Serving', 'Mushrooms named', 'Cost per cup']}>{data.rows.map((x) => (<Row key={x.b + x.p}><td className={td}><span style={strong}><A href={x.u}>{x.b}</A></span><span className="block text-xs">{x.p}{x.store ? ` (read at ${x.store})` : ''}</span></td><td className={td}>{TYPE[x.t]}</td><td className={td} style={strong}>{x.mg == null ? 'Not stated' : mg(x)}</td><td className={td}>{x.per || '-'}</td><td className={td}>{x.m.length ? x.m.join(', ') : 'Not recorded'}</td><td className={td}>{x.usd ? `$${x.usd.toFixed(2)}` : '-'}</td></Row>))}</Table>
        <P>Cost per cup is the one-time price divided by the servings on the page. Starter kits, subscription-only prices and sale prices are left out or replaced by the regular price.</P>
      </Section>
      <Section>
        <H2 id="why">Why Do the Numbers Differ So Much?</H2>
        <Bullets>
          <li><B>Instant blends stretch the coffee.</B> A scoop is part coffee and part mushroom powder, sometimes with creamer, so there is less coffee in the cup.</li>
          <li><B>Ground blends are coffee first.</B> You brew about two spoons for a 12 ounce mug, the same way you make regular coffee.</li>
          <li><B>The mushrooms add none.</B> Lion&apos;s mane, chaga, reishi and cordyceps are not caffeine sources. Cacao and tea in the coffee-free blends are.</li>
          <li><B>The serving is not the same.</B> One brand counts a teaspoon, another a 12 ounce cup. Read that column before you compare.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="limit">How Much Caffeine Is Too Much?</H2>
        <P><B>The FDA cites 400 mg a day as an amount not generally linked to harm for most adults.</B> That is about eight cups of a 50 mg instant blend, or two large mugs of a strong ground one. People differ in how fast they clear caffeine. If you are pregnant, take medicine or have a heart condition, ask your doctor for your own number. See the <A href="https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much">FDA page on caffeine</A>.</P>
        <P>Watching your blood pressure? Read <A href="/can-mushroom-coffee-raise-blood-pressure">can mushroom coffee raise blood pressure</A>.</P>
      </Section>
      <Section>
        <H2 id="method">How Was This Chart Made?</H2>
        <Bullets>
          <li><B>Read on {checked}:</B> the caffeine figure on each maker&apos;s own page. Everyday Dose was read at Target.</li>
          <li><B>Not lab tested.</B> These are label claims. A real cup changes with the scoop, the water and the brewing time.</li>
          <li><B>Regular coffee:</B> <A href="https://fdc.nal.usda.gov/food-details/171890/nutrients">USDA FoodData Central</A>, 40 mg per 100 g, so 95 mg in an 8 ounce cup. The FDA gives 113 to 247 mg for 12 ounces.</li>
          <li><B>No paid places.</B> No brand asked or paid to be listed.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Before You Pick Your Own</H2><P>Never make mushroom coffee from wild mushrooms you are not sure of. Chaga and reishi have look-alikes. Compare a find with the <A href="/">free mushroom identifier</A> and have an expert check it in hand.</P></Section>
    </ToolShell>
  )
}
