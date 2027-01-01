import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MfCleanPicker from '@/components/tools/g7/MfCleanPicker'
import { READ, SOURCES, SOAK, FRIDGE, KEEP, OUTBREAK, type SrcKey } from '@/components/tools/g7/MfCleanData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

/* Counts every sentence below is built from. The tables live in MfCleanData.ts, one source per row. */
const keys = Object.keys(SOURCES) as SrcKey[]
const nSources = keys.length
const soakers = SOAK.filter((s) => s.soak === 'Yes' || s.soak === 'Describes it')
const dated = FRIDGE.filter((r) => r.low != null && r.high != null)
const minDays = Math.min(...dated.map((r) => r.low as number))
const maxDays = Math.max(...dated.map((r) => r.high as number))
const Src = ({ k }: { k: SrcKey }) => <A href={SOURCES[k].url}>{SOURCES[k].short}</A>
const DESC = `How to clean morels and store them, from ${nSources} named sources: salt water soaks run from a few minutes to 30, fridge life from ${minDays} to ${maxDays} days, at 40°F or below.`

const faq: Faq[] = [
  { q: 'How do you clean morel mushrooms?', a: 'Slice each morel in half from top to bottom, check the hollow inside for insects, and wipe off dirt with a damp cloth or soft brush. Rinse only if brushing is not enough, and let them drain. The Missouri Department of Conservation describes a few minutes in lightly salted water for insects. Then cook them fully.' },
  { q: 'Should you soak morels in salt water overnight?', a: 'None of the sources we read supports an overnight soak. The longest time given is 30 minutes, by Illinois Extension, which also warns that oversoaking dilutes the flavor. The Missouri Department of Conservation speaks of a few minutes, and Alaska Extension does not soak at all.' },
  { q: 'How do you store morels in the fridge?', a: `Unwashed, in a paper bag or waxed paper, at 40°F or below. FDA, CDC and the Montana health department all give that temperature and the paper bag. Plastic bags make mushrooms sweat. Extension sources give ${minDays} to 2 days, 2 to 3 days, or up to about a week for morels picked in good condition.` },
  { q: 'Should you wash morels before storing them?', a: 'No, according to University of Alaska Fairbanks Extension: mushrooms absorb water, and the extra water speeds up spoilage. Illinois Extension also says to keep them unwashed in the refrigerator. Brush them, store them dry, and wash on the day you cook.' },
  { q: 'Can you freeze morels raw?', a: 'Alaska Extension advises against it, because raw frozen mushrooms keep poorly and can turn bitter. Steam them for 5 minutes, boil them for 3 minutes or saute them first, cool them quickly, and pack them with half an inch of headspace.' },
  { q: 'How long do dried morels last?', a: 'Up to 3 months at room temperature in an airtight, food-grade container, and longer in the freezer, according to Alaska Extension. That is the only time we found in an extension or agency source. They must be dried until brittle first.' },
  { q: 'Can you eat morels raw?', a: `No. In the 2023 Montana outbreak, ${OUTBREAK.ill} people fell ill and ${OUTBREAK.deaths} died after a restaurant served morels raw or only lightly cooked. FDA and CDC say to cook morels thoroughly, and FDA adds that even cooking is no guarantee.` },
]

