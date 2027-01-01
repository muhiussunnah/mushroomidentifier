import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlColorCheck from './GlColorCheck'
import To from '@/components/tools/g5/To'
import { LOOKS, M_READ, M_SRC } from './GlColorData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const n = LOOKS.length
const NS = 'https://northspore.com/blogs/the-black-trumpet/martha-tent-aka-martha-tek-or-martha-technique-step-by-step-tutorial'
const DESC = `Mycelium or mold? Check ${n} looks by color: green powder, gray wisps, black pin heads, orange, yellow drops, brown spots and more, with the likely cause and source.`
const COLOR: Record<string, string> = { High: 'var(--accent)', Medium: '#8a5a00', Low: '#b42318' }
const faq: Faq[] = [
  { q: 'What does healthy mycelium look like?', a: 'White, and either cottony or in fine cords. It grows all through the substrate at a steady pace. One kit maker describes it to customers as the soft white substance on the block. Any other color, powder, slime or a sour smell is a reason to look closer.' },
  { q: 'What color is mold on mycelium?', a: 'Most often green, from Trichoderma, which starts out white. Other molds show as gray wisps, tiny black pin heads, or pink to bright orange powder. Bacteria are not a color but a texture and a smell: wet, slimy and sour.' },
  { q: 'What are brown spots on mycelium?', a: 'It depends on where they are. A brown skin on a shiitake block is the brown film that shiitake forms before it fruits. Brown, wet spots on the mushrooms themselves usually mean bacterial blotch from water sitting on the caps. Brown marks where you pressed are bruises.' },
  { q: 'Why are there yellow drops on my mycelium?', a: 'Clear yellow or amber drops are exudate, a liquid the mycelium gives off as it grows. One kit maker calls it normal and harmless. Dry yellow spots or yellow powder are a different thing and can be mold.' },
  { q: 'Is bruised mycelium still good?', a: 'A bruise is a color change in the fungus itself, not a contaminant. In button mushrooms it is caused by enzymes that darken the damaged tissue. Watch the mark for a day or two: a bruise stays flat and does not spread, while mold widens and turns fuzzy or powdery.' },
  { q: 'Is white fuzz on mushroom stems mold?', a: 'Usually not. The spawn maker North Spore lists fuzzy stems as a sign of too much moisture or carbon dioxide. Mold is more likely if the fuzz is gray, spreads more than a centimeter a day, or the mushrooms under it turn soft and brown.' },
  { q: 'Should I throw away a contaminated bag?', a: 'The University of Florida advises removing and discarding contaminated bags, above all heavily contaminated ones. It adds that a partly contaminated bag may still give at least one flush of oyster mushrooms. Never use contaminated grain as spawn.' },
]
export const myceliumOrMoldMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MyceliumOrMoldPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: M_READ, crumb: 'Mycelium or Mold', faq, dataset: { name: 'Mushroom contamination by color and look', description: `${n} looks a grower may see on mycelium or mushrooms, with the most likely cause, how far looks alone can be trusted, the first step and the source.`, variables: ['Look', 'Likely cause', 'Confidence from looks', 'First step', 'Source'], keywords: ['mycelium or mold', 'brown spots on mycelium', 'yellow spots on mycelium', 'bruised mycelium', 'mushroom contamination'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mycelium or mold checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mycelium or Mold" badges={['Contamination Checker', `${n} looks`]} updated={shortDate(M_READ)} schema={schema}>
      <P><B>Mushroom mycelium is white. Green, black, pink or orange growth is mold, and a wet, slimy patch with a sour smell is bacteria.</B> The hard cases are white or gray fuzz, yellow drops and brown marks, because some of them are normal. Pick what you see.</P>
      <GlColorCheck />
      <Takeaways>
        <li><B>Green:</B> mold. Trichoderma starts white and turns dark green within 3 to 5 days.</li>
        <li><B>Gray wisps:</B> cobweb mold grows at least 1 to 2 cm a day.</li>
        <li><B>Orange:</B> orange bread mold can grow and make spores within 8 to 12 hours.</li>
        <li><B>Yellow drops:</B> exudate from the mycelium. Normal, says one kit maker.</li>
        <li><B>Sour and slimy:</B> bacteria. Soaking grain 12 to 24 hours before sterilizing helps prevent it.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Contamination Color Chart</H2>
        <P><B>{LOOKS.filter((l) => l.tone === 'bad').length} of these {n} looks are clear contamination and {LOOKS.filter((l) => l.tone === 'ok').length} are normal.</B> The rest need a closer look or a day of watching. The third column is our own rating of how much the look alone tells you.</P>
        <Table head={['What you see', 'Most likely', 'How sure', 'First step', 'Source']}>{LOOKS.map((l) => (<Row key={l.k}><td className={td} style={{ ...strong, minWidth: 150 }}>{l.see}</td><td className={td} style={{ minWidth: 150 }}>{l.to ? <To slug={l.to}>{l.cause}</To> : l.cause}</td><td className={td} style={{ color: COLOR[l.sure], fontWeight: 700 }}>{l.sure}</td><td className={td} style={{ minWidth: 170 }}>{l.act[0]}</td><td className={td}>{l.u ? <A href={l.u}>{l.who}</A> : l.who}</td></Row>))}</Table>
        <P>Two of these have their own step-by-step pages: <To slug="/trichoderma">trichoderma, the green mold</To>, and <To slug="/cobweb-mold">cobweb mold</To>.</P>
      </Section>
      <Section>
        <H2 id="brown">What Are Brown Spots on Mycelium?</H2>
        <P><B>On a shiitake block they are normal. On mushroom caps they usually mean too much water.</B> Shiitake mycelium builds a brown, melanin-like skin when it matures, which <A href={M_SRC.film}>researchers call the brown film</A> and <A href={M_SRC.film2}>describe as crucial</A> for the start of fruiting.</P>
        <P>Brown, wet spots on the mushrooms are another matter. Water that stays on the caps lets Pseudomonas bacteria multiply, and their enzymes break down the surface. That is bacterial blotch. Spores from cobweb mold or green mold can also leave brown spots on caps, and a <A href={M_SRC.hdc}>UK factsheet</A> notes that the two cannot be told apart without a lab.</P>
      </Section>
      <Section>
        <H2 id="yellow">Why Is My Mycelium Making Yellow Liquid?</H2>
        <P><B>Clear yellow drops are exudate, a byproduct of growth.</B> The kit maker <A href={M_SRC.far}>Far West Fungi</A> tells customers the yellow juice on a block is normal and harmless. We found no extension source that explains why blocks make more of it at some times than at others, so we will not guess.</P>
        <P>Do not confuse drops with spots. The <A href={M_SRC.uf}>University of Florida</A> tells growers to check bags for blue, green, black or yellow spots as signs of unwanted fungi or bacteria.</P>
      </Section>
      <Section>
        <H2 id="bruise">Is It Bruising or Mold?</H2>
        <P><B>A bruise sits where the tissue was pressed, stays flat and does not spread. Mold grows.</B> In button mushrooms the chemistry is known: damage lets enzymes oxidize phenols to quinones, which then form dark melanin, as <A href={M_SRC.bruise}>a 2013 study of bruising</A> explains. Brown strains were less sensitive than white ones.</P>
        <P>Color can also be the variety. Oyster mushrooms come in gray, blue, pink and yellow. If you are unsure, give it 24 to 48 hours and look for fuzz or powder. Our guide to <A href="/mushroom-color-changes-and-bruising-explained">mushroom color changes and bruising</A> covers wild species.</P>
      </Section>
      <Section>
        <H2 id="toss">Which Signs Mean Throw It Out?</H2>
        <Bullets>
          <li><B>Green, black or orange powder</B> anywhere on grain spawn.</li>
          <li><B>Slime with a sour smell.</B></li>
          <li><B>Orange lumps:</B> bag the block before you move it.</li>
          <li><B>A web that grows more than 1 cm a day</B> and comes back after you treat it.</li>
          <li><B>Green over much of a block.</B> A small green patch on a fruiting oyster bag may still allow one flush.</li>
        </Bullets>
        <P>Keep, and adjust the air: overlay, fuzzy stems, yellow drops and the brown skin of shiitake. The <To slug="/martha-tent">Martha tent calculator</To> works out fresh air and humidity, and the <To slug="/mushroom-growing-temperature-chart">growing temperature chart</To> gives the range for each mushroom.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Molds and bacteria:</B> <A href={M_SRC.gro}>GroCycle</A>, <A href={M_SRC.uf}>University of Florida SS662</A>, <A href={M_SRC.pv}>PlantVillage</A>, <A href={M_SRC.ahdb}>AHDB</A>, <A href={M_SRC.teagasc}>Teagasc</A>, and <A href={M_SRC.tolaas}>a 2019 review of bacterial blotch</A> (summary only).</li>
          <li><B>Normal looks:</B> <A href={M_SRC.far}>Far West Fungi</A> on exudate, <A href={M_SRC.film}>Fungal Biology, 2020</A> on brown film (summary only), <A href={M_SRC.bruise}>PLoS ONE, 2013</A> on bruising, <A href={NS}>North Spore</A> on fuzzy stems.</li>
          <li><B>Overlay:</B> the American Mushroom Institute definition as quoted on the blog of the grow supplier Out-Grow. We could not open the institute&apos;s own page.</li>
          <li><B>Limits:</B> several lines rest on grower guides, not on trials. The bruising study is about button mushrooms only. The &quot;how sure&quot; ratings are ours. Read {longDate(M_READ)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Do not sniff a moldy jar up close or open it indoors.</B> Take it outside first. What white threads are and how fast they should grow is explained under <To slug="/mycelium">mycelium</To>. For mold on mushrooms from the store, see <To slug="/moldy-mushrooms">moldy mushrooms</To>. If a mushroom you did not plant comes up in a bag or bed, get a first name from the <A href="/">free mushroom identifier</A> and do not eat it.</P>
    </ToolShell>
  )
}
