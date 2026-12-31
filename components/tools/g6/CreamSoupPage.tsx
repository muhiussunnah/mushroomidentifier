import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SoupPortion, { type SoupPick } from '@/components/tools/g6/SoupPortion'
import KitchenTable, { type KRow } from '@/components/tools/g6/KitchenTable'
import { fx, CAN_G, ING } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { fdcUrl } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import soups from '@/lib/data/g6-cream-soup.json'

type R = { id: number; brand: string; form: 'condensed' | 'ready'; tag: string; serv: number; pack: number | null; kcal: number; na: number; fat: number; sat: number | null; date: string }
const rows = soups.rows as unknown as R[]
const cond = rows.filter((r) => r.form === 'condensed'), ready = rows.filter((r) => r.form === 'ready')
const brands = new Set(rows.map((r) => r.brand)).size
const can = (r: R, k: 'kcal' | 'na' | 'fat' | 'sat') => ((r[k] ?? 0) * CAN_G) / 100
const median = (v: number[]) => { const a = [...v].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 }
const campbells = (tag: string) => rows.find((r) => r.brand === "Campbell's" && r.form === 'condensed' && r.tag === tag) as R
const reg = campbells(''), low = campbells('98% fat free'), hr = campbells('Healthy Request')
const kc = cond.map((r) => can(r, 'kcal')), na = cond.map((r) => can(r, 'na'))
const full = cond.filter((r) => r.fat > 2.5), light = cond.filter((r) => r.fat <= 2.5)
const label = (r: R) => `${r.brand}${r.tag ? `, ${r.tag}` : r.fat <= 2.5 && r.na <= 400 ? ', low fat and lower sodium' : r.fat <= 2.5 ? ', low fat' : r.na <= 400 ? ', lower sodium' : ', regular'}`
const cup = (r: R) => (r.kcal * 245) / 100
const milkCan = (ING.milk.kcal * 300) / 100
const CHECKED = soups.checked
const newest = [...rows].sort((a, b) => (a.date < b.date ? 1 : -1))[0], oldest = [...rows].sort((a, b) => (a.date < b.date ? -1 : 1))[0]
const DESC = `Cream of mushroom soup calories by brand: ${fx(Math.min(...kc))} to ${fx(Math.max(...kc))} in a 10.5 oz condensed can, ${fx(can(reg, 'kcal'))} in Campbell's. Sodium and fat for ${rows.length} labels, per portion.`
const faq: Faq[] = [
  { q: "How many calories are in a can of Campbell's cream of mushroom soup?", a: `About ${fx(can(reg, 'kcal'))} in the regular 10.5 oz can. The label gives ${fx((reg.kcal * reg.serv) / 100)} per half cup of condensed soup, and a can holds about two and a half of those.` },
  { q: 'How much sodium is in cream of mushroom soup?', a: `The regular Campbell's can has about ${fx(can(reg, 'na'))} mg, which is ${fx((can(reg, 'na') / 2300) * 100)}% of the 2,300 mg Daily Value. Across ${cond.length} condensed labels the middle value is ${fx(median(na))} mg per can.` },
  { q: 'Is cream of mushroom soup fattening?', a: `The regular can holds about ${fx(can(reg, 'fat'))} g of fat, mostly from vegetable oil and cream. Split over six portions of a casserole, that is about ${fx(can(reg, 'fat') / 6, 1)} g each. The 98% fat free can has about ${fx(can(low, 'fat'))} g in total.` },
  { q: 'How many calories does the soup add to a casserole?', a: `One regular can over six portions adds about ${fx(can(reg, 'kcal') / 6)} calories and ${fx(can(reg, 'na') / 6)} mg of sodium to each. The tool on this page does the sum for any brand and number of portions.` },
  { q: 'Does cream of mushroom soup contain gluten or dairy?', a: `Usually both. Of ${soups.withIngredients} ingredient lists we read, ${soups.wheat} name wheat and ${soups.milk} name milk or cream. Read the label on your can, because recipes change.` },
  { q: 'Which cream of mushroom soup has the least sodium?', a: `Among condensed cans, Campbell's unsalted at about ${fx(can(campbells('unsalted'), 'na'))} mg per can. Campbell's low sodium soup, which is ready to serve, has 13 mg per 100 g.` },
]
export const creamSoupMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CreamSoupPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Cream of Mushroom Soup Calories', faq, dataset: { name: 'Cream of mushroom soup labels: calories, sodium and fat by brand', description: DESC, variables: ['Calories per 10.5 oz can', 'Sodium per 10.5 oz can', 'Fat per 10.5 oz can', 'Label date'], keywords: ['cream of mushroom soup calories', 'cream of mushroom soup sodium'], creditTo: 'https://fdc.nal.usda.gov/' } })
  const picks: SoupPick[] = [...rows].sort((a, b) => label(a).localeCompare(label(b))).map((r) => ({ id: r.id, name: label(r), form: r.form, canG: r.form === 'condensed' ? CAN_G : r.pack && r.pack <= 520 ? r.pack : 245, kcal: r.kcal, na: r.na, fat: r.fat, sat: r.sat ?? 0 }))
  const table: KRow[] = cond.map((r) => ({ id: r.id, name: label(r), group: r.fat <= 2.5 ? 'light' : 'full', date: r.date, v: [Math.round(can(r, 'kcal')), Math.round(can(r, 'na')), Math.round(can(r, 'fat')), Math.round((r.kcal * r.serv) / 100 / 10) * 10] }))
  return (
    <ToolShell slug={slug} h1={title} crumb="Cream of Mushroom Soup Calories" badges={['Label Data', `${rows.length} labels`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A 10.5 oz can of condensed cream of mushroom soup has {fx(Math.min(...kc))} to {fx(Math.max(...kc))} calories, and Campbell&apos;s regular can has about {fx(can(reg, 'kcal'))}.</B> Sodium is the bigger number: about {fx(can(reg, 'na'))} mg in that can. We read {soups.read} labels in the USDA database and kept the newest one for each version from {brands} brands.</P>
      <Takeaways>
        <li><B>Half cup, condensed:</B> {fx((reg.kcal * reg.serv) / 100)} calories, {fx((reg.na * reg.serv) / 100)} mg sodium, {fx((reg.fat * reg.serv) / 100)} g fat (Campbell&apos;s regular).</li>
        <li><B>Full-fat cans:</B> middle value {fx(median(full.map((r) => can(r, 'kcal'))))} calories per can, from {full.length} labels.</li>
        <li><B>Low-fat cans:</B> middle value {fx(median(light.map((r) => can(r, 'kcal'))))} calories per can, from {light.length} labels.</li>
        <li><B>Low fat is not low salt:</B> Campbell&apos;s 98% fat free can still has {fx(can(low, 'na'))} mg of sodium.</li>
        <li><B>In a casserole:</B> one regular can over six portions adds about {fx(can(reg, 'kcal') / 6)} calories each.</li>
      </Takeaways>
      <Section><H2 id="calculator">Calories per Portion: Pick Your Soup</H2><SoupPortion soups={picks} start={reg.id} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brands">Condensed Cream of Mushroom Soup by Brand</H2>
        <P><B>The table counts the whole 10.5 oz can ({CAN_G} g), undiluted, so every brand is on the same footing.</B> Search for your brand or sort by sodium. &quot;Low fat&quot; means 2.5 g of fat or less per 100 g of condensed soup.</P>
        <KitchenTable rows={table} cols={[{ l: 'Calories per can' }, { l: 'Sodium per can', unit: 'mg' }, { l: 'Fat per can', unit: 'g' }, { l: 'Calories per serving' }]} groups={[{ k: 'full', l: 'Regular fat' }, { k: 'light', l: 'Low fat' }]} sortBy={1} first={15} searchLabel="Find a brand" />
      </Section>
      <Section>
        <H2 id="ready">How Many Calories Are in Ready to Serve Mushroom Soup?</H2>
        <P><B>{fx(Math.min(...ready.map(cup)))} to {fx(Math.max(...ready.map(cup)))} calories per cup across {ready.length} labels.</B> These soups already hold their water, so compare them by the cup and not by the can.</P>
        <Table head={['Soup', 'Calories per cup', 'Sodium per cup', 'Fat per cup', 'Label date']}>{[...ready].sort((a, b) => a.kcal - b.kcal).map((r) => (<Row key={r.id}><td className={td} style={strong}><A href={fdcUrl(r.id)}>{r.brand}{r.tag ? `, ${r.tag}` : ''}</A></td><td className={td}>{fx(cup(r))}</td><td className={td}>{fx((r.na * 245) / 100)} mg</td><td className={td}>{fx((r.fat * 245) / 100, 1)} g</td><td className={td}>{shortDate(r.date)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="milk">What Changes When You Mix It With Milk?</H2>
        <P><B>A can of whole milk adds about {fx(milkCan)} calories, and a can of water adds none.</B> The soup can holds about 300 ml, and USDA lists whole milk at {ING.milk.kcal} calories per 100 g. So the regular soup comes to about {fx(can(reg, 'kcal'))} calories made with water and {fx(can(reg, 'kcal') + milkCan)} made with milk, before you share it.</P>
      </Section>
      <Section>
        <H2 id="sodium">Is Cream of Mushroom Soup High in Sodium?</H2>
        <P><B>Yes, unless the can says unsalted or low sodium.</B> FDA sets the Daily Value at 2,300 mg. One regular can brings {fx((can(reg, 'na') / 2300) * 100)}% of it, and Campbell&apos;s Healthy Request can brings {fx((can(hr, 'na') / 2300) * 100)}%. To cut it further, make the sauce yourself: our <To slug="/cream-of-mushroom-soup-substitute">cream of mushroom substitute calculator</To> gives the amounts per can. For plain canned mushrooms, see <To slug="/canned-mushrooms">sodium in canned mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>, branded foods, read on {longDate(CHECKED)}. Brands submit these values themselves. Each name in the tables opens its USDA record.</li>
          <li><B>Label dates:</B> from {shortDate(oldest.date)} to {shortDate(newest.date)}. Old labels may not match the can on the shelf today, so check yours.</li>
          <li><B>Method:</B> USDA lists values per 100 g. We multiplied by {CAN_G} g for a 10.5 oz can. Some brands declare 100 ml, which we treated as 100 g. Rounding on labels can move a can total by about 5%.</li>
          <li><B>Left out:</B> dry mixes, mushroom soups with chicken or beef, and soups built on another recipe, such as Hungarian mushroom.</li>
          <li><B>Daily Value:</B> <A href="https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet">FDA, Sodium in Your Diet</A>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
