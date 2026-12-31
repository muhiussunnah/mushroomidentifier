import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import RingCalc from './RingCalc'
import RingType from './RingType'
import GrowMonths from './GrowMonths'
import To from '@/components/tools/g5/To'
import data from '@/lib/data/g6-growmonths.json'
import { F_SRC, FUNG, RATES } from './fairy'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = data.checked
const ore = data.species.oreades; const mol = data.species.molybdites
const pc = (m: number[], a: number, b: number) => Math.round((m.slice(a, b).reduce((x, y) => x + y, 0) / m.reduce((x, y) => x + y, 0)) * 100)
const DESC = 'Fairy ring in your yard? A 10 foot ring is likely 5 to 10 years old. Work out the age of yours, see what to do for each type, and compare 11 fungicides.'
const faq: Faq[] = [
  { q: 'What causes a fairy ring in the yard?', a: 'A fungus feeding on old wood, roots or thatch in the soil. It starts at one point and spreads outward in all directions, so the active edge forms a circle. NC State counts more than 60 species that can do it.' },
  { q: 'Will a fairy ring go away by itself?', a: 'Often, yes. The University of Florida says rings disappear naturally but may take up to five years. The University of Wisconsin calls waiting the simplest option for a home lawn.' },
  { q: 'What kills fairy ring fungus?', a: 'Nothing works reliably on a ring that is already there. NC State says cure sprays have little effect, because fungicides do nothing to change the soil. Watering, aerating and a wetting agent do more for the grass.' },
  { q: 'Are fairy ring mushrooms poisonous?', a: 'Some are. The green-spored parasol, a large white mushroom that often grows in rings, is poisonous. Pick up any ring mushrooms where children or dogs play, and do not eat them.' },
  { q: 'Is a fairy ring bad for my lawn?', a: 'Mostly it is only a matter of looks. Dark green rings and mushroom rings leave the grass alive. Only the dead ring type kills grass, by keeping water out of the soil.' },
  { q: 'What is the biggest fairy ring in the world?', a: 'The one most often named is near Belfort in France. A UK wildlife trust gives it about 600 meters (2,000 feet) across, National Geographic nearly half a mile. Both say about 700 years old.' },
]
export const fairyRingMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FairyRingPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Fairy Ring', faq, dataset: { name: 'Fairy ring growth rates, fungicide ratings and US season', description: `Yearly growth of fairy rings from ${RATES.length} sources, university ratings for ${FUNG.length} fungicide ingredients, and US sightings by month for two ring-forming mushrooms.`, variables: ['Source', 'Growth per year', 'Active ingredient', 'Efficacy rating', 'Sightings by month'], keywords: ['fairy ring', 'fairy ring yard', 'fungicides for fairy ring'], creditTo: 'https://www.inaturalist.org/taxa/117308' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Fairy Ring" badges={['Age Calculator', `${FUNG.length} fungicides rated`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A fairy ring in a yard gets about 1 to 2 feet wider each year, so a 10 foot ring is likely 5 to 10 years old.</B> It is a fungus feeding on old wood or thatch under the grass, and many home rings fade without treatment. Measure yours to see its age and where it will be in five years.</P>
      <RingCalc />
      <Takeaways>
        <li><B>Age:</B> half the width in inches, divided by 6 to 12 inches of growth a year.</li>
        <li><B>Dark green ring or mushrooms only:</B> the grass is fine. Mask it, mow it or wait.</li>
        <li><B>Dead ring:</B> the soil sheds water. Aerate, add a wetting agent and soak for 4 to 6 weeks.</li>
        <li><B>Fungicides prevent, they do not cure.</B> They are mostly for golf greens.</li>
        <li><B>Poison risk:</B> large white mushrooms in a ring may be the poisonous green-spored parasol.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="types">How to Get Rid of a Fairy Ring, by Type</H2>
        <P><B>First look at the grass, because each type needs something different.</B> Turf experts sort rings into three.</P>
        <RingType />
      </Section>
      <Section>
        <H2 id="fungicides">Fungicides for Fairy Ring: What Universities Rate Best</H2>
        <P><B>Flutolanil, metconazole, triadimefon and penthiopyrad get NC State&apos;s top mark, once you leave out products it says are not labeled for home lawns.</B> Read that with care. The ratings are for prevention, mostly on golf greens. For a ring you can already see, NC State says sprays have little effect.</P>
        <Table head={['Ingredient (sold as)', 'NC State, of ++++', 'Kansas State, of 4', 'Days between', 'Home lawns']}>{FUNG.map((f) => (<Row key={f.n}><td className={td}><span style={strong}>{f.n}</span> ({f.t})</td><td className={td}>{f.nc}</td><td className={td}>{f.ks}</td><td className={td}>{f.days}</td><td className={td}>{f.home ? 'Check the label' : 'Not labeled for them'}</td></Row>))}</Table>
        <P>L means Kansas State found little published data. Universities do not agree on whether to spray at all:</P>
        <Bullets>
          <li><B>Do not spray:</B> <A href={F_SRC.wi}>Wisconsin</A> tells homeowners not to use fungicides, because they are typically not effective.</li>
          <li><B>Maybe:</B> <A href={F_SRC.uc}>California</A> says azoxystrobin gives good control when used properly, and flutolanil some suppression.</li>
          <li><B>On greens, in spring:</B> <A href={F_SRC.nc}>NC State</A> starts when the soil stays above 55°F, then waters the product in. <A href={F_SRC.psu}>Penn State</A> says two to four sprays are often needed.</li>
        </Bullets>
        <P>This table is not a recommendation. Labels and state rules change. Read the label, check that it names your grass and home lawns, and follow it. If you are unsure, ask your county extension office or a licensed applicator.</P>
      </Section>
      <Section>
        <H2 id="growth">How Fast Does a Fairy Ring Grow?</H2>
        <P><B>Most sources give 6 to 12 inches a year at the edge.</B> The slowest and fastest figures come from other species on wild grassland.</P>
        <Table head={['Source', 'Edge moves in a year', 'What was measured']}>{RATES.map((r) => (<Row key={r[0]}><td className={td} style={strong}><A href={r[3]}>{r[0]}</A></td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>Two guides are looser. <A href={F_SRC.idaho}>Idaho</A> says a few inches to a few feet, and <A href={F_SRC.ks}>Kansas State</A> says big rings can move several feet. A dry year, a path or another ring slows it down, so treat the age as an estimate.</P>
      </Section>
      <Section>
        <H2 id="old">How Old Can Fairy Rings Get?</H2>
        <P><B>Centuries. A ring near Belfort in France is thought to be about 700 years old.</B> Its size depends on who you read: <A href={F_SRC.gwct}>about 600 meters</A> or <A href={F_SRC.ng}>nearly half a mile</A> across. Even the smaller figure needs about 17 inches of growth a year for 700 years, faster than any lawn ring in our table. In Colorado, a botanist put rings on the dry plains at <A href={F_SRC.ram}>one to two centuries</A>. For other giants, see the <To slug="/largest-mushroom-in-the-world">largest mushrooms in the world</To>.</P>
      </Section>
      <Section>
        <H2 id="season">When Do Ring Mushrooms Come Up?</H2>
        <P><B>The poisonous green-spored parasol peaks in August and September. The small fairy ring mushroom peaks in June, then again in September.</B> The parasol (<i>Chlorophyllum molybdites</i>) makes {pc(mol.months, 6, 10)}% of its US showing from July to October. Growing in a ring does not tell you which one it is, or that it is edible.</P>
        <GrowMonths months={mol.months} label="Green-spored parasol, poisonous: US sightings by month (iNaturalist, research grade)" />
        <GrowMonths months={ore.months} label="Fairy ring mushroom (Marasmius oreades): US sightings by month (iNaturalist, research grade)" />
        <P>Not sure which one you have? Start with the <A href="/chlorophyllum-molybdites">green-spored parasol guide</A> or <A href="/white-mushrooms-in-yard">white mushrooms in the yard</A>. For single mushrooms that are not in a ring, see the <To slug="/lawn-mushrooms">lawn mushroom finder</To> and <A href="/how-to-get-rid-of-mushrooms-in-grass">how to get rid of mushrooms in grass</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <P>Read {longDate(CHECKED)}. Each figure links to the university, society or paper it came from. The age is our math: half the width divided by the yearly growth. It starts from a point, though NC State says rings begin at about a foot wide or less, so a small ring may be a little younger. Sightings follow where people look, and only confirmed ones are counted.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">If a Child or Pet Eats One</H2><P>Call Poison Control at 1-800-222-1222 in the US right away, even without symptoms, and keep a piece of the mushroom. For pets, call your vet and see <A href="/dog-ate-mushroom">what to do if a dog ate a mushroom</A>.</P></Section>
    </ToolShell>
  )
}
