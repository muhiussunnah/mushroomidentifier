import ToolShell from '@/components/tools/ToolShell'
import NutritionCalc from '@/components/tools/NutritionCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, TYPES, typeInfo, formLabel, fdcUrl, fmt, inGrams, netCarbs, pctDv, rawByType, type Food } from '@/lib/nutrition'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

export type Topic = 'calories' | 'protein' | 'carbs' | 'vitamin-d'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const name = (f: Food) => typeInfo(f.type)?.name ?? cap(f.type)
const OZ = 28.3495
const cupOf = (f: Food) => f.portions.find((p) => /cup/.test(p.label))
const per100kcal = (f: Food) => (f.n.protein / f.n.kcal) * 100
/** Links a mushroom name to its own nutrition page once that page is live. */
const TypeName = ({ f }: { f: Food }) => {
  const slug = typeInfo(f.type)?.slug
  return slug && liveToolTitle(slug) ? <A href={slug}>{name(f)}</A> : <>{name(f)}</>
}

function build(topic: Topic, slug: string) {
  const raw = rawByType().map((x) => x.f)
  const cooked = nutrition.foods.filter((f) => !f.uv && f.form !== 'raw' && TYPES.some((t) => t.key === f.type))
  const uv = nutrition.foods.filter((f) => f.uv)
  const checked = longDate(nutrition.checked)
  const title = TOOL_TITLES[slug]
  const by = (key: string, asc = false) => [...raw].filter((f) => f.n[key] != null).sort((a, b) => (asc ? a.n[key] - b.n[key] : b.n[key] - a.n[key]))
  const white = raw.find((f) => f.type === 'white') as Food
  const whiteCup = cupOf(white)
  const stirFried = cooked.find((f) => f.type === 'white' && f.form === 'stir-fried')
  const dried = nutrition.foods.find((f) => f.form === 'dried')
  const calAsc = by('kcal', true)
  const protDesc = by('protein')
  const netAsc = [...raw].sort((a, b) => netCarbs(a) - netCarbs(b))
  const dDesc = [...raw, ...uv].filter((f) => f.n.vitD != null).sort((a, b) => b.n.vitD - a.n.vitD)
  const dPlain = by('vitD')
  const n = raw.length

  const copy: Record<Topic, { crumb: string; lead: string; description: string; faq: Faq[] }> = {
    calories: {
      crumb: 'Mushroom Calories',
      lead: `Raw mushrooms have ${fmt(calAsc[0].n.kcal, 0)} to ${fmt(calAsc[n - 1].n.kcal, 0)} calories per 100 grams across the ${n} types in USDA FoodData Central. White button mushrooms have ${fmt(white.n.kcal, 0)}${whiteCup ? `, which is ${fmt(inGrams(white, 'kcal', whiteCup.g), 0)} calories in a cup of slices (${fmt(whiteCup.g, 0)} g)` : ''}.`,
      description: `Mushroom calories for ${n} types from USDA data: ${fmt(calAsc[0].n.kcal, 0)} to ${fmt(calAsc[n - 1].n.kcal, 0)} per 100 g raw. Per cup, per ounce, per 8 oz pack, raw and cooked, with a calculator.`,
      faq: [
        { q: 'How many calories are in mushrooms?', a: `Between ${fmt(calAsc[0].n.kcal, 0)} and ${fmt(calAsc[n - 1].n.kcal, 0)} calories per 100 grams raw, depending on the type. White button mushrooms have ${fmt(white.n.kcal, 0)} calories per 100 grams in USDA FoodData Central.` },
        ...(whiteCup ? [{ q: 'How many calories are in 1 cup of mushrooms?', a: `A cup of sliced raw white mushrooms weighs ${fmt(whiteCup.g, 0)} grams in the USDA data and has ${fmt(inGrams(white, 'kcal', whiteCup.g), 0)} calories. A cup of whole white mushrooms (96 g) has ${fmt(inGrams(white, 'kcal', 96), 0)}.` }] : []),
        { q: 'How many calories are in 8 oz of mushrooms?', a: `An 8 ounce package (226.8 g) of raw white button mushrooms has ${fmt(inGrams(white, 'kcal', 226.8), 0)} calories. The same weight of raw ${calAsc[n - 1].type === 'king-oyster' ? 'king oyster' : name(calAsc[n - 1]).toLowerCase()} mushrooms, the highest in the data, has ${fmt(inGrams(calAsc[n - 1], 'kcal', 226.8), 0)}.` },
        ...(stirFried ? [{ q: 'How many calories are in sauteed mushrooms?', a: `USDA has no sauteed record. Its closest record, stir-fried white mushrooms, lists ${fmt(stirFried.n.kcal, 0)} calories per 100 grams of cooked mushroom, without counting added oil or butter. One tablespoon of butter or oil adds about 100 to 120 calories to the pan.` }] : []),
        { q: 'Which mushroom has the fewest calories?', a: `${name(calAsc[0])} and ${name(calAsc[1]).toLowerCase()} mushrooms are lowest, at ${fmt(calAsc[0].n.kcal, 0)} and ${fmt(calAsc[1].n.kcal, 0)} calories per 100 grams raw. ${name(calAsc[n - 1])} is highest at ${fmt(calAsc[n - 1].n.kcal, 0)}.` },
        { q: 'Why are mushrooms so low in calories?', a: `They are mostly water. Raw white mushrooms are ${fmt(white.n.water, 0)}% water by weight in the USDA record, and they hold only ${fmt(white.n.fat, 1)} grams of fat per 100 grams.` },
      ],
    },
    protein: {
      crumb: 'Protein in Mushrooms',
      lead: `Raw mushrooms have ${fmt(protDesc[n - 1].n.protein)} to ${fmt(protDesc[0].n.protein)} grams of protein per 100 grams across the ${n} types in USDA FoodData Central. ${name(protDesc[0])} mushrooms are highest at ${fmt(protDesc[0].n.protein)} g, and white button mushrooms have ${fmt(white.n.protein)} g.`,
      description: `Protein in mushrooms for ${n} types from USDA data: ${fmt(protDesc[n - 1].n.protein)} to ${fmt(protDesc[0].n.protein)} g per 100 g raw. Ranked per 100 g, per cup and per 100 calories, with a calculator.`,
      faq: [
        { q: 'How much protein is in mushrooms?', a: `${fmt(protDesc[n - 1].n.protein)} to ${fmt(protDesc[0].n.protein)} grams per 100 grams raw, depending on the type. White button mushrooms have ${fmt(white.n.protein)} grams${whiteCup ? `, or ${fmt(inGrams(white, 'protein', whiteCup.g))} grams in a cup of slices` : ''}.` },
        { q: 'Which mushroom has the most protein?', a: `Among raw mushrooms in the USDA data, ${name(protDesc[0]).toLowerCase()} is highest at ${fmt(protDesc[0].n.protein)} grams per 100 grams, followed by ${name(protDesc[1]).toLowerCase()} (${fmt(protDesc[1].n.protein)} g) and ${name(protDesc[2]).toLowerCase()} (${fmt(protDesc[2].n.protein)} g).` },
        { q: 'Are mushrooms a good source of protein?', a: `By weight they are modest, because they are about 90% water: ${fmt(white.n.protein)} grams per 100 grams for white mushrooms. Per calorie they do better, at ${fmt(per100kcal(white))} grams of protein for every 100 calories.` },
        ...(dried ? [{ q: 'Do dried mushrooms have more protein?', a: `Per 100 grams, yes, because the water is gone. USDA lists ${fmt(dried.n.protein)} grams of protein per 100 grams of dried shiitake. A typical serving is small, though: four dried shiitake weigh about 15 grams.` }] : []),
        { q: 'How much protein is in a cup of mushrooms?', a: whiteCup ? `A cup of sliced raw white mushrooms (${fmt(whiteCup.g, 0)} g) has ${fmt(inGrams(white, 'protein', whiteCup.g))} grams of protein in the USDA data.` : 'It depends on the type and how it is cut. Use the calculator for the cup weights USDA measured.' },
      ],
    },
    carbs: {
      crumb: 'Carbs in Mushrooms',
      lead: `Raw mushrooms have ${fmt(by('carbs', true)[0].n.carbs)} to ${fmt(by('carbs')[0].n.carbs)} grams of carbohydrate per 100 grams across the ${n} types in USDA FoodData Central. White button mushrooms have ${fmt(white.n.carbs)} g, of which ${fmt(white.n.fiber)} g is fiber, leaving ${fmt(netCarbs(white))} g of net carbs.`,
      description: `Carbs in mushrooms for ${n} types from USDA data: total carbs, fiber, sugars and net carbs per 100 g and per cup, raw and cooked, with a calculator.`,
      faq: [
        { q: 'How many carbs are in mushrooms?', a: `${fmt(by('carbs', true)[0].n.carbs)} to ${fmt(by('carbs')[0].n.carbs)} grams per 100 grams raw, depending on the type. White button mushrooms have ${fmt(white.n.carbs)} grams in USDA FoodData Central.` },
        { q: 'How many net carbs are in mushrooms?', a: `Net carbs are carbohydrate minus fiber. Raw white mushrooms have ${fmt(netCarbs(white))} grams of net carbs per 100 grams. ${name(netAsc[0])} is lowest in the data at ${fmt(netCarbs(netAsc[0]))} grams and ${name(netAsc[n - 1]).toLowerCase()} is highest at ${fmt(netCarbs(netAsc[n - 1]))} grams.` },
        ...(whiteCup ? [{ q: 'How many carbs are in 1 cup of mushrooms?', a: `A cup of sliced raw white mushrooms (${fmt(whiteCup.g, 0)} g) has ${fmt(inGrams(white, 'carbs', whiteCup.g))} grams of carbohydrate and ${fmt(inGrams(white, 'fiber', whiteCup.g))} grams of fiber in the USDA data.` }] : []),
        { q: 'Do cooked mushrooms have more carbs?', a: `Per 100 grams of cooked mushroom, usually yes, because cooking removes water. USDA lists ${fmt((cooked.find((f) => f.type === 'white' && f.form === 'boiled') as Food).n.carbs)} grams for boiled white mushrooms against ${fmt(white.n.carbs)} grams raw. The mushrooms themselves did not gain carbohydrate.` },
        { q: 'How much sugar is in mushrooms?', a: `Raw white mushrooms have ${fmt(white.n.sugars ?? 0)} grams of total sugars per 100 grams in the USDA record.` },
      ],
    },
    'vitamin-d': {
      crumb: 'Vitamin D in Mushrooms',
      lead: `Vitamin D in mushrooms runs from almost none to ${fmt(dDesc[0].n.vitD)} micrograms per 100 grams in USDA FoodData Central, and ultraviolet light makes the difference. Regular white button mushrooms have ${fmt(white.n.vitD)} mcg, while USDA's record for white mushrooms exposed to ultraviolet light has ${fmt((uv.find((f) => f.type === 'white') as Food).n.vitD)} mcg.`,
      description: `Vitamin D in mushrooms from USDA data: regular versus UV-exposed white, cremini and portobello, plus maitake, morel and chanterelle, in mcg, IU and % Daily Value.`,
      faq: [
        { q: 'Do mushrooms have vitamin D?', a: `Some do. Regular store mushrooms have very little: ${fmt(white.n.vitD)} micrograms per 100 grams for white button mushrooms. Mushrooms exposed to ultraviolet light have far more, ${fmt((uv.find((f) => f.type === 'white') as Food).n.vitD)} micrograms per 100 grams in the USDA record for UV-exposed white mushrooms.` },
        { q: 'Which mushroom has the most vitamin D?', a: `In the USDA data the highest records are ${dDesc.slice(0, 3).map((f) => `${name(f).toLowerCase()}${f.uv ? ' (UV-exposed)' : ''} at ${fmt(f.n.vitD)} mcg`).join(', ')} per 100 grams.` },
        { q: 'How much vitamin D is in UV-exposed mushrooms?', a: `USDA lists ${uv.filter((f) => f.form === 'raw').map((f) => `${fmt(f.n.vitD)} mcg for ${name(f).toLowerCase()}`).join(', ')} per 100 grams raw. The Daily Value is 20 mcg (800 IU).` },
        { q: 'What kind of vitamin D is in mushrooms?', a: 'USDA reports it mainly as vitamin D2 (ergocalciferol), with the total listed as "Vitamin D (D2 + D3)". Animal foods carry vitamin D3.' },
        { q: 'How do I know if store mushrooms were UV treated?', a: 'The package says so, and the Nutrition Facts panel shows the vitamin D amount. Mushrooms without that label match the regular USDA records, which list well under 1 microgram per 100 grams.' },
      ],
    },
  }
  return { raw, cooked, uv, checked, title, by, white, whiteCup, calAsc, protDesc, netAsc, dDesc, dPlain, n, ...copy[topic] }
}

