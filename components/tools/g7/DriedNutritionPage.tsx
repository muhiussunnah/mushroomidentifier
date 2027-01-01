import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcDriedCalc, { type DriedOpt } from '@/components/tools/g7/KcDriedCalc'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { rawByType, fdcUrl, fmt, NUTRIENTS } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import data from '@/lib/data/g7-dried-nutrition.json'

/* USDA records: tools/gems7_kc_dried.py (raw files in data/gems7/kc/usda). */
type Rec = { fdcId: number; key: string; name: string; form: string; latin: string; n: Record<string, number>; measures: { label: string; g: number }[] }
const recs = data.records as unknown as Rec[]
const rec = (key: string, form: string) => recs.find((r) => r.key === key && r.form === form) as Rec
const sd = rec('shiitake', 'dried'), sf = rec('shiitake', 'raw'), cd = rec('cloud-ear', 'dried'), cf = rec('cloud-ear', 'raw')
const CHECKED = data.checked
const DRY = sd.n.water
/** Smallhold prints "0.5 oz (about 2 oz after adding water)" on its dried oyster mushrooms. */
const SOAK = 4
const SMALL = 'https://smallhold.com/blogs/blog-2/how-to-use-your-dried-mushrooms', MEL = 'https://www.melissas.com/blogs/tips/tagged/reconstituted-mushrooms', ZHU = 'https://doi.org/10.1615/intjmedmushrooms.2018029006'
const DV = NUTRIENTS.find((x) => x.key === 'protein')?.dv as number
/* Water math: everything but water stays. dried = fresh x (100 - water dried) / (100 - water fresh). */
const up = (fresh: number, waterFresh: number, waterDry = DRY) => (fresh * (100 - waterDry)) / (100 - waterFresh)
const est = rawByType().filter((x) => x.t.key !== 'shiitake').map((x) => ({ t: x.t, f: x.f, protein: up(x.f.n.protein, x.f.n.water), kcal: up(x.f.n.kcal, x.f.n.water), fiber: up(x.f.n.fiber ?? 0, x.f.n.water) })).sort((a, b) => b.protein - a.protein)
const four = sd.measures.find((m) => m.label.startsWith('4')) as { g: number }
const cup = cd.measures.find((m) => /cup/.test(m.label)) as { g: number }
const per = (r: Rec, key: string, g: number) => (r.n[key] * g) / 100
const predShiitake = up(sf.n.protein, sf.n.water), predEar = up(cf.n.protein, cf.n.water, cd.n.water)
const white = rawByType().find((x) => x.t.key === 'white') as { f: { n: Record<string, number> } }
const dryBasis = (white.f.n.protein / (100 - white.f.n.water)) * 100
const opts: DriedOpt[] = [
  { k: 'shiitake', name: 'Shiitake', measured: true, kcal: sd.n.kcal, protein: sd.n.protein, fiber: sd.n.fiber, piece: { l: 'dried mushrooms', g: four.g / 4 } },
  { k: 'cloud-ear', name: 'Cloud ear (wood ear)', measured: true, kcal: cd.n.kcal, protein: cd.n.protein, fiber: cd.n.fiber, piece: { l: 'cups, dried', g: cup.g } },
  ...est.map((e) => ({ k: e.t.key, name: e.t.name, measured: false, kcal: e.kcal, protein: e.protein, fiber: e.f.n.fiber == null ? null : e.fiber })),
]
const DESC = `Dried shiitake: ${fmt(sd.n.protein, 1)} g protein and ${fmt(sd.n.kcal, 0)} calories per 100 g (USDA), but only ${fmt(per(sd, 'protein', four.g), 1)} g protein in 4 mushrooms. Calculator for ${opts.length} types, dry and soaked.`
const faq: Faq[] = [
  { q: 'How much protein is in dried mushrooms?', a: `USDA measured ${fmt(sd.n.protein, 2)} g per 100 g in dried shiitake and ${fmt(cd.n.protein, 2)} g in dried cloud ear. A real portion is far smaller: four dried shiitake weigh ${fmt(four.g, 0)} g and hold ${fmt(per(sd, 'protein', four.g), 1)} g of protein, about ${fmt((per(sd, 'protein', four.g) / DV) * 100, 0)}% of the Daily Value.` },
  { q: 'How many calories are in dried mushrooms?', a: `${fmt(sd.n.kcal, 0)} per 100 g for dried shiitake and ${fmt(cd.n.kcal, 0)} for dried cloud ear in USDA data. Four dried shiitake come to ${fmt(per(sd, 'kcal', four.g), 0)} calories. Fresh shiitake has ${fmt(sf.n.kcal, 0)} per 100 g, because it is ${fmt(sf.n.water, 0)}% water.` },
  { q: 'Are dried mushrooms a good source of protein?', a: `Not per serving. The "30% protein" figures quoted for mushrooms are percentages of dry matter. By that measure fresh white mushrooms are ${fmt(dryBasis, 0)}% protein, yet a cup of them gives about 2 g. Dried mushrooms are used by the half ounce, which holds 1 to 5 g depending on the kind.` },
  { q: 'Do dried mushrooms have more nutrients than fresh?', a: `Per 100 g yes, because the water is gone. Per mushroom no. Dried shiitake has ${fmt(sd.n.potassium, 0)} mg of potassium per 100 g against ${fmt(sf.n.potassium, 0)} mg fresh, but it took roughly ${fmt((100 - DRY) / (100 - sf.n.water), 0)} times the weight of fresh mushrooms to make it.` },
  { q: 'Which dried mushroom has the most fiber?', a: `Cloud ear, by a wide margin: ${fmt(cd.n.fiber, 1)} g per 100 g in USDA data, or ${fmt(per(cd, 'fiber', cup.g), 1)} g in a ${fmt(cup.g, 0)} g cup of the dried fungus. Dried shiitake has ${fmt(sd.n.fiber, 1)} g per 100 g.` },
  { q: 'Does soaking dried mushrooms remove nutrients?', a: 'Some. A 2019 study found that compounds dissolve out of dried shiitake into the water during rinsing, soaking and cooking, and that more dissolves the longer the soak. Using the strained soaking liquid in the dish keeps them.' },
]
export const driedNutritionMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function DriedNutritionPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Dried Mushroom Nutrition', faq, dataset: { name: 'Dried mushroom nutrition by type: USDA records and water-based estimates', description: DESC, variables: ['Mushroom type', 'Measured or estimated', 'Protein per 100 g', 'Calories per 100 g', 'Fiber per 100 g', 'Water'], keywords: ['dried mushroom nutrition', 'dried mushrooms protein', 'dried shiitake nutrition', 'dried mushroom calories'], creditTo: 'https://fdc.nal.usda.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Dried mushroom nutrition calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  const rows: [Rec, string][] = [[sd, 'Shiitake, dried'], [sf, 'Shiitake, fresh'], [cd, 'Cloud ear, dried'], [cf, 'Wood ear, fresh']]
  return (
    <ToolShell slug={slug} h1={title} crumb="Dried Mushroom Nutrition" badges={['USDA Data', `${opts.length} types`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Dried shiitake has {fmt(sd.n.protein, 1)} g of protein and {fmt(sd.n.kcal, 0)} calories per 100 grams in USDA data, but four dried mushrooms weigh only {fmt(four.g, 0)} grams and give {fmt(per(sd, 'protein', four.g), 1)} g of protein and {fmt(per(sd, 'kcal', four.g), 0)} calories.</B> USDA has measured two dried mushrooms, shiitake and cloud ear. For the other kinds the calculator estimates the dried values from the fresh record and its water content, and says so.</P>
      <KcDriedCalc opts={opts} soak={SOAK} dv={DV} />
      <Takeaways>
        <li><B>Dried shiitake:</B> {fmt(sd.n.protein, 1)} g protein, {fmt(sd.n.kcal, 0)} kcal and {fmt(sd.n.fiber, 1)} g fiber per 100 g.</li>
        <li><B>Dried cloud ear:</B> {fmt(cd.n.protein, 1)} g protein and {fmt(cd.n.fiber, 1)} g fiber per 100 g.</li>
        <li><B>A real portion:</B> 4 dried shiitake ({fmt(four.g, 0)} g) give {fmt(per(sd, 'protein', four.g), 1)} g of protein.</li>
        <li><B>After soaking:</B> about 4 times the dry weight, so {fmt(sd.n.protein / SOAK, 1)} g of protein per 100 g.</li>
        <li><B>&quot;30% protein&quot;:</B> a dry-matter figure. It does not describe a serving.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="measured">Dried Against Fresh: What USDA Measured</H2>
        <P><B>USDA FoodData Central holds two dried mushroom records, and each has a fresh partner.</B> All values are per 100 grams. USDA files the fresh wood ear under its Hawaiian name, pepeao ({cf.latin}).</P>
        <Table head={['Mushroom', 'Water', 'Calories', 'Protein', 'Fiber', 'Potassium', 'Iron']}>{rows.map(([r, l]) => (<Row key={r.fdcId} mark={r.form === 'dried'}><td className={td} style={strong}><A href={fdcUrl(r.fdcId)}>{l}</A></td><td className={td}>{fmt(r.n.water, 1)}%</td><td className={td}>{fmt(r.n.kcal, 0)}</td><td className={td} style={strong}>{fmt(r.n.protein, 2)} g</td><td className={td}>{r.n.fiber == null ? 'no data' : `${fmt(r.n.fiber, 1)} g`}</td><td className={td}>{fmt(r.n.potassium, 0)} mg</td><td className={td}>{fmt(r.n.iron, 2)} mg</td></Row>))}</Table>
        <P>USDA weighs one dried shiitake at {fmt(four.g / 4, 1)} g and a cup of dried cloud ear at {fmt(cup.g, 0)} g. That cup holds {fmt(per(cd, 'fiber', cup.g), 1)} g of fiber and {fmt(per(cd, 'iron', cup.g), 1)} mg of iron.</P>
      </Section>
      <Section>
        <H2 id="estimates">Dried Mushroom Protein and Calories by Type (Estimates)</H2>
        <P><B>USDA has no dried record for these {est.length} kinds, so the values below are computed, not measured.</B> The formula: dried value = fresh value times (100 minus {fmt(DRY, 1)}) divided by (100 minus the water in the fresh mushroom). {fmt(DRY, 1)}% is the water USDA found in dried shiitake.</P>
        <Table head={['Mushroom', 'Water when fresh', 'Protein, fresh', 'Protein, dried (est.)', 'Calories, dried (est.)', 'Fiber, dried (est.)']}>{est.map((e) => (<Row key={e.t.key}><td className={td} style={strong}><A href={fdcUrl(e.f.fdcId)}>{e.t.name}</A></td><td className={td}>{fmt(e.f.n.water, 1)}%</td><td className={td}>{fmt(e.f.n.protein, 2)} g</td><td className={td} style={strong}>{fmt(e.protein, 0)} g</td><td className={td}>{fmt(e.kcal, 0)}</td><td className={td}>{e.f.n.fiber == null ? 'no data' : `${fmt(e.fiber, 0)} g`}</td></Row>))}</Table>
        <P><B>How far off can the math be? About twofold, in either direction.</B> For shiitake it predicts {fmt(predShiitake, 1)} g of protein per 100 g dried, and USDA measured {fmt(sd.n.protein, 2)} g. For cloud ear it predicts {fmt(predEar, 1)} g, and USDA measured {fmt(cd.n.protein, 2)} g. The fresh and dried samples were different mushrooms from different lots, and drying is not the only thing that differs. Treat the table as a rough guide and the two measured records as the firm numbers.</P>
      </Section>
      <Section>
        <H2 id="thirty">Are Dried Mushrooms Really 30% Protein?</H2>
        <P><B>Only on paper. The figure is a share of dry matter, and nobody eats 100 grams of dry matter.</B> Take fresh white mushrooms: {fmt(white.f.n.protein, 2)} g of protein in 100 g that is {fmt(white.f.n.water, 1)}% water. Divide the protein by the {fmt(100 - white.f.n.water, 1)} g that is not water and you get {fmt(dryBasis, 0)}%. The number is correct and says little about a meal.</P>
        <P>Dried mushrooms are used by the half ounce. At {fmt(sd.n.protein, 1)} g per 100 g, half an ounce of dried shiitake has {fmt(per(sd, 'protein', 14.17), 1)} g of protein. Even a mushroom that truly reached 30% would give {fmt(0.3 * 14.17, 1)} g in that half ounce, under a tenth of the {DV} g Daily Value. Mushrooms earn their place for flavor, fiber and minerals. For type-by-type numbers on fresh mushrooms, see the <To slug="/shiitake-mushroom-nutrition-facts">shiitake nutrition facts</To>.</P>
      </Section>
      <Section>
        <H2 id="soaked">What Happens to the Numbers After Soaking?</H2>
        <P><B>The weight goes up about fourfold and the numbers per 100 grams drop to a quarter.</B> <A href={SMALL}>Smallhold</A>, a grower, prints &quot;0.5 oz (about 2 oz after adding water)&quot; on its dried oyster mushrooms, and <A href={MEL}>Melissa&apos;s</A> counts one ounce, reconstituted, as 4 ounces of fresh. So 100 g of soaked shiitake holds about {fmt(sd.n.protein / SOAK, 1)} g of protein and {fmt(sd.n.kcal / SOAK, 0)} calories.</P>
        <P>Not everything stays in the mushroom. <A href={ZHU}>A 2019 study</A> found that compounds dissolve out of dried shiitake during rinsing, soaking and cooking, more so the longer they sit in water. Water amounts and soak times are in <To slug="/how-to-rehydrate-dried-mushrooms">how to rehydrate dried mushrooms</To>, and fresh to dried weights in the <To slug="/mushroom-conversion-calculator">conversion calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Nutrients:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>, SR Legacy records {recs.map((r) => r.fdcId).join(', ')}, read on {longDate(CHECKED)}, and the fresh records linked in the tables.</li>
          <li><B>Soaked weight:</B> <A href={SMALL}>Smallhold</A> and <A href={MEL}>Melissa&apos;s</A>. Both are sellers&apos; rules of thumb, and kinds differ. <B>Dissolving:</B> <A href={ZHU}>Zhu and others, International Journal of Medicinal Mushrooms, 2019</A> (abstract).</li>
          <li><B>Limits:</B> only shiitake and cloud ear are measured. Every other dried value is our calculation and can be off by half or double. USDA gives no fiber figure for fresh wood ear. Store packs vary with the strain, the growing method and how dry they are.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Dried wild mushrooms need the same care as fresh ones.</B> Buy them from a seller who names the species, and cook them after soaking. Drying, like cooking, does not make a poisonous species edible.</P>
    </ToolShell>
  )
}
