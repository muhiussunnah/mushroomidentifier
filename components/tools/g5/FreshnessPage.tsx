import ToolShell from '@/components/tools/ToolShell'
import Freshness from '@/components/tools/g5/Freshness'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata } from '@/lib/tool-page'

const CHECKED = '2026-12-25'
const FK = 'https://www.foodsafety.gov/keep-food-safe/foodkeeper-app'
const UCD = 'https://postharvest.ucdavis.edu/produce-facts-sheets/mushroom'
const DESC = 'How long do mushrooms last? 3 to 7 days in the fridge, 10 to 12 months frozen. Enter your purchase date to get the use-by dates, from USDA FoodKeeper and UC Davis data.'
const ROWS = [
  ['Fresh mushrooms, fridge', '3 to 7 days', 'From the day you bought them'],
  ['Fresh mushrooms, freezer', '10 to 12 months', 'Best quality; frozen food stays safe longer'],
  ['Cooked mushrooms, fridge', '3 to 4 days', 'FoodKeeper row for leftovers with cooked vegetables'],
  ['Cooked mushrooms, freezer', '1 to 2 months', 'Same row, freezer column'],
  ['Mushroom soup, fridge', '3 to 4 days', 'FoodKeeper row for soups and stews'],
  ['Canned mushrooms, unopened', '2 to 5 years', 'FoodKeeper row for low acid canned goods'],
  ['Canned mushrooms, opened, fridge', '3 to 4 days', 'Move them out of the can'],
  ['Dried mushrooms, unopened', '1 to 2 years', 'Pantry, from purchase'],
  ['Dried mushrooms, opened', '3 months', 'Pantry, in a sealed container'],
]
const faq: Faq[] = [
  { q: 'How long do mushrooms last in the fridge?', a: '3 to 7 days from the day you bought them, according to the USDA FoodKeeper. The colder the fridge, the longer they keep: UC Davis gives 5 to 7 days at 35°F but only about 2 days at 40°F.' },
  { q: 'How long do cooked mushrooms last?', a: '3 to 4 days in the fridge, the FoodKeeper time for leftovers with cooked vegetables. Cool them within two hours and keep them covered.' },
  { q: 'How long do mushrooms last in the freezer?', a: '10 to 12 months for best quality. Most cooks saute or steam them first, because raw mushrooms turn soft and watery after thawing.' },
  { q: 'Do mushrooms go bad at room temperature?', a: 'Fast. UC Davis measured mushrooms at 68°F breathing roughly six to ten times as fast as at 32°F, which is how quickly they use themselves up. Put them in the fridge as soon as you get home.' },
  { q: 'How can you tell if mushrooms are bad?', a: 'Slime, wet dark patches, a sour or fishy smell, or mold mean they should go in the bin. Slight wrinkling is water loss and not spoilage by itself. The date in the calculator is a guide, and your nose and eyes have the last word.' },
  { q: 'How long do wild mushrooms last after picking?', a: 'The figures here are for store mushrooms, mostly the white, cremini and portobello family. Wild ones vary by species and are often older and wetter when picked. Iowa State University Extension says to eat morels within four days of harvest.' },
]
export const freshnessMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FreshnessPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How Long Mushrooms Last', faq, dataset: { name: 'Mushroom storage times', description: 'Storage times for fresh, cooked, dried, canned and frozen mushrooms from the USDA FoodKeeper, with storage life by temperature from UC Davis.', variables: ['Storage time', 'Storage place'], keywords: ['how long do mushrooms last', 'mushroom shelf life'], creditTo: FK } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How Long Mushrooms Last" badges={['Calculator', 'USDA and UC Davis data']} updated="Dec 25, 2026" schema={schema}>
      <P><B>Fresh mushrooms last 3 to 7 days in the fridge from the day you buy them, 10 to 12 months in the freezer, and 3 to 4 days once cooked.</B> Those are the USDA FoodKeeper times. Your fridge setting matters more than most people expect: at 35°F they keep 5 to 7 days, at 40°F about 2. Enter your date below and the checker does the counting.</P>
      <Takeaways>
        <li><B>Fridge:</B> 3 to 7 days fresh, 3 to 4 days cooked.</li>
        <li><B>Freezer:</B> 10 to 12 months.</li>
        <li><B>Dried:</B> 1 to 2 years unopened, 3 months once opened.</li>
        <li><B>Five degrees matter:</B> UC Davis gives 5 to 7 days at 35°F and 2 days at 40°F.</li>
      </Takeaways>
      <Section>
        <H2 id="checker">Mushroom Freshness Checker</H2>
        <P><B>Pick what you have and the date you bought, opened or cooked it.</B> The checker shows the last good day and where you are in the window.</P>
        <Freshness />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">How Long Do Mushrooms Last? Storage Chart</H2>
        <P><B>Every time comes from the USDA FoodKeeper, the storage guide behind FoodSafety.gov.</B> Where the FoodKeeper has no mushroom row, the note names the row we used.</P>
        <Table head={['What and where', 'How long', 'Note']}>{ROWS.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={`${td} whitespace-nowrap`}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="temperature">Why Do Mushrooms Spoil So Fast?</H2>
        <P><B>They keep breathing after harvest, and warmth speeds that up.</B> The UC Davis Postharvest Center measured how much carbon dioxide white mushrooms give off at different temperatures. The higher the number, the faster they age.</P>
        <Table head={['Temperature', 'Carbon dioxide given off', 'Storage life']}>
          {[['32°F (0°C)', '14 to 22 ml per kg per hour', 'Coldest safe point, just above freezing'], ['35°F (1.5°C)', 'not measured', '5 to 7 days'], ['40°F (4.5°C)', '35 at 41°F', 'About 2 days'], ['50°F (10°C)', '50', 'not given'], ['68°F (20°C)', '132 to 158', 'not given']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}
        </Table>
        <P>The same source puts the best humidity at 95 to 98%. That is why mushrooms dry out in an open bowl and turn slimy in a sealed wet bag. The original box or a paper bag on a middle shelf is the usual middle way.</P>
      </Section>
      <Section>
        <H2 id="method">Where Do These Times Come From?</H2>
        <Bullets>
          <li><B>USDA FoodKeeper:</B> data file behind the <A href={FK}>FoodKeeper app on FoodSafety.gov</A>, read on December 25, 2026.</li>
          <li><B>UC Davis Postharvest Center:</B> <A href={UCD}>mushroom facts sheet</A>, for storage life and breathing rate by temperature.</li>
          <li><B>Why they differ:</B> the FoodKeeper covers home fridges in general, and UC Davis measures freshly packed mushrooms. The checker uses UC Davis only when you choose a temperature.</li>
          <li><B>Quality and safety are two things:</B> these times are about eating quality. Food left out for more than two hours is a safety question whatever the date.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
