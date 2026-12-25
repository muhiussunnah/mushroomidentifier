import ToolShell from '@/components/tools/ToolShell'
import NutritionCalc from '@/components/tools/NutritionCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-cooked.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, typeInfo, rawByType, formLabel, fdcUrl, fmt, inGrams, pctDv, TYPES, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Key = 'fiber' | 'potassium'
const compare = (raw as unknown as { compare: { name: string; fdcId: number; kcal: number; fiber: number; potassium: number }[] }).compare
const CFG: Record<Key, { name: string; unit: string; digits: number; dv: number; crumb: string }> = {
  fiber: { name: 'fiber', unit: 'g', digits: 1, dv: 28, crumb: 'Fiber in Mushrooms' },
  potassium: { name: 'potassium', unit: 'mg', digits: 0, dv: 4700, crumb: 'Potassium in Mushrooms' },
}
const name = (f: Food) => typeInfo(f.type).name
const cup = (f: Food) => f.portions.find((p) => /cup/.test(p.label))

function build(key: Key, slug: string) {
  const c = CFG[key]
  const v = (f: Food) => f.n[key]
  const rows = rawByType().map((x) => x.f).filter((f) => v(f) != null).sort((a, b) => v(b) - v(a))
  const white = rows.find((f) => f.type === 'white') as Food
  const wc = cup(white)
  const cooked = nutrition.foods.filter((f) => !f.uv && f.form !== 'raw' && v(f) != null && TYPES.some((t) => t.key === f.type))
  const dried = cooked.find((f) => f.form === 'dried')
  const per100 = (f: Food) => (v(f) / f.n.kcal) * 100
  const kc = [...rows].sort((a, b) => per100(b) - per100(a))
  const u = (n: number, d = c.digits) => `${fmt(n, d)} ${c.unit}`
  const top = rows[0]; const low = rows[rows.length - 1]
  const banana = compare.find((x) => x.name === 'Banana') as (typeof compare)[number]
  const title = TOOL_TITLES[slug]; const checked = longDate(nutrition.checked)
  const others = compare.map((x) => ({ n: x.name, id: x.fdcId, v: x[key], k: (x[key] / x.kcal) * 100 }))
  const beat = others.filter((o) => o.k < per100(white)).length
  const description = `${c.crumb} for ${rows.length} types from USDA data: ${u(v(low))} to ${u(v(top))} per 100 g raw. Per cup, cooked, per 100 calories and against banana, broccoli and lentils, with a calculator.`
  const faq: Faq[] = [
    { q: `How much ${c.name} is in mushrooms?`, a: `Raw mushrooms have ${u(v(low))} to ${u(v(top))} of ${c.name} per 100 grams, depending on the type. White button mushrooms have ${u(v(white))}${wc ? `, or ${u((v(white) * wc.g) / 100)} in a cup of slices (${fmt(wc.g, 0)} g)` : ''}.` },
    { q: `Which mushroom has the most ${c.name}?`, a: `${name(top)}, with ${u(v(top))} per 100 grams raw, followed by ${name(rows[1]).toLowerCase()} (${u(v(rows[1]))}) and ${name(rows[2]).toLowerCase()} (${u(v(rows[2]))}).` },
    ...(key === 'potassium' ? [{ q: 'Do mushrooms have more potassium than a banana?', a: `By weight they are close: USDA lists ${u(v(white))} for 100 grams of white mushrooms and ${banana.potassium} mg for 100 grams of banana. A whole banana weighs more than a serving of mushrooms, so it delivers more in one go. Per calorie, mushrooms hold about ${fmt(per100(white) / ((banana.potassium / banana.kcal) * 100), 0)} times as much.` }] : [{ q: 'Are mushrooms high in fiber?', a: `By weight they are modest: 100 grams of raw white mushrooms has ${pctDv(v(white), c.dv)}% of the 28 gram Daily Value. Per calorie they do well, because the same 100 grams has only ${fmt(white.n.kcal, 0)} calories.` }]),
    { q: `Do cooked mushrooms have more ${c.name}?`, a: `Per 100 grams, usually. Cooking removes water, so each 100 grams holds more mushroom. USDA lists ${u(v(cooked.find((f) => f.type === 'white' && f.form === 'stir-fried') as Food))} for stir-fried white mushrooms against ${u(v(white))} raw.` },
    { q: 'What is the Daily Value used here?', a: `${key === 'fiber' ? '28 grams of fiber' : '4,700 mg of potassium'}, the FDA figure for adults on a 2,000 calorie diet. People with kidney disease or a prescribed diet need their own number from a doctor or dietitian.` },
  ]
  return { c, v, rows, white, wc, cooked, dried, per100, kc, u, top, low, title, checked, others, beat, description, faq }
}
export const nutrientMetadata = (key: Key, slug: string) => { const d = build(key, slug); return toolMetadata(slug, d.title, d.description) }

