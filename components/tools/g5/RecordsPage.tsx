import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import ScaleView, { type Single, type Whole } from './ScaleView'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2026-12-25'; const checked = longDate(CHECKED)
const G = 'https://www.guinnessworldrecords.com/world-records/'
const singles: Single[] = [
  { id: 'hainan', label: 'Phellinus ellipsoideus, China: longest single mushroom', w: 427, h: 33, shape: 'bar', dims: '35 ft 7 in long, 2 ft 9 in deep', weight: 'Estimated at 880 to 1,100 pounds', line: 'A bracket found in 2010 under a fallen tree on Hainan Island. It was only about 2 inches thick.' },
  { id: 'proto', label: 'Prototaxites: tallest fungus ever (fossil)', w: 39, h: 315, shape: 'column', dims: 'Up to 26 ft tall, 3 ft 3 in wide', weight: '', line: 'It died out about 350 million years ago, and scientists still argue about whether it was a fungus.' },
  { id: 'kew', label: 'Rigidoporus ulmarius, Kew Gardens: old record holder', w: 64, h: 55, shape: 'bracket', dims: '5 ft 4 in by 4 ft 7 in', weight: '', line: 'It grew on a dead elm in London and reached its peak in 1995.' },
  { id: 'bridge', label: 'Noble polypore, Pacific Northwest: largest US conk', w: 40, h: 30, shape: 'bracket', dims: '40 in by 30 in', weight: 'Up to about 290 to 300 pounds', line: 'Bridgeoporus nobilissimus, a rare bracket on old noble firs. Sources give slightly different weights.' },
  { id: 'puff', label: 'Giant puffball, Montreal: largest edible fungus', w: 33, h: 33, shape: 'ball', dims: '8 ft 8 in around, about 33 in across', weight: '48.5 pounds', line: 'Calvatia gigantea, found in 1987. The width is worked out from the distance around it.' },
  { id: 'termito', label: 'Termitomyces titanicus, Africa: widest edible cap', w: 39, h: 24, shape: 'cap', dims: 'Cap up to 39 in across', weight: '', line: 'It grows out of termite nests in West and Central Africa. The stem height in the drawing is a guess.' },
  { id: 'trumpet', label: 'King trumpet, Japan: longest edible mushroom', w: 7, h: 23.2, shape: 'cap', dims: '23.2 in long', weight: '7.9 pounds', line: 'Grown on a farm in Nagano and measured in 2014. The width in the drawing is a guess.' },
  { id: 'morel', label: 'Morel, Iowa: very large find', w: 4.5, h: 15, shape: 'column', dims: '15 in tall, 14 in around', weight: '1.5 pounds', line: 'Found in 2016. There is no official morel record, and this is the largest the Iowa DNR said it had seen.' },
]
const wholes: Whole[] = [
  { id: 'or', label: 'Humongous Fungus, Oregon', acres: 2385, line: 'Its weight is estimated at 7,500 to 35,000 tons.' },
  { id: 'wa', label: 'Mount Adams fungus, Washington', acres: 1500, line: 'Reported in 1992 and the record holder before Oregon.' },
  { id: 'mi', label: 'Crystal Falls fungus, Michigan', acres: 185, line: 'First measured at 37 acres in 1992, then about five times larger in 2018.' },
  { id: 'ch', label: 'Swiss National Park fungus', acres: 86, line: 'Announced in 2004 as the largest known in Switzerland.' },
]
const rows: { r: string; s: string; w: string; size: string; year: string; src: string; u: string; ok: boolean }[] = [
  { r: 'Largest by area', s: 'Armillaria ostoyae', w: 'Malheur National Forest, Oregon', size: '2,385 acres', year: 'Living', src: 'Guinness', u: `${G}66481-largest-fungi`, ok: true },
  { r: 'Longest single mushroom', s: 'Phellinus ellipsoideus', w: 'Hainan, China', size: '35 ft 7 in', year: '2010', src: 'Guinness', u: `${G}760561-largest-fungal-basidiocarp`, ok: true },
  { r: 'Heaviest edible', s: 'Laetiporus sulphureus (chicken of the woods)', w: 'New Forest, England', size: '100 lb', year: '1990', src: 'Guinness', u: `${G}66485-heaviest-edible-fungi`, ok: true },
  { r: 'Largest edible puffball', s: 'Calvatia gigantea', w: 'Montreal, Canada', size: '48.5 lb, 8 ft 8 in around', year: '1987', src: 'Guinness', u: `${G}66483-largest-edible-fungi`, ok: true },
  { r: 'Longest edible (farmed)', s: 'Pleurotus eryngii (king trumpet)', w: 'Nagano, Japan', size: '23.2 in, 7.9 lb', year: '2014', src: 'Guinness', u: `${G}97463-longest-edible-mushroom`, ok: true },
  { r: 'Tallest ever (fossil)', s: 'Prototaxites', w: 'First found in Quebec', size: 'Up to 26 ft', year: 'Fossil', src: 'Guinness', u: `${G}450759-tallest-fungus`, ok: true },
  { r: 'Heavier puffball in the news', s: 'Species not given', w: 'Fernie, Canada', size: '57.4 lb', year: '2012', src: 'The World', u: 'https://www.pri.org/stories/2012-07-11/man-finds-57-pound-mushroom', ok: false },
  { r: 'Big chicken of the woods', s: 'Laetiporus sulphureus', w: 'Maysville, Missouri', size: '56 lb', year: '2005', src: 'Associated Press', u: 'https://www2.ljworld.com/news/2005/oct/28/man_finds_56pound_mushroom_missouri/', ok: false },
  { r: 'Big porcini', s: 'Boletus, species not given', w: 'Utah', size: '5.5 lb, 15 in tall', year: '2017', src: 'Atlas Obscura', u: 'https://www.atlasobscura.com/articles/large-mushroom-utah', ok: false },
  { r: 'Big morel', s: 'Morchella, species not given', w: 'Iowa', size: '15 in tall, 1.5 lb', year: '2016', src: 'MeatEater', u: 'https://themeateater.com/cook/foraging/10-of-the-biggest-morel-mushrooms-ever-found', ok: false },
]
const DESC = `The largest mushroom in the world drawn to scale: a 2,385 acre honey fungus in Oregon, a 35 foot bracket in China and the biggest edible finds, next to a person and a football field.`
const faq: Faq[] = [
  { q: 'What is the largest mushroom in the world?', a: 'By area it is a honey fungus (Armillaria ostoyae) in the Malheur National Forest in Oregon. It covers 2,385 acres, nearly all of it underground. The largest single mushroom ever measured was a bracket fungus 35 feet 7 inches long, found on Hainan Island in China in 2010.' },
  { q: 'Can you see the Humongous Fungus?', a: 'Only in parts. The body is a web of threads under the bark and in the soil. In fall it sends up ordinary honey mushrooms a few inches wide. The clearest sign the rest of the year is a patch of dead and dying conifers.' },
  { q: 'How old is the largest fungus?', a: 'Guinness gives at least 2,400 years and possibly 8,650. A forest researcher quoted by Oregon Public Broadcasting gives 2,000 to 8,000. The age is worked out from how fast the fungus spreads, so the range is wide.' },
  { q: 'Is it the largest living thing on Earth?', a: 'It is often called that, but a seagrass meadow in Shark Bay, Australia, reported in 2022 as one single plant, covers about 77 square miles. That is roughly 49,000 acres, some 20 times the area of the Oregon fungus.' },
  { q: 'What is the largest edible mushroom?', a: 'Guinness lists a 100 pound chicken of the woods from England (1990) as the heaviest. The widest cap belongs to Termitomyces titanicus in Africa, which can reach about 39 inches.' },
  { q: 'What is the biggest mushroom ever found in the United States?', a: 'By area, the Oregon honey fungus. As one mushroom, the noble polypore of the Pacific Northwest: the largest conk on record there measured about 40 by 30 inches, and weights near 290 to 300 pounds are reported for the species.' },
]
export const recordsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RecordsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Largest Mushroom in the World', faq, dataset: { name: 'Record-size mushrooms and fungi', description: DESC, variables: ['Species', 'Place', 'Size', 'Weight', 'Year', 'Source'], keywords: ['largest mushroom in the world', 'humongous fungus', 'biggest mushroom'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Largest Mushroom in the World" badges={['Drawn to Scale', '10 records']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>The largest mushroom in the world is a honey fungus in Oregon that covers 2,385 acres, about 1,800 football fields.</B> Almost all of it is underground. The largest single mushroom was a 35 foot bracket in China. Pick a record below to see it next to a person or a park.</P>
      <ScaleView singles={singles} wholes={wholes} />
      <Takeaways>
        <li><B>Largest living fungus:</B> <i>Armillaria ostoyae</i>, Malheur National Forest, Oregon.</li>
        <li><B>Largest single mushroom:</B> <i>Phellinus ellipsoideus</i>, 35 feet 7 inches, Hainan, China.</li>
        <li><B>Heaviest edible one:</B> a 100 pound chicken of the woods in England.</li>
        <li><B>Not the largest organism any more:</B> an <A href="https://doi.org/10.1098/rspb.2022.0538">Australian seagrass</A> covers about 20 times more ground.</li>
      </Takeaways>
      <Section>
        <H2 id="records">World Record Mushrooms, Side by Side</H2>
        <P><B>The first six are listed by Guinness World Records. The last four are news reports nobody ratified.</B></P>
        <Table head={['Record', 'Species', 'Where', 'Size', 'Year', 'Source']}>{rows.map((x) => (<Row key={x.r}><td className={td} style={strong}>{x.r}</td><td className={td}>{x.s}</td><td className={td}>{x.w}</td><td className={td}>{x.size}</td><td className={td}>{x.year}</td><td className={td}><A href={x.u}>{x.src}</A>{x.ok ? '' : ' (not official)'}</td></Row>))}</Table>
        <P>Notice the odd one out: a 57.4 pound puffball weighed at home in Canada in 2012 is heavier than the Guinness puffball. It was never ratified, so the 1987 one still holds the title.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="oregon">What Is the Humongous Fungus in Oregon?</H2>
        <P><B>One genetic individual that kills trees as it spreads.</B> Black cords, thin as a shoelace, run through the soil from root to root. Foresters noticed rings of dead conifers, tested samples from across the area and found the same individual in all of them.</P>
        <P>The <A href="https://www.oregonencyclopedia.org/articles/humongous-fungus-armillaria-ostoyae/">Oregon Encyclopedia</A> says it was first thought to cover 400 acres. Weight estimates run from 7,500 to 35,000 tons. That spread shows how much is guesswork, because nobody can weigh something spread through three square miles of soil and wood.</P>
        <P>The mushrooms it sends up are ordinary <A href="/honey-mushroom-identification-guide">honey mushrooms</A>. You could have a small relative of it in your own yard.</P>
      </Section>
      <Section>
        <H2 id="giants">Other Giant Fungi, by Area</H2>
        <Table head={['Fungus', 'Acres', 'Football fields', 'Compared with Oregon']}>{wholes.map((x) => (<Row key={x.id}><td className={td} style={strong}>{x.label}</td><td className={td}>{x.acres.toLocaleString('en-US')}</td><td className={td}>{Math.round(x.acres / (57600 / 43560)).toLocaleString('en-US')}</td><td className={td}>{Math.round((x.acres / 2385) * 100)}%</td></Row>))}</Table>
        <P>The Michigan one was the first to make headlines. In 1992 it was put at 37 acres and 1,500 years. When scientists sampled it again, the <A href="https://datadryad.org/dataset/doi:10.5061/dryad.dv03078">2018 study data</A> gave about 75 hectares (185 acres) and at least 2,500 years.</P>
      </Section>
      <Section>
        <H2 id="backyard">What Is the Biggest Mushroom You Could Find?</H2>
        <Bullets>
          <li><B><A href="/puffball-mushroom">Giant puffball</A>:</B> late summer and fall, in lawns and pastures. The size of a soccer ball is normal.</li>
          <li><B>Chicken of the woods:</B> on oak and other hardwoods. Big old clusters can weigh as much as a child.</li>
          <li><B>Hen of the woods:</B> at the foot of oaks in fall, often as wide as a dinner plate and sometimes far wider.</li>
          <li><B><A href="/black-staining-polypore">Black-staining polypore</A>:</B> a huge rosette on stumps and roots in summer.</li>
        </Bullets>
        <P>Found a monster? Photograph it with a ruler, note the weight and leave it if you are not sure what it is.</P>
      </Section>
      <Section>
        <H2 id="method">Where Do These Numbers Come From?</H2>
        <Bullets>
          <li><B>Read on {checked}:</B> each record on the linked page. We kept official records and news claims apart.</li>
          <li><B>Our own math:</B> football fields (1.32 acres with end zones), miles on a side, and the puffball&apos;s width from its circumference.</li>
          <li><B>Sources disagree</B> on the age and weight of the Oregon fungus and on the largest noble polypore. We show the range.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Final Safety Reminder</H2><P>Size says nothing about safety. A young deadly amanita can look like a small puffball, so cut every puffball in half and check that it is solid white. Start with the <A href="/">free mushroom identifier</A>, then ask an expert before you eat any wild mushroom.</P></Section>
    </ToolShell>
  )
}