export const cleanMorelsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CleanMorelsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({
    slug, title, description: DESC, modified: READ, crumb: 'How to Clean Morels', faq,
    dataset: { name: 'What extension and food-safety sources say about cleaning, soaking and storing morels', description: `Soak advice from ${SOAK.length} sources, refrigerator times and temperatures from ${FRIDGE.length}, and ${KEEP.length} freezing and drying figures, each with its source.`, variables: ['Salt water soak and its length', 'Refrigerator temperature', 'Days in the refrigerator', 'Blanching and steaming time', 'Drying time', 'Shelf life of dried morels'], keywords: ['how to clean morels', 'how to store morels', 'soak morels in salt water', 'how to store morels in the fridge'], creditTo: SOURCES.fda.url },
  })
  const app = { '@type': 'WebApplication', name: 'Morel cleaning and storage picker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } }
  ;(schema['@graph'] as object[]).push(app)
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Clean Morels" badges={['Kitchen Tool', `${nSources} sources`]} updated={shortDate(READ)} schema={schema}>
      <P><B>To clean morels, slice each one in half from top to bottom, brush off the dirt, rinse only if you must, and use a salt water soak only for insects: a few minutes according to the Missouri Department of Conservation, 30 minutes according to Illinois Extension.</B> Store them unwashed in a paper bag at 40°F or below, and cook them all the way through. The {nSources} sources behind this page do not agree on soaking or on fridge time, so the picker shows who says what.</P>
      <MfCleanPicker />
      <Takeaways>
        <li><B>Salt water:</B> {soakers.length} of {SOAK.length} sources mention a soak, from a few minutes to 30 minutes. Alaska Extension wipes and does not soak.</li>
        <li><B>Fridge:</B> 40°F or below in a paper bag, say FDA, CDC and Montana. The day counts run from {minDays} to {maxDays}.</li>
        <li><B>Freezer:</B> not raw. Steam 5 minutes or boil 3 minutes first.</li>
        <li><B>Dried:</B> brittle, airtight, up to 3 months at room temperature.</li>
        <li><B>Always cook them:</B> {OUTBREAK.ill} people fell ill and {OUTBREAK.deaths} died in Montana in 2023 after eating raw or lightly cooked morels.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="soak">Should You Soak Morels in Salt Water?</H2>
        <P><B>Only when there are insects inside, and for minutes, not hours: that is where the sources overlap.</B> {soakers.length} of the {SOAK.length} sources mention a salt water soak, one wipes instead, and the three public health sources say nothing about it.</P>
        <Table head={['Source', 'Salt water soak', 'How long', 'What it says']}>
          {SOAK.map((s) => (<Row key={s.src} mark={s.soak === 'No'}><td className={td} style={{ minWidth: 130 }}><Src k={s.src} /></td><td className={td} style={strong}>{s.soak}</td><td className={td}>{s.minutes}</td><td className={td} style={{ minWidth: 220 }}>{s.says}</td></Row>))}
        </Table>
        <P>The real split is about water, not salt. Alaska Extension says mushrooms absorb water and spoil faster for it, so it keeps water away until the morels are about to be frozen or cooked. Illinois Extension accepts half an hour in water to get the grit and insects out. Both warn against more. None of these pages reports a test of soak times, so treat every number as advice.</P>
      </Section>
      <Section>
        <H2 id="fridge">How Long Do Morels Last in the Fridge?</H2>
        <P><B>Plan on {minDays} to 3 days. Only one source stretches it to about a week, and only for morels picked in good condition.</B> The temperature and the wrapping are not in dispute.</P>
        <Table head={['Source', 'Temperature', 'Wrapping', 'How long']}>
          {FRIDGE.map((r) => (<Row key={r.src}><td className={td} style={{ minWidth: 130 }}><Src k={r.src} /></td><td className={td} style={strong}>{r.temp}</td><td className={td} style={{ minWidth: 150 }}>{r.wrap}</td><td className={td} style={{ minWidth: 170 }}>{r.time}</td></Row>))}
        </Table>
        <P>Moisture trapped in the pack is what ruins them. <Src k="mt" /> says plastic bags make mushrooms sweat, which feeds bacteria and molds. <Src k="uaf" /> adds that mushrooms pick up odors from foods such as onions. If you are buying and not picking, our <To slug="/morel-mushroom-price">morel price check</To> lists what fresh and dried ones cost.</P>
      </Section>
      <Section>
        <H2 id="keep">How Do You Freeze or Dry Morels?</H2>
        <P><B>Heat them before freezing, or dry them until they snap.</B> These are the figures the sources give.</P>
        <Table head={['Step', 'What the sources say', 'Source']}>
          {KEEP.map((k) => (<Row key={k.what}><td className={td} style={{ ...strong, minWidth: 140 }}>{k.what}</td><td className={td} style={{ minWidth: 200 }}>{k.value}</td><td className={td}>{k.src.map((s, i) => (<span key={s}>{i > 0 ? ', ' : ''}<Src k={s} /></span>))}</td></Row>))}
        </Table>
        <P>No source we read gives a freezer time for morels, so the table has none. For other kinds, see <To slug="/can-you-freeze-mushrooms">can you freeze mushrooms</To>, our guide on <A href="/how-to-dry-mushrooms">how to dry mushrooms</A>, and the water and time tool for <To slug="/how-to-rehydrate-dried-mushrooms">rehydrating dried mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="cook">Do Morels Have to Be Cooked?</H2>
        <P><B>Yes. {OUTBREAK.ill} people fell ill, {OUTBREAK.hospital} were hospitalized and {OUTBREAK.deaths} died after eating at one Montana restaurant in March and April 2023, where morels were served raw or lightly cooked.</B> <Src k="cdc" /> reports that {OUTBREAK.ateMorels} of the {OUTBREAK.ill} had eaten the morels, and that raw morels were more strongly tied to illness than partly cooked ones. On one day a hot sauce was poured over raw morels, which then sat in it for 75 minutes. On another they were served uncooked in a cold marinade.</P>
        <P><Src k="fda" /> found that other restaurants received morels from the same importer, cooked them, and reported no illnesses. No toxin was identified. FDA&apos;s wording is careful: proper cooking can reduce the risk, but there is no guarantee. <Src k="mt" /> adds that some people start to react to morels after years of eating them without trouble. The <Src k="mdc" /> suggests keeping a few uncooked ones in the refrigerator the first time you eat any wild mushroom, so an expert can name them if someone gets sick. Pan times for other mushrooms are in <To slug="/how-long-to-cook-mushrooms">how long to cook mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Public health:</B> {(['fda', 'cdc', 'mt'] as SrcKey[]).map((k, i) => (<span key={k}>{i > 0 ? '; ' : ''}<A href={SOURCES[k].url}>{SOURCES[k].name}</A></span>))}.</li>
          <li><B>Extension and state agencies:</B> {(['il', 'iaA', 'iaY', 'mdc', 'uaf', 'nchfp'] as SrcKey[]).map((k, i) => (<span key={k}>{i > 0 ? '; ' : ''}<A href={SOURCES[k].url}>{SOURCES[k].name}</A></span>))}.</li>
          <li><B>Read on:</B> {longDate(READ)}. Outbreak numbers are FDA&apos;s count as of July 19, 2023.</li>
          <li><B>Limits:</B> these are advice pages, not experiments. None reports a test of soak times or of days in the fridge. The freezing steps from the National Center for Home Food Preservation are written for mushrooms in general. Pages of the Michigan and Maryland natural resource departments, Minnesota and Missouri Extension and the US Forest Service refused our requests and are not included.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Cleaning does not turn a false morel into food.</B> Check every mushroom against the <A href="/morchella-esculenta">true morel guide</A> and <A href="/morel-vs-false-morel">morel vs false morel</A>, or start with a photo in the <A href="/">free mushroom identifier</A>, and have a local expert confirm it. The rest of the cluster is in our <To slug="/morel-mushrooms">morel mushrooms guide</To>, including <To slug="/how-to-grow-morels">how to grow morels</To>. If someone feels sick after a meal, call Poison Help at 1-800-222-1222.</P>
    </ToolShell>
  )
}
