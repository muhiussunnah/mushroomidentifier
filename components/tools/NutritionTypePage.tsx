import ToolShell from '@/components/tools/ToolShell'
import NutritionCalc from '@/components/tools/NutritionCalc'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, typeInfo, foodsOf, primary, labRecord, formLabel, fdcUrl, fmt, inGrams, netCarbs, pctDv, rawByType, rankText, NUTRIENTS, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const titleCase = (s: string) => s.replace(/(^|[\s(])([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase())
const DV = Object.fromEntries(NUTRIENTS.map((n) => [n.key, n.dv]))

/** Extra lines for types that need them. Each statement names its source. */
const NOTES: Record<string, { text: string; source: string; url: string }> = {
  morel: {
    text: 'The USDA record is for raw morels, but morels are not a raw food. In 2024 the CDC reported an outbreak in Montana in which eating raw or undercooked morels was linked to illness.',
    source: 'CDC, Morbidity and Mortality Weekly Report (March 2024)',
    url: 'https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm',
  },
}

function build(type: string, slug: string) {
  const info = typeInfo(type)
  const lead = primary(type)
  const lab = labRecord(type)
  const forms = foodsOf(type)
  const plain = forms.filter((f) => !f.uv)
  const uv = forms.filter((f) => f.uv)
  const cooked = plain.filter((f) => f.form !== 'raw')
  const piece = lead.portions.find((p) => /piece|medium|mushroom/.test(p.label) && !/cup/.test(p.label))
  const cup = lead.portions.find((p) => /cup/.test(p.label))
  const title = TOOL_TITLES[slug]
  const checked = longDate(nutrition.checked)
  const kcal = lead.n.kcal
  const lowCal = rankText(type, 'kcal', true)
  const hiProtein = rankText(type, 'protein', false)
  const heading = titleCase(info.plural)
  const count = rawByType().length
  const per100kcal = (lead.n.protein / kcal) * 100
  const pieceName = piece ? piece.label.replace(/^1 /, '').replace('piece whole', 'whole mushroom').replace(/^piece$/, 'mushroom') : ''
  const description = `${cap(info.plural)}: ${fmt(kcal, 0)} calories, ${fmt(lead.n.protein)} g protein and ${fmt(lead.n.carbs)} g carbs per 100 g raw, from USDA FoodData Central. Calculator for any amount, raw or cooked.`

  const faq: Faq[] = [
    {
      q: `How many calories are in ${info.plural}?`,
      a: `Raw ${info.plural} have ${fmt(kcal, 0)} calories per 100 grams in USDA FoodData Central.${cup ? ` ${cap(cup.label)} (${fmt(cup.g, 0)} g) has ${fmt(inGrams(lead, 'kcal', cup.g), 0)} calories.` : ''}${piece ? ` One ${pieceName} (${fmt(piece.g, 0)} g) has ${fmt(inGrams(lead, 'kcal', piece.g), 0)}.` : ''}`,
    },
    {
      q: `How much protein is in ${info.plural}?`,
      a: `USDA lists ${fmt(lead.n.protein)} grams of protein per 100 grams of raw ${info.plural}, which is ${fmt(per100kcal)} grams for every 100 calories. That is ${hiProtein} of the ${count} mushroom types in the data.`,
    },
    {
      q: `How many carbs are in ${info.plural}?`,
      a: `100 grams of raw ${info.plural} has ${fmt(lead.n.carbs)} grams of carbohydrate, of which ${fmt(lead.n.fiber ?? 0)} grams is fiber. That leaves ${fmt(netCarbs(lead))} grams of net carbs.`,
    },
    ...(uv.length
      ? [{
          q: `Do ${info.plural} have vitamin D?`,
          a: `The regular USDA record lists ${fmt(lead.n.vitD ?? 0)} micrograms of vitamin D per 100 grams. USDA's record for ${info.plural} exposed to ultraviolet light lists ${fmt(uv[0].n.vitD)} micrograms, which is ${pctDv(uv[0].n.vitD, DV.vitD)}% of the Daily Value.`,
        }]
      : lead.n.vitD != null
        ? [{ q: `Do ${info.plural} have vitamin D?`, a: `USDA lists ${fmt(lead.n.vitD, 2)} micrograms of vitamin D per 100 grams of raw ${info.plural}, which is ${pctDv(lead.n.vitD, DV.vitD)}% of the Daily Value of 20 micrograms.` }]
        : []),
    ...(cooked.length
      ? [{
          q: `Are the numbers different for cooked ${info.plural}?`,
          a: `Yes. USDA's ${cooked[0].form} record lists ${fmt(cooked[0].n.kcal, 0)} calories and ${fmt(cooked[0].n.protein)} grams of protein per 100 grams, against ${fmt(kcal, 0)} calories and ${fmt(lead.n.protein)} grams raw. Cooked figures are per 100 grams of cooked mushroom.`,
        }]
      : []),
    {
      q: 'Where does this nutrition data come from?',
      a: `From USDA FoodData Central, the US government's food composition database. This page uses record ${lead.fdcId} ("${lead.description}")${forms.length > 1 ? ` and ${forms.length - 1} related records` : ''}, read on ${checked}.`,
    },
  ]

  return { info, lead, lab, forms, plain, uv, cooked, piece, cup, pieceName, title, checked, kcal, lowCal, hiProtein, heading, count, per100kcal, description, faq }
}

export const nutritionTypeMetadata = (type: string, slug: string) => {
  const d = build(type, slug)
  return toolMetadata(slug, d.title, d.description)
}

const ROWS: { key: string; label: string; unit: string; digits: number }[] = [
  { key: 'kcal', label: 'Calories', unit: '', digits: 0 },
  { key: 'protein', label: 'Protein', unit: 'g', digits: 2 },
  { key: 'carbs', label: 'Carbohydrate', unit: 'g', digits: 2 },
  { key: 'fiber', label: 'Fiber', unit: 'g', digits: 1 },
  { key: 'sugars', label: 'Sugars', unit: 'g', digits: 2 },
  { key: 'fat', label: 'Fat', unit: 'g', digits: 2 },
  { key: 'water', label: 'Water', unit: 'g', digits: 1 },
  { key: 'potassium', label: 'Potassium', unit: 'mg', digits: 0 },
  { key: 'phosphorus', label: 'Phosphorus', unit: 'mg', digits: 0 },
  { key: 'selenium', label: 'Selenium', unit: 'mcg', digits: 1 },
  { key: 'niacin', label: 'Niacin', unit: 'mg', digits: 2 },
  { key: 'riboflavin', label: 'Riboflavin', unit: 'mg', digits: 2 },
  { key: 'vitD', label: 'Vitamin D', unit: 'mcg', digits: 1 },
  { key: 'ergothioneine', label: 'Ergothioneine', unit: 'mg', digits: 2 },
  { key: 'betaGlucan', label: 'Beta-glucan', unit: 'g', digits: 2 },
]
const cell = (f: Food, key: string, digits: number, unit: string) => (f.n[key] == null ? 'not listed' : `${fmt(f.n[key], digits)}${unit ? ` ${unit}` : ''}`)

export default function NutritionTypePage({ type, slug }: { type: string; slug: string }) {
  const d = build(type, slug)
  const { info, lead, lab, forms, plain, uv, cooked, piece, cup } = d
  const note = NOTES[type]
  const tableForms = [...plain.filter((f) => f.dataType === 'SR Legacy' || f.fdcId === lead.fdcId), ...uv]
  const portions = [lead, ...cooked].flatMap((f) => f.portions.map((p) => ({ f, p })))
  const ranking = rawByType().sort((a, b) => a.f.n.kcal - b.f.n.kcal)
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: nutrition.checked, crumb: `${info.name} Mushroom Nutrition`, faq: d.faq,
    dataset: {
      name: `${info.name} mushroom nutrition per 100 g`,
      description: `Calories, macronutrients, vitamins and minerals for ${info.plural} from ${forms.length} USDA FoodData Central record${forms.length > 1 ? 's' : ''}.`,
      variables: ['Energy (kcal)', 'Protein (g)', 'Carbohydrate (g)', 'Fiber (g)', 'Vitamin D (mcg)'],
      keywords: [`${info.plural} nutrition facts`, `${info.plural} calories`], creditTo: fdcUrl(lead.fdcId),
    },
  })

  return (
    <ToolShell slug={slug} h1={d.title} crumb={`${info.name} Mushroom Nutrition`} badges={['Nutrition Data', `USDA data read ${shortDate(nutrition.checked)}`]} updated={shortDate(nutrition.checked)} schema={schema}>
      <P>
        <B>100 grams of raw {info.plural} has {fmt(d.kcal, 0)} calories, {fmt(lead.n.protein)} g of protein, {fmt(lead.n.carbs)} g of carbohydrate and {fmt(lead.n.fiber ?? 0)} g of fiber, according to USDA FoodData Central.</B>{' '}
        {piece ? `One ${d.pieceName} (${fmt(piece.g, 0)} g) has ${fmt(inGrams(lead, 'kcal', piece.g), 0)} calories. ` : ''}
        {cup ? `${cap(cup.label)} (${fmt(cup.g, 0)} g) has ${fmt(inGrams(lead, 'kcal', cup.g), 0)} calories. ` : ''}
        The calculator below gives the full label for any amount{cooked.length ? ', raw or cooked' : ''}.
      </P>

      <Takeaways>
        <li><B>Calories:</B> {fmt(d.kcal, 0)} per 100 g raw, {d.lowCal} of {d.count} mushroom types in the USDA data.</li>
        <li><B>Protein:</B> {fmt(lead.n.protein)} g per 100 g, or {fmt(d.per100kcal)} g for every 100 calories.</li>
        <li><B>Carbs:</B> {fmt(lead.n.carbs)} g per 100 g, with {fmt(lead.n.fiber ?? 0)} g of fiber. Net carbs: {fmt(netCarbs(lead))} g.</li>
        <li><B>Water:</B> {fmt(lead.n.water, 0)}% of the weight is water, which is why the calorie count is low.</li>
        {uv.length > 0 && <li><B>Vitamin D:</B> {fmt(lead.n.vitD ?? 0)} mcg per 100 g in the regular record, {fmt(uv[0].n.vitD)} mcg in USDA&apos;s record for the same mushroom exposed to ultraviolet light.</li>}
        {lab && lab.n.ergothioneine != null && <li><B>2021 lab analysis:</B> USDA measured {fmt(lab.n.ergothioneine, 2)} mg of ergothioneine and {fmt(lab.n.betaGlucan ?? 0, 2)} g of beta-glucan per 100 g.</li>}
        {!lab && lead.n.ergothioneine != null && <li><B>Lab analysis:</B> USDA measured {fmt(lead.n.ergothioneine, 2)} mg of ergothioneine and {fmt(lead.n.betaGlucan ?? 0, 2)} g of beta-glucan per 100 g.</li>}
      </Takeaways>

      <Section>
        <H2 id="calculator">{info.name} Mushroom Nutrition Calculator</H2>
        <P>
          <B>Pick the preparation, type an amount and choose a unit.</B> The label scales USDA&apos;s per 100 g values to your amount{lead.portions.length ? ', including the cup and piece weights USDA measured' : ''}.
        </P>
        <NutritionCalc title={`${info.name} mushroom nutrition label`} checked={d.checked} foods={forms.map((f) => ({ id: f.fdcId, label: `${cap(info.plural)}, ${formLabel(f)}`, n: f.n, portions: f.portions }))} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="per-100g">{info.name} Mushroom Nutrition Facts per 100 g</H2>
        <P>
          <B>The table shows every USDA record for {info.plural} side by side.</B> All values are per 100 grams of the food as described, so a cooked column is per 100 grams of cooked mushroom.
        </P>
        <Table head={['Per 100 g', ...tableForms.map((f) => cap(formLabel(f)))]}>
          {ROWS.filter((r) => tableForms.some((f) => f.n[r.key] != null)).map((r) => (
            <Row key={r.key}>
              <td className={td} style={strong}>{r.label}</td>
              {tableForms.map((f) => (<td key={f.fdcId} className={`${td} whitespace-nowrap`}>{cell(f, r.key, r.digits, r.unit)}</td>))}
            </Row>
          ))}
        </Table>
        {note && (
          <P>
            {note.text} Source: <A href={note.url}>{note.source}</A>.
          </P>
        )}
      </Section>

      {portions.length > 0 && (
        <Section>
          <H2 id="servings">How Many Calories Are in a Cup or One {info.name} Mushroom?</H2>
          <P>
            <B>USDA weighed common servings, and the table converts each one.</B> Weights are USDA&apos;s own, so a &quot;cup&quot; here is the cup USDA measured, sliced, diced or whole as the row says.
          </P>
          <Table head={['Serving', 'Weight', 'Calories', 'Protein', 'Carbs', 'Fiber']}>
            {portions.map(({ f, p }) => (
              <Row key={`${f.fdcId}-${p.label}`}>
                <td className={td} style={strong}>{cap(p.label)}, {f.form}</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(p.g, 1)} g</td>
                <td className={td}>{fmt(inGrams(f, 'kcal', p.g), 0)}</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(f, 'protein', p.g))} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(f, 'carbs', p.g))} g</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(f, 'fiber', p.g))} g</td>
              </Row>
            ))}
            <Row>
              <td className={td} style={strong}>8 oz package, raw</td>
              <td className={`${td} whitespace-nowrap`}>226.8 g</td>
              <td className={td}>{fmt(inGrams(lead, 'kcal', 226.8), 0)}</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(lead, 'protein', 226.8))} g</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(lead, 'carbs', 226.8))} g</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(inGrams(lead, 'fiber', 226.8))} g</td>
            </Row>
          </Table>
        </Section>
      )}

      <Section>
        <H2 id="compare">How Do {d.heading} Compare With Other Mushrooms?</H2>
        <P>
          <B>For calories, {info.plural} are {d.lowCal} among the {d.count} mushroom types USDA has analyzed raw. For protein they are {d.hiProtein}.</B> The table is sorted from fewest calories to most.
        </P>
        <Table head={['Mushroom, raw', 'Calories', 'Protein', 'Carbs', 'Fiber', 'Net carbs']}>
          {ranking.map(({ t, f }) => (
            <Row key={t.key} mark={t.key === type}>
              <td className={td} style={strong}>{t.name}</td>
              <td className={td}>{fmt(f.n.kcal, 0)}</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(f.n.protein)} g</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(f.n.carbs)} g</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(f.n.fiber ?? 0)} g</td>
              <td className={`${td} whitespace-nowrap`}>{fmt(netCarbs(f))} g</td>
            </Row>
          ))}
        </Table>
      </Section>

      {uv.length > 0 && (
        <Section>
          <H2 id="vitamin-d">How Much Vitamin D Do {d.heading} Have?</H2>
          <P>
            <B>It depends on ultraviolet light. USDA keeps two sets of records: {fmt(lead.n.vitD ?? 0)} mcg per 100 g for regular {info.plural} and {fmt(uv[0].n.vitD)} mcg for the same mushroom exposed to ultraviolet light.</B> The Daily Value for vitamin D is 20 mcg, so 100 g of the UV-exposed kind is {pctDv(uv[0].n.vitD, DV.vitD)}% of it. A package says on the label when its mushrooms were UV treated.
          </P>
          <Table head={['Record', 'Vitamin D per 100 g', 'In IU', '% Daily Value']}>
            {[...plain.filter((f) => f.dataType === 'SR Legacy'), ...uv].map((f) => (
              <Row key={f.fdcId}>
                <td className={td} style={strong}>{cap(formLabel(f))}</td>
                <td className={`${td} whitespace-nowrap`}>{fmt(f.n.vitD ?? 0)} mcg</td>
                <td className={td}>{fmt((f.n.vitD ?? 0) * 40, 0)}</td>
                <td className={td}>{pctDv(f.n.vitD ?? 0, DV.vitD)}%</td>
              </Row>
            ))}
          </Table>
        </Section>
      )}

      {lab && (
        <Section>
          <H2 id="lab">What Did USDA&apos;s 2021 Lab Analysis Find?</H2>
          <P>
            <B>USDA analyzed {info.plural} again for its Foundation Foods data, published in {lab.published.slice(0, 4)}, and the figures differ a little from the older standard record.</B> The newer record also reports two compounds the older one does not: ergothioneine, an amino acid compound made by fungi, and beta-glucan, a type of fiber. Neither has a Daily Value.
          </P>
          <Table head={['Per 100 g raw', 'Standard record', `${lab.published.slice(0, 4)} lab analysis`]}>
            {ROWS.filter((r) => lab.n[r.key] != null && ['kcal', 'protein', 'carbs', 'fiber', 'fat', 'water', 'ergothioneine', 'betaGlucan'].includes(r.key)).map((r) => (
              <Row key={r.key}>
                <td className={td} style={strong}>{r.label}</td>
                <td className={`${td} whitespace-nowrap`}>{cell(lead, r.key, r.digits, r.unit)}</td>
                <td className={`${td} whitespace-nowrap`}>{cell(lab, r.key, r.digits, r.unit)}</td>
              </Row>
            ))}
          </Table>
          <P>
            The calorie figure in the lab record is USDA&apos;s Atwater energy value, worked out from the measured protein, fat and carbohydrate. Two samples of the same mushroom rarely match exactly, so treat the gap between the columns as normal variation.
          </P>
        </Section>
      )}

      {cooked.length > 0 && (
        <Section>
          <H2 id="cooked">Does Cooking Change the Nutrition?</H2>
          <P>
            <B>Per 100 grams, yes: USDA lists {fmt(cooked[0].n.kcal, 0)} calories for {cooked[0].form} {info.plural} and {fmt(d.kcal, 0)} for raw.</B>{' '}
            {cooked[0].n.water < lead.n.water
              ? `The ${cooked[0].form} record holds ${fmt(cooked[0].n.water, 1)} g of water per 100 g against ${fmt(lead.n.water, 1)} g raw. With less water, each 100 grams holds more of everything else.`
              : `The ${cooked[0].form} record holds ${fmt(cooked[0].n.water, 1)} g of water per 100 g against ${fmt(lead.n.water, 1)} g raw.`}{' '}
            Raw and cooked records come from separate USDA samples, so read them as two foods, not as a before and after of the same mushrooms. Oil or butter added in the pan is not in these figures.
          </P>
        </Section>
      )}

      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <P>
          <B>Every figure on this page is from USDA FoodData Central, read on {d.checked}.</B> Nothing is estimated by us. The calculator only multiplies USDA&apos;s per 100 g values by the weight you enter.
        </P>
        <Bullets>
          {forms.map((f) => (
            <li key={f.fdcId}>
              <A href={fdcUrl(f.fdcId)}>{f.description}</A>, FDC ID {f.fdcId}, {f.dataType === 'Foundation' ? 'Foundation Foods' : 'SR Legacy'}, published {longDate(f.published)}.
            </li>
          ))}
          <li><B>Daily Values:</B> the FDA reference amounts for adults and children 4 and over, based on a 2,000 calorie diet.</li>
          <li><B>Net carbs:</B> carbohydrate minus fiber. USDA does not publish a net carb figure.</li>
          <li><B>Limits:</B> these are averages of the samples USDA tested. Strain, growing medium, age and water content all move the numbers.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>

      {info.wild && (
        <Section>
          <H2 id="safety">Final Safety Reminder</H2>
          <P>
            Nutrition data describes a correctly identified mushroom and says nothing about how to recognize one. Wild {info.plural} have look-alikes that have caused poisonings. {info.guide ? <>Check a find against the <A href={info.guide}>identification guide</A>, </> : 'Check a find against a field guide, '}run photos through the <A href="/">free mushroom identifier</A>, and have a local expert confirm it before anyone eats it.
          </P>
        </Section>
      )}
    </ToolShell>
  )
}