export const nutritionTopicMetadata = (topic: Topic, slug: string) => {
  const d = build(topic, slug)
  return toolMetadata(slug, d.title, d.description)
}

export default function NutritionTopicPage({ topic, slug }: { topic: Topic; slug: string }) {
  const d = build(topic, slug)
  const { raw, cooked, uv, white } = d
  const calcFoods = [...raw, ...cooked, ...uv].sort((a, b) => (a.type === 'white' ? -1 : b.type === 'white' ? 1 : 0)).map((f) => ({ id: f.fdcId, label: `${name(f)}, ${formLabel(f)}`, n: f.n, portions: f.portions }))
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: nutrition.checked, crumb: d.crumb, faq: d.faq,
    dataset: { name: `${d.crumb}: USDA values by type`, description: d.description, variables: ['Energy (kcal)', 'Protein (g)', 'Carbohydrate (g)', 'Fiber (g)', 'Vitamin D (mcg)'], keywords: [d.crumb.toLowerCase()], creditTo: 'https://fdc.nal.usda.gov/' },
  })
  const rows = topic === 'calories' ? d.calAsc : topic === 'protein' ? d.protDesc : topic === 'carbs' ? d.netAsc : d.dDesc

  return (
    <ToolShell slug={slug} h1={d.title} crumb={d.crumb} badges={['Nutrition Data', `USDA data read ${shortDate(nutrition.checked)}`]} updated={shortDate(nutrition.checked)} schema={schema}>
      <P>
        <B>{d.lead}</B> The tables below rank every type, and the calculator works out any amount.
      </P>

      <Takeaways>
        {topic === 'calories' && (<>
          <li><B>Lowest:</B> {name(d.calAsc[0])} and {name(d.calAsc[1]).toLowerCase()}, {fmt(d.calAsc[0].n.kcal, 0)} and {fmt(d.calAsc[1].n.kcal, 0)} calories per 100 g raw.</li>
          <li><B>Highest:</B> {name(d.calAsc[d.n - 1])}, {fmt(d.calAsc[d.n - 1].n.kcal, 0)} calories per 100 g raw.</li>
          <li><B>Per ounce:</B> {fmt(inGrams(white, 'kcal', OZ), 0)} calories for raw white mushrooms. An 8 oz pack has {fmt(inGrams(white, 'kcal', 226.8), 0)}.</li>
          <li><B>Cooked:</B> per 100 g the count goes up because water cooks off. Added fat is extra.</li>
          <li><B>Dried:</B> dried shiitake has {fmt((nutrition.foods.find((f) => f.form === 'dried') as Food).n.kcal, 0)} calories per 100 g, since almost all the water is gone.</li>
        </>)}
        {topic === 'protein' && (<>
          <li><B>Most protein by weight:</B> {d.protDesc.slice(0, 3).map((f) => `${name(f).toLowerCase()} ${fmt(f.n.protein)} g`).join(', ')} per 100 g raw.</li>
          <li><B>White button:</B> {fmt(white.n.protein)} g per 100 g, or {fmt(per100kcal(white))} g for every 100 calories.</li>
          <li><B>Per cup:</B> {d.whiteCup ? `${fmt(inGrams(white, 'protein', d.whiteCup.g))} g in a cup of sliced white mushrooms (${fmt(d.whiteCup.g, 0)} g).` : 'see the table.'}</li>
          <li>Mushrooms are about 90% water, so the grams per 100 g look small. Per calorie they rank far higher.</li>
        </>)}
        {topic === 'carbs' && (<>
          <li><B>Lowest net carbs:</B> {d.netAsc.slice(0, 3).map((f) => `${name(f).toLowerCase()} ${fmt(netCarbs(f))} g`).join(', ')} per 100 g raw.</li>
          <li><B>Highest net carbs:</B> {name(d.netAsc[d.n - 1]).toLowerCase()}, {fmt(netCarbs(d.netAsc[d.n - 1]))} g per 100 g raw.</li>
          <li><B>White button:</B> {fmt(white.n.carbs)} g carbs, {fmt(white.n.fiber)} g fiber, {fmt(white.n.sugars ?? 0)} g sugars per 100 g.</li>
          <li>Net carbs here means carbohydrate minus fiber. USDA does not publish a net carb figure.</li>
        </>)}
        {topic === 'vitamin-d' && (<>
          <li><B>Regular store mushrooms:</B> {['white', 'cremini', 'portobello'].map((t) => `${typeInfo(t).name.toLowerCase()} ${fmt((raw.find((f) => f.type === t) as Food).n.vitD)} mcg`).join(', ')} per 100 g.</li>
          <li><B>UV-exposed:</B> {uv.filter((f) => f.form === 'raw').map((f) => `${name(f).toLowerCase()} ${fmt(f.n.vitD)} mcg`).join(', ')} per 100 g.</li>
          <li><B>Wild types in the data:</B> {['maitake', 'morel', 'chanterelle'].map((t) => `${typeInfo(t).name.toLowerCase()} ${fmt((raw.find((f) => f.type === t) as Food).n.vitD)} mcg`).join(', ')} per 100 g.</li>
          <li>The Daily Value for vitamin D is 20 mcg, which equals 800 IU.</li>
        </>)}
      </Takeaways>

      <Section>
        <H2 id="calculator">{d.crumb} Calculator</H2>
        <P>
          <B>Choose a mushroom and an amount.</B> The label uses USDA&apos;s own cup and piece weights where USDA measured them.
        </P>
        <NutritionCalc title="Mushroom nutrition label" checked={d.checked} foods={calcFoods} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="ranking">{topic === 'calories' ? 'Mushroom Calories by Type' : topic === 'protein' ? 'Which Mushrooms Have the Most Protein?' : topic === 'carbs' ? 'Carbs and Net Carbs in Mushrooms by Type' : 'Vitamin D in Mushrooms by Type'}</H2>
        <P>
          <B>{topic === 'calories' ? 'Sorted from fewest calories to most, raw, per 100 grams.' : topic === 'protein' ? 'Sorted from most protein to least, raw, per 100 grams.' : topic === 'carbs' ? 'Sorted from fewest net carbs to most, raw, per 100 grams.' : 'Sorted from most vitamin D to least, per 100 grams.'}</B> Each name links to its USDA record.
        </P>
        {topic === 'calories' && (
          <Table head={['Mushroom, raw', 'Per 100 g', 'Per ounce', 'Per 8 oz pack', 'Per cup']}>
            {rows.map((f) => { const c = cupOf(f); return (
              <Row key={f.fdcId}>
                <td className={td} style={strong}><TypeName f={f} /></td>
                <td className={td}>{fmt(f.n.kcal, 0)}</td>
                <td className={td}>{fmt(inGrams(f, 'kcal', OZ), 0)}</td>
                <td className={td}>{fmt(inGrams(f, 'kcal', 226.8), 0)}</td>
                <td className={td}>{c ? `${fmt(inGrams(f, 'kcal', c.g), 0)} (${c.label.replace(/^1 /, '')}, ${fmt(c.g, 0)} g)` : 'USDA lists no cup weight'}</td>
              </Row>) })}
          </Table>
        )}
        {topic === 'protein' && (
          <Table head={['Mushroom, raw', 'Protein per 100 g', 'Per 100 calories', 'Per cup', '% Daily Value per 100 g']}>
            {rows.map((f) => { const c = cupOf(f); return (
              <Row key={f.fdcId}>
                <td className={td} style={strong}><TypeName f={f} /></td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.protein, 2)} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(per100kcal(f))} g</td>
                <td className={td}>{c ? `${fmt(inGrams(f, 'protein', c.g))} g (${fmt(c.g, 0)} g cup)` : 'no cup weight'}</td>
                <td className={td}>{pctDv(f.n.protein, 50)}%</td>
              </Row>) })}
          </Table>
        )}
        {topic === 'carbs' && (
          <Table head={['Mushroom, raw', 'Carbs', 'Fiber', 'Net carbs', 'Sugars', 'Net carbs per cup']}>
            {rows.map((f) => { const c = cupOf(f); return (
              <Row key={f.fdcId}>
                <td className={td} style={strong}><TypeName f={f} /></td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.carbs, 2)} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.fiber ?? 0)} g</td>
                <td className={`${td} whitespace-nowrap`} style={strong}>{fmt(netCarbs(f))} g</td>
                <td className={`${td} whitespace-nowrap`}>{f.n.sugars == null ? 'not listed' : `${fmt(f.n.sugars, 2)} g`}</td>
                <td className={td}>{c ? `${fmt((netCarbs(f) * c.g) / 100)} g` : 'no cup weight'}</td>
              </Row>) })}
          </Table>
        )}
        {topic === 'vitamin-d' && (
          <Table head={['Mushroom', 'Vitamin D per 100 g', 'In IU', '% Daily Value', 'USDA record']}>
            {rows.map((f) => (
              <Row key={f.fdcId} mark={f.uv}>
                <td className={td} style={strong}>{name(f)}, {f.form}{f.uv ? ', UV-exposed' : ''}</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.vitD, 1)} mcg</td>
                <td className={td}>{fmt(f.n.vitD * 40, 0)}</td>
                <td className={td}>{pctDv(f.n.vitD, 20)}%</td>
                <td className={td}><A href={fdcUrl(f.fdcId)}>{String(f.fdcId)}</A></td>
              </Row>
            ))}
          </Table>
        )}
      </Section>

      {topic !== 'vitamin-d' && (
        <Section>
          <H2 id="cooked">{topic === 'calories' ? 'Calories in Cooked Mushrooms' : topic === 'protein' ? 'Protein in Cooked and Dried Mushrooms' : 'Carbs in Cooked Mushrooms'}</H2>
          <P>
            <B>USDA has {cooked.length} cooked or dried records, and each is per 100 grams of the cooked food.</B> Cooking drives off water, so the same mushroom weighs less afterwards and every 100 grams holds more. Oil, butter and sauces are not in these figures.
          </P>
          <Table head={['Record', 'Calories', 'Protein', 'Carbs', 'Fiber', 'Water']}>
            {cooked.map((f) => (
              <Row key={f.fdcId}>
                <td className={td} style={strong}><A href={fdcUrl(f.fdcId)}>{`${name(f)}, ${f.form}`}</A></td>
                <td className={td}>{fmt(f.n.kcal, 0)}</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.protein)} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.carbs)} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.fiber ?? 0)} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.water, 0)} g</td>
              </Row>
            ))}
          </Table>
        </Section>
      )}

      {topic === 'vitamin-d' && (
        <Section>
          <H2 id="uv">Why Do UV-Exposed Mushrooms Have So Much More?</H2>
          <P>
            <B>USDA keeps separate records for mushrooms &quot;exposed to ultraviolet light&quot;, and they list {fmt(Math.min(...uv.filter((f) => f.form === 'raw').map((f) => f.n.vitD)))} to {fmt(Math.max(...uv.map((f) => f.n.vitD)))} mcg of vitamin D per 100 g raw, against {fmt(Math.max(...['white', 'cremini', 'portobello'].map((t) => (raw.find((f) => f.type === t) as Food).n.vitD)))} mcg or less for the same mushrooms grown the usual way, in the dark.</B> Grilling the UV-exposed portobello leaves {fmt((uv.find((f) => f.form === 'grilled') as Food).n.vitD)} mcg per 100 g in the USDA record. The wild types in the data, which grow in daylight, sit in between or higher.
          </P>
        </Section>
      )}

      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <P>
          <B>Every figure is from USDA FoodData Central, read on {d.checked}.</B> We rank and convert the values; we do not estimate any.
        </P>
        <Bullets>
          <li><B>Records used:</B> {raw.map((f, i) => (<span key={f.fdcId}>{i ? ', ' : ''}<A href={fdcUrl(f.fdcId)}>{`${name(f)} (${f.fdcId})`}</A></span>))}.</li>
          <li><B>Two kinds of record:</B> SR Legacy is USDA&apos;s long-standing reference set. Foundation Foods are newer lab analyses, published in 2021 for mushrooms. Lion&apos;s mane, king oyster, beech and pioppini exist only as Foundation records.</li>
          <li><B>Daily Values:</B> the FDA reference amounts for adults on a 2,000 calorie diet.</li>
          <li><B>Limits:</B> values are averages of the samples USDA tested. Strain, growing medium, age and water content all move them.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>
    </ToolShell>
  )
}
