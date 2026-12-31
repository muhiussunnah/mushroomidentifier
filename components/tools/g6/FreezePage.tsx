import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import FreezeTool from '@/components/tools/g6/FreezeTool'
import { COOKED_CUPS_PER_LB, COOKED_YIELD, fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const NC = 'https://nchfp.uga.edu/how/freeze/vegetables/freezing-mushrooms/', CO = 'https://apps.chhs.colostate.edu/preservesmart/produce/freezing/mushrooms/', OR = 'https://extension.oregonstate.edu/catalog/sp-50-919-preserving-mushrooms', WA = 'https://s3.wp.wsu.edu/uploads/sites/2073/2022/08/mushrooms.pdf', ND = 'https://www.ndsu.edu/agriculture/extension/publications/food-freezing-guide'
/* Each cell as printed by the source, read 2027-01-01. */
const EXT = [
  { n: 'National Center for Home Food Preservation', u: NC, whole: '5 min', q: '3 1/2 min', s: '3 min', fat: 'Small amounts in fat until almost done', keep: 'Steamed keep longer than fried' },
  { n: 'Oregon State University', u: OR, whole: '5 min', q: '3 1/2 min', s: '3 min', fat: 'Preferred for many varieties', keep: 'Not stated' },
  { n: 'Washington State University', u: WA, whole: '5 min', q: '3 1/2 min', s: '3 min', fat: 'Margarine, butter or olive oil', keep: 'Steamed keep longer than fried' },
  { n: 'North Dakota State University', u: ND, whole: '5 min', q: '3 1/2 min', s: 'Not listed', fat: 'Butter or margarine until tender', keep: '3 to 6 months for home-frozen vegetables' },
  { n: 'Colorado State University', u: CO, whole: '6 min', q: '4 to 4 1/2 min', s: '4 to 4 1/2 min', fat: 'Offered as a second method', keep: '12 to 18 months for most frozen vegetables' },
]
const DESC = `Yes, after 3 to 5 minutes of steaming or a quick saute. Pick a method by mushroom and dish, and see how many pints you get: 1 lb fresh fills about ${fx(COOKED_CUPS_PER_LB)} cups.`
const faq: Faq[] = [
  { q: 'Can you freeze raw mushrooms?', a: 'You can, but Oregon State University Extension says most mushrooms freeze better if they are heated first, by steaming or in a pan.' },
  { q: 'Can you freeze whole mushrooms?', a: 'Yes, if they are 1 inch across or smaller. Steam them for 5 minutes, or 6 minutes by the Colorado State chart. Slice or quarter anything bigger.' },
  { q: 'How long do frozen mushrooms last?', a: 'Published advice runs from 3 to 6 months (North Dakota State, home-frozen vegetables) to 12 to 18 months (Colorado State). These are quality limits. North Dakota State adds that food kept frozen longer than that should still be safe, but lower in quality.' },
  { q: 'Do you have to thaw frozen mushrooms before cooking?', a: 'No. North Dakota State says most frozen vegetables should be cooked without thawing. Drop them straight into a hot pan or a simmering pot. They were partly cooked before freezing, so they need less time than fresh.' },
  { q: 'Can you freeze cooked mushrooms?', a: 'Yes. Sauteing in a little butter or oil is one of the two standard methods. Stop when they are almost done, cool them, pack them with 1/2 inch of space, and freeze.' },
  { q: 'Can you freeze mushrooms bought in a store package?', a: 'Not in the package as it is. Clean and slice them, steam or saute them, then move them to an airtight freezer container or bag with the date on it.' },
]
export const freezeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FreezePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Freezing Mushrooms', faq, dataset: { name: 'Mushroom freezing times from five extension services', description: DESC, variables: ['Steam time, whole', 'Steam time, quarters', 'Steam time, slices', 'Storage time'], keywords: ['can you freeze mushrooms', 'how to freeze mushrooms', 'blanch mushrooms for freezing'], creditTo: NC } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Freezing Mushrooms" badges={['Kitchen Tool', `${EXT.length} official guides`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Yes, you can freeze mushrooms, but heat them first: steam slices for 3 minutes, quarters for 3 1/2 and small whole ones for 5, or saute them until almost done.</B> Then cool, pack and freeze. One pound of fresh mushrooms shrinks to about {fx(COOKED_CUPS_PER_LB)} cups, which fills one pint container.</P>
      <Takeaways>
        <li><B>Steam</B> when you want them to keep longest. It is also the method without fat.</li>
        <li><B>Saute</B> when they go back into a pan, and for shiitake, oyster and wild kinds.</li>
        <li><B>Yield:</B> 1 lb fresh gives {fx(COOKED_CUPS_PER_LB, 2)} cups cooked. About {Math.round((1 - COOKED_YIELD) * 100)}% of the weight cooks off or drains away.</li>
        <li><B>Keep time:</B> guides say anything from 3 to 18 months, for quality.</li>
        <li><B>Cook from frozen.</B> Thawing first is not needed.</li>
      </Takeaways>
      <Section><H2 id="tool">Which Method, How Long, and How Many Containers?</H2><FreezeTool /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="compare">What Do Five Extension Services Say?</H2>
        <P><B>Four of the five print the same steam times, and Colorado State adds about a minute.</B> The big gap is in storage: 3 to 6 months in North Dakota, 12 to 18 months in Colorado. Both numbers are for vegetables in general, not for mushrooms alone.</P>
        <Table head={['Source', 'Whole, up to 1 inch', 'Quarters or buttons', 'Slices', 'Saute instead', 'How long they keep']}>{EXT.map((e) => (<Row key={e.n}><td className={td} style={{ minWidth: 170 }}><A href={e.u}>{e.n}</A></td><td className={td} style={strong}>{e.whole}</td><td className={td} style={strong}>{e.q}</td><td className={td} style={strong}>{e.s}</td><td className={td} style={{ minWidth: 150 }}>{e.fat}</td><td className={td} style={{ minWidth: 150 }}>{e.keep}</td></Row>))}</Table>
        <P>For the fridge, the counter and dried mushrooms, see <To slug="/how-long-do-mushrooms-last">how long mushrooms last</To>.</P>
      </Section>
      <Section>
        <H2 id="yield">How Many Fresh Mushrooms Fill a Freezer Container?</H2>
        <P><B>Plan on 1 pound of fresh mushrooms per pint.</B> The weight and cups come from the USDA Food Buying Guide. We did the multiplication.</P>
        <Table head={['Fresh', 'Raw slices', 'Cooked, drained', 'Cooked weight', 'Pint containers']}>{[0.5, 1, 2, 3, 5, 10].map((n) => (<Row key={n}><td className={td} style={strong}>{n === 0.5 ? '8 oz' : `${n} lb`}</td><td className={td}>{fx((n * 18.7) / 4, 1)} cups</td><td className={td}>{fx(n * COOKED_CUPS_PER_LB, 1)} {n === 0.5 ? 'cup' : 'cups'}</td><td className={td}>{fx(n * COOKED_YIELD, 1)} lb</td><td className={td} style={strong}>{n === 0.5 ? 'half of one' : Math.ceil((n * COOKED_CUPS_PER_LB) / 2 - 0.1 * n)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="steps">How Do You Freeze Mushrooms Step by Step?</H2>
        <Bullets>
          <li><B>Sort and wash.</B> Use firm mushrooms without spots. Wash them in cold water and trim the stem ends. Cut anything wider than 1 inch.</li>
          <li><B>Dip, if you will steam.</B> Soak 5 minutes in 1 pint of water with 1 teaspoon of lemon juice or 1 1/2 teaspoons of citric acid. It keeps the color light.</li>
          <li><B>Heat.</B> Steam by the times above, or saute small batches in butter or oil until almost done.</li>
          <li><B>Cool fast.</B> Put steamed mushrooms in ice water and drain them well.</li>
          <li><B>Pack and date.</B> Leave 1/2 inch at the top. For loose pieces, freeze them in one layer on a tray first, then bag them.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="dry">Should You Freeze or Dry Them?</H2>
        <P><B>Freeze what you will cook within months, and dry what you want to keep on a shelf.</B> Our <A href="/how-to-dry-mushrooms">drying guide</A> covers times and temperatures, and the <To slug="/how-to-rehydrate-dried-mushrooms">soaking tool</To> brings them back. Do not can wild or specialty mushrooms at home: Oregon State says only store-type button mushrooms may be canned.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Freezing times:</B> the five extension pages linked in the table, all read on {longDate(CHECKED)}.</li>
          <li><B>Yield:</B> USDA Food Buying Guide, <A href="https://www.dpi.nc.gov/media/13690/download?attachment">vegetable section</A>: 1 lb of whole mushrooms = 0.43 lb cooked and drained. We found no official yield measured on frozen mushrooms, so we use the cooked one.</li>
          <li><B>Limits:</B> the steam times are for button mushrooms. No service we read prints steam times for oyster, shiitake or maitake. The method picker follows Oregon State&apos;s advice to saute those.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
