import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlTrichCheck from './GlTrichCheck'
import To from '@/components/tools/g5/To'
import { CONDITIONS, HOSTS, STAGES, T_READ, T_SRC } from './GlTrichData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const DESC = 'Trichoderma is the green mold of mushroom growing. It starts white and turns dark green within 3 to 5 days. Check your bag or jar by color, day and smell.'
const LOSS: [string, string, string, string][] = [
  ['Button mushroom outbreaks', '60 to 100% of the yield', '2023 review', T_SRC.review],
  ['North American epidemic of the early 1990s', 'More than 30 million US dollars', '2023 review', T_SRC.review],
  ['Button mushroom beds in Hungary, December 2015', 'Nearly 100% in infected beds', '2021 review', T_SRC.gea],
  ['Oyster mushrooms in Sri Lanka', '20% of production', '2023 review', T_SRC.review],
  ['One small infection mixed through a tunnel of compost', 'Yield down 80 to 100%', 'Teagasc trials', T_SRC.teagasc],
]
const faq: Faq[] = [
  { q: 'What is trichoderma?', a: 'Trichoderma is a genus of fast-growing molds found in nearly all soils. In mushroom growing it is the cause of green mold, which competes with and attacks mushroom mycelium. Other strains of the same genus are sold to gardeners to protect plant roots.' },
  { q: 'What does trichoderma look like?', a: 'It starts as white mycelium that looks like the mushroom’s own. Then it makes spores. In tests by the Irish farm agency Teagasc, the spores stayed white for a day or so, and the patches turned dark green within 3 to 5 days.' },
  { q: 'Can I save a bag with trichoderma?', a: 'Sometimes one harvest, rarely the bag. The University of Florida says heavily contaminated bags are best discarded, while a partly contaminated oyster bag may still give at least one flush. Move it away from clean bags first.' },
  { q: 'What does trichoderma smell like?', a: 'Some strains smell sweet, like coconut. A compound called 6-pentyl-alpha-pyrone was first found as the source of that odor in certain Trichoderma strains, and not every strain makes it. Teagasc adds that a distinct smell is often noticed as green mold develops, without describing it.' },
  { q: 'What causes trichoderma in mushroom bags?', a: 'Spores that ride in on dust, tools, hands, flies and mites, or that survive in poorly treated substrate. Warmth helps it: the species that attack oyster mushrooms grew fastest at 25 to 30°C in the lab and little or not at all at 10°C.' },
  { q: 'Is trichoderma viride harmful to mushrooms?', a: 'It can be. Trichoderma viride was one of six species found in green mold on shiitake substrate in a Chinese survey. The same name appears on lists of Trichoderma used to protect plants, so whether it helps or harms depends on where it grows.' },
  { q: 'Is trichoderma dangerous to people?', a: 'The sources we read are about crops, not health, so we cannot give a medical answer. Like any mold it releases spores, so move a moldy bag outdoors before you open it, and ask a doctor if you have asthma, allergies or a weak immune system.' },
]
export const trichodermaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TrichodermaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: T_READ, crumb: 'Trichoderma', faq, dataset: { name: 'Trichoderma green mold: stages, growth conditions and hosts', description: 'How green mold looks day by day, the temperature and pH ranges measured for the species that attack oyster mushrooms, and which Trichoderma species were found on which cultivated mushroom.', variables: ['Stage', 'Look', 'Temperature range', 'pH', 'Host mushroom', 'Species', 'Source'], keywords: ['trichoderma', 'green mold', 'trichoderma viride', 'trichoderma mushroom contamination'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Trichoderma green mold checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Trichoderma" badges={['Contamination Checker', 'Lab and extension sources']} updated={shortDate(T_READ)} schema={schema}>
      <P><B>Trichoderma is the fast mold behind green mold in mushroom growing: it begins as white mycelium, then turns dark green within 3 to 5 days once it makes spores.</B> The same genus lives in nearly all soils, and some strains are sold to gardeners as root protection. Tell the checker what you see in your bag, jar or bed.</P>
      <GlTrichCheck />
      <Takeaways>
        <li><B>White first:</B> the early stage cannot be told from mushroom mycelium by eye.</li>
        <li><B>Green within 3 to 5 days:</B> the spores stay white for a day or so, then darken.</li>
        <li><B>It likes warmth:</B> fastest at 25 to 30°C (77 to 86°F), little or no growth at 10°C (50°F).</li>
        <li><B>It likes acid:</B> best at pH 5 to 7, while oyster mycelium prefers pH 8 to 9.</li>
        <li><B>Losses:</B> 60 to 100% of the yield in button mushroom outbreaks.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="stages">What Does Trichoderma Look Like, Day by Day?</H2>
        <P><B>White, then white spores, then dark green within 3 to 5 days.</B> The timing comes from tests on button mushroom compost. A block kept in the dark can take longer to color, because light often sets off the spores.</P>
        <Table head={['When', 'What you see', 'What it tells you', 'Source']}>{STAGES.map((r) => (<Row key={r.when + r.look}><td className={td} style={{ ...strong, whiteSpace: 'nowrap' }}>{r.when}</td><td className={td} style={{ minWidth: 180 }}>{r.look}</td><td className={td} style={{ minWidth: 160 }}>{r.tell}</td><td className={td}><A href={r.u}>{r.who}</A></td></Row>))}</Table>
        <P>Green is not proof of Trichoderma. Penn State&apos;s <A href={T_SRC.pv}>PlantVillage</A> lists Penicillium and Aspergillus under green mold too. The <To slug="/mycelium-or-mold">mycelium or mold checker</To> covers the other colors.</P>
      </Section>
      <Section>
        <H2 id="why">Why Does Green Mold Win So Often?</H2>
        <P><B>It grows faster than the mushroom at room temperature and prefers the acid conditions the mushroom itself creates.</B> In one Italian study the mold always outgrew the oyster isolates, and it was at its best at 25°C (77°F), three degrees below the oyster optimum.</P>
        <Table head={['Measured', 'Green mold', 'Oyster mushroom', 'Source']}>{CONDITIONS.map((r) => (<Row key={r.what}><td className={td} style={{ ...strong, minWidth: 140 }}>{r.what}</td><td className={td} style={{ minWidth: 170 }}>{r.mold}</td><td className={td} style={{ minWidth: 140 }}>{r.oyster}</td><td className={td}><A href={r.u}>{r.who}</A></td></Row>))}</Table>
        <P>Two practical points follow. The Hungarian team suggests holding the room at 15 to 18°C (59 to 64°F) once the spawn run is over. And liming the substrate to pH 8 or 9 protects it only at the start, because the pH drops within a week.</P>
      </Section>
      <Section>
        <H2 id="save">Can You Save a Contaminated Bag?</H2>
        <P><B>Rarely the bag, sometimes one flush.</B> The <A href={T_SRC.uf}>University of Florida</A> advises removing and discarding contaminated bags, above all heavily contaminated ones, and adds that a partly contaminated bag may still give at least one flush of oyster mushrooms. <A href={T_SRC.teagasc}>Teagasc</A> found that mushrooms usually do not form where the compost is green, and that the loss matches the area infected.</P>
        <Bullets>
          <li><B>Grain spawn:</B> never use a jar with any green in it. Spawn spreads the mold through the next substrate.</li>
          <li><B>Do not mix or break up</B> a contaminated block. In the Teagasc trials, mixing turned a patch of 0.5 to 1 m into a loss across the whole batch.</li>
          <li><B>Clean up after.</B> The spores travel on dust, hands and tools more than on the air.</li>
          <li><B>Watch for swarms of tiny mites.</B> Red pepper mites feed on molds, and many of them usually mean Trichoderma is near. They carry it around.</li>
        </Bullets>
        <Table head={['Where', 'Loss reported', 'Source']}>{LOSS.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}><A href={r[3]}>{r[2]}</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="garden">Is This the Same Trichoderma Sold for Gardens?</H2>
        <P><B>Yes, it is the same genus, and that is not a contradiction.</B> <A href={T_SRC.cornell}>Cornell University</A> describes Trichoderma as fungi that attack and feed on other fungi and that settle on plant roots. On a tomato root that is useful. In a bag of mushroom mycelium, the fungus under attack is your crop.</P>
        <Table head={['Crop or use', 'Species named', 'Note', 'Source']}>{HOSTS.map((r) => (<Row key={r.crop}><td className={td} style={{ ...strong, minWidth: 130 }}>{r.crop}</td><td className={td} style={{ minWidth: 180 }}><i>{r.species}</i></td><td className={td} style={{ minWidth: 150 }}>{r.note}</td><td className={td}><A href={r.u}>{r.who}</A></td></Row>))}</Table>
        <P>The best-known garden strain is T-22. The <A href={T_SRC.uconn}>University of Connecticut</A> says it kills the root rot fungi Pythium, Rhizoctonia and Fusarium, and its <A href={T_SRC.epa}>EPA label</A> says it becomes active above 50°F. If you use such a product, store and mix it well away from your grow bags.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Stages and handling:</B> <A href={T_SRC.teagasc}>Teagasc and AFBI, MushTV factsheet 03/15</A>, <A href={T_SRC.uf}>University of Florida SS662</A>, <A href={T_SRC.gro}>GroCycle</A>.</li>
          <li><B>Temperature and pH:</B> <A href={T_SRC.kredics}>Kredics and others, 2009</A>, and <A href={T_SRC.lombardi}>Lombardi and others, 2023</A> (summary only).</li>
          <li><B>Losses and species:</B> reviews from <A href={T_SRC.review}>2023</A> and <A href={T_SRC.gea}>2021</A>, shiitake surveys from <A href={T_SRC.shii16}>2016</A> and <A href={T_SRC.shii23}>2023</A>, and <A href={T_SRC.park}>Park and others, 2006</A>.</li>
          <li><B>Smell:</B> <A href={T_SRC.pyrone}>a 2025 paper on 6-pentyl-alpha-pyrone</A>.</li>
          <li><B>Limits:</B> most timing data comes from commercial button mushroom compost, not from home bags. We found no trial of home rescue methods, so the checker offers none. Read {longDate(T_READ)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>When in doubt, throw it out, and do it outdoors.</B> A new block costs less than a contaminated grow room. For a fresh start, compare <A href="/mushroom-grow-kits">mushroom grow kits</A>, or check the room settings in the <To slug="/mushroom-growing-temperature-chart">growing temperature chart</To>. Gray wisps instead of green? See <To slug="/cobweb-mold">cobweb mold</To>.</P>
    </ToolShell>
  )
}