export default function NutrientPage({ nutrient, slug }: { nutrient: Key; slug: string }) {
  const d = build(nutrient, slug)
  const { c, v, u } = d
  const max = Math.max(...d.others.map((o) => o.k), d.per100(d.kc[0]))
  const schema = toolSchema({ slug, title: d.title, description: d.description, modified: nutrition.checked, crumb: c.crumb, faq: d.faq, dataset: { name: `${c.crumb}: USDA values by type`, description: d.description, variables: [`${c.name} per 100 g`, `${c.name} per cup`, `${c.name} per 100 kcal`], keywords: [c.crumb.toLowerCase()], creditTo: 'https://fdc.nal.usda.gov/' } })
  return (
    <ToolShell slug={slug} h1={d.title} crumb={c.crumb} badges={['Nutrition Data', `USDA data read ${shortDate(nutrition.checked)}`]} updated={shortDate(nutrition.checked)} schema={schema}>
      <P><B>Raw mushrooms have {u(v(d.low))} to {u(v(d.top))} of {c.name} per 100 grams, and {name(d.top).toLowerCase()} has the most of the {d.rows.length} types in USDA FoodData Central.</B> White button mushrooms have {u(v(d.white))}{d.wc ? `, which is ${u((v(d.white) * d.wc.g) / 100)} in a cup of slices` : ''}. The tables rank every type by weight and by calorie, because the two give different answers.</P>
      <Takeaways>
        <li><B>Highest by weight:</B> {d.rows.slice(0, 3).map((f) => `${name(f).toLowerCase()} ${u(v(f))}`).join(', ')} per 100 g raw.</li>
        <li><B>White button:</B> {u(v(d.white))} per 100 g, {pctDv(v(d.white), c.dv)}% of the Daily Value.</li>
        <li><B>Per 100 calories:</B> {name(d.kc[0]).toLowerCase()} leads with {u(d.per100(d.kc[0]))}. White mushrooms beat {d.beat} of the {d.others.length} other foods we compared.</li>
        {d.dried && <li><B>Dried:</B> dried shiitake has {u(v(d.dried))} per 100 g, but a serving is only about 15 g.</li>}
      </Takeaways>
      <Section>
        <H2 id="calculator">{c.crumb} Calculator</H2>
        <P><B>Choose a mushroom and an amount.</B> The label shows {c.name} with everything else USDA lists.</P>
        <NutritionCalc title={`${c.crumb.split(' ')[0]} by mushroom and amount`} checked={d.checked} foods={[...d.rows, ...d.cooked].sort((a, b) => (a.type === 'white' ? -1 : b.type === 'white' ? 1 : 0)).map((f) => ({ id: f.fdcId, label: `${name(f)}, ${formLabel(f)}`, n: f.n, portions: f.portions }))} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="ranking">Which Mushrooms Have the Most {c.name.charAt(0).toUpperCase() + c.name.slice(1)}?</H2>
        <Table head={['Mushroom, raw', 'Per 100 g', '% Daily Value', 'Per cup', 'Per 100 calories']}>
          {d.rows.map((f) => { const p = cup(f); return (<Row key={f.fdcId}><td className={td} style={strong}><A href={fdcUrl(f.fdcId)}>{name(f)}</A></td><td className={`${td} whitespace-nowrap`}>{u(v(f))}</td><td className={td}>{pctDv(v(f), c.dv)}%</td><td className={td}>{p ? `${u((v(f) * p.g) / 100)} (${fmt(p.g, 0)} g)` : 'no cup weight'}</td><td className={`${td} whitespace-nowrap`}>{u(d.per100(f))}</td></Row>) })}
        </Table>
      </Section>
      <Section>
        <H2 id="compare">How Do Mushrooms Compare With Other Foods?</H2>
        <P><B>Per 100 calories, white mushrooms hold {u(d.per100(d.white))} of {c.name}.</B> The bars set them against six common foods from the same USDA database. Per calorie favors watery foods such as spinach and mushrooms, so read it next to the plain weight.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {[...d.others, { n: 'White mushrooms', id: d.white.fdcId, v: v(d.white), k: d.per100(d.white) }].sort((a, b) => b.k - a.k).map((o) => (
            <div key={o.n} className="py-1 text-sm"><div className="flex justify-between" style={{ color: 'var(--text-muted)' }}><span style={{ color: 'var(--text-primary)', fontWeight: o.n === 'White mushrooms' ? 700 : 500 }}>{o.n}</span><span>{u(o.k)} per 100 calories, {u(o.v)} per 100 g</span></div><div style={{ height: 10, width: `${Math.max(2, (o.k / max) * 100)}%`, background: o.n === 'White mushrooms' ? '#14532d' : '#e8b06a', borderRadius: 4 }} /></div>))}
        </div>
      </Section>
      <Section>
        <H2 id="cooked">{c.name.charAt(0).toUpperCase() + c.name.slice(1)} in Cooked and Dried Mushrooms</H2>
        <Table head={['USDA record', 'Per 100 g', '% Daily Value', 'Water']}>{d.cooked.map((f) => (<Row key={f.fdcId}><td className={td} style={strong}><A href={fdcUrl(f.fdcId)}>{`${name(f)}, ${f.form}`}</A></td><td className={`${td} whitespace-nowrap`}>{u(v(f))}</td><td className={td}>{pctDv(v(f), c.dv)}%</td><td className={td}>{fmt(f.n.water, 0)}%</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <Bullets>
          <li><B>Mushrooms:</B> USDA FoodData Central, read on {d.checked}. Each name links to its record.</li>
          <li><B>Other foods:</B> {compare.map((x, i) => (<span key={x.fdcId}>{i ? ', ' : ''}<A href={fdcUrl(x.fdcId)}>{x.name}</A></span>))}, same database.</li>
          <li><B>Per 100 calories:</B> our own division of the two USDA figures.</li>
          <li><B>Limits:</B> averages of the samples USDA tested. {nutrient === 'fiber' ? 'Fiber moves with the lab method: the 2021 USDA lab analysis found more fiber in white, cremini and shiitake than the older record used here.' : 'Growing medium and water content move the potassium figure.'}</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
    </ToolShell>
  )
}
