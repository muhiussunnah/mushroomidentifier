import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import PlantCheck from './PlantCheck'
import { saltAfter } from './salt'
import To from './To'
import { C, SRC } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const veg = C.plants.filter((x) => x.k !== 'ornamental' && x.r !== 'acid')
const measured = veg.filter((x) => x.t != null).sort((a, b) => (b.t as number) - (a.t as number))
const tough = measured.slice(0, 5); const weak = measured.filter((x) => (x.t as number) <= 1.2)
const f1 = (n: number) => n.toFixed(1)
const DESC = `Mushroom compost for a vegetable garden: check ${C.plants.length} plants against the salt and pH of the compost, see which crops do well, which to avoid (beans, carrots, blueberries) and how much to add.`
const faq: Faq[] = [
  { q: 'Is mushroom compost good for tomatoes?', a: 'Yes, once it is mixed in and watered. Tomatoes keep full yield up to a soil salt level of 2.5 dS/m, which half an inch dug 8 inches deep stays close to. It also adds calcium. Do not plant tomato seedlings straight into fresh compost.' },
  { q: 'What vegetables do not like mushroom compost?', a: `${weak.filter((x) => x.k === 'vegetable').map((x) => x.n).join(', ')} are the most salt-sensitive vegetables in the FAO tables. Potatoes are a different case: they like more acid soil than this compost gives.` },
  { q: 'How much mushroom compost should I add to a vegetable garden?', a: 'A quarter inch to 1 inch a year on an existing bed, worked 8 to 12 inches deep, is the Oregon State University range for compost. With fresh mushroom compost stay at half an inch until you know its salt level.' },
  { q: 'Can I plant seeds in mushroom compost?', a: 'Not straight into it. Seeds are the stage most easily hurt by salt. Spread the compost in fall, or dig it in and water deeply, then sow a few weeks later.' },
  { q: 'Is mushroom compost good for strawberries?', a: 'Be careful. Strawberries lose about a third of their yield for each extra dS/m of soil salt above 1.0, the steepest drop in the table. Use a thin layer of aged compost or choose leaf mold.' },
  { q: 'Can I use mushroom compost in raised beds and pots?', a: 'In a raised bed, keep it to about a tenth of the mix. In pots, skip it: there is little soil to dilute the salt, and the Royal Horticultural Society advises against it in potting mixes.' },
]
export const compostPlantsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostPlantsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C.checked, crumb: 'Mushroom Compost for Vegetables', faq, dataset: { name: 'Salt and pH limits of garden plants for mushroom compost', description: DESC, variables: ['Soil salinity threshold', 'Yield loss per dS/m', 'Preferred soil pH'], keywords: ['mushroom compost for vegetable garden', 'plants that do not like mushroom compost'], creditTo: SRC.fao } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost for Vegetables" badges={['Plant Checker', `${C.plants.length} plants`]} updated={shortDate(C.checked)} schema={schema}>
      <P><B>Mushroom compost suits most vegetables if you dig in half an inch to an inch and water it before planting. It is a poor choice for seeds, beans, carrots, onions, strawberries and anything that wants acid soil.</B> The reason is salt. Check your plant here.</P>
      <PlantCheck plants={C.plants} />
      <Takeaways>
        <li><B>Do best:</B> {tough.map((x) => x.n.toLowerCase()).join(', ')}.</li>
        <li><B>Most easily hurt:</B> {weak.map((x) => x.n.toLowerCase()).join(', ')}.</li>
        <li><B>Skip it:</B> blueberry, azalea, rhododendron and camellia, which need acid soil.</li>
        <li><B>Safe start:</B> half an inch a year, dug 8 inches deep.</li>
        <li><B>Fix for salt:</B> 6 inches of water through the soil removes about half.</li>
      </Takeaways>
      <Section>
        <H2 id="table">Which Vegetables Can Take Mushroom Compost?</H2>
        <P><B>The limit is the soil salt level where yield starts to fall.</B> Higher is tougher. The last column shows how fast yield drops after that.</P>
        <Table head={['Crop', 'Salt limit (dS/m)', 'Yield lost per extra dS/m', 'Likes soil pH', '1 inch, dug in, no watering']}>{measured.map((x) => { const s = saltAfter(1, 8); const t = x.t as number; const acid = x.ph != null && x.ph[1] <= 6; return (<Row key={x.n}><td className={td} style={strong}>{x.n}</td><td className={td}>{f1(t)}</td><td className={td}>{x.sl}%</td><td className={td}>{x.ph ? `${f1(x.ph[0])} to ${f1(x.ph[1])}` : 'Not listed'}</td><td className={td}>{acid ? 'Wrong pH' : s <= t ? 'Fine' : s <= t + 2 ? 'Water first' : 'Too much'}</td></Row>) })}</Table>
        <P>{veg.filter((x) => x.t == null).map((x) => x.n).join(', ')} have a rating but no measured limit in the source, so the checker uses the middle of their group.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="layer">How Much Salt Does Each Layer Add?</H2>
        <P>Our estimate starts with soil at 1 dS/m and fresh compost at 11.9, dug 8 inches deep. It follows a Penn State mixing test, where a quarter compost by volume gave more than half of the salt rise.</P>
        <Table head={['Layer', 'Right after mixing', 'After 6 inches of water', 'After 12 inches of water']}>{[[0.25, '1/4 inch'], [0.5, '1/2 inch'], [1, '1 inch'], [2, '2 inches'], [3, '3 inches']].map(([d, l]) => { const s = saltAfter(d as number, 8); return (<Row key={l as string}><td className={td} style={strong}>{l}</td><td className={td}>{f1(s)} dS/m</td><td className={td}>{f1(1 + (s - 1) * 0.5)} dS/m</td><td className={td}>{f1(1 + (s - 1) * 0.2)} dS/m</td></Row>) })}</Table>
        <P>That is why extension guides allow 3 to 4 inches of ordinary compost on a new bed, while the same depth of fresh mushroom compost can stall seedlings.</P>
      </Section>
      <Section>
        <H2 id="how">How to Use It in a Vegetable Bed</H2>
        <Bullets>
          <li><B>Fall is easiest.</B> Spread it after the last harvest and let winter rain wash the salts down.</li>
          <li><B>In spring,</B> dig it in 8 to 12 inches deep two or three weeks before planting, and water deeply.</li>
          <li><B>Plant tough crops first.</B> Zucchini, beets and asparagus handle a fresh bed. Follow with beans and carrots the next year.</li>
          <li><B>Mulch with a gap.</B> Keep it an inch or two off the stems.</li>
          <li><B>Do not repeat blindly.</B> Phosphate stays in the soil. Test every few years.</li>
        </Bullets>
        <P>For yards, bags and cost, use the <To slug="/mushroom-compost">mushroom compost calculator</To>. For grass, see <To slug="/mushroom-compost-for-lawns">mushroom compost for lawns</To>.</P>
      </Section>
      <Section>
        <H2 id="method">How Reliable Is This?</H2>
        <Bullets>
          <li><B>Salt limits:</B> <A href={SRC.fao}>FAO Irrigation and Drainage Paper 61</A>, from US Salinity Laboratory data. They cover plants from late seedling to harvest, not sprouting.</li>
          <li><B>pH:</B> <A href={SRC.tn}>University of Tennessee</A>, <A href={SRC.clemson}>Clemson</A> and the <A href="https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/GHGS-18.pdf">University of Hawaii</A>.</li>
          <li><B>Mixing test:</B> <A href={SRC.turf}>Aamlid and Landschoot, Penn State</A>. It is one test on one soil, so read our numbers as a guide.</li>
          <li><B>Experts differ:</B> the <A href={SRC.penn}>Penn State analysis</A> calls the average salt level too low to hold plants back. The same FAO table says plants stand about 2 dS/m more where gypsum is present, and this compost contains gypsum. The checker allows for that.</li>
          <li><B>Checked:</B> {longDate(C.checked)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Do Not Harvest the Mushrooms</H2><P>Mushrooms that appear between the vegetables are wild ones, not a bonus crop. Look them up with the <A href="/">free mushroom identifier</A>, pull them if children or pets use the garden, and wash vegetables that touched them.</P></Section>
    </ToolShell>
  )
}
