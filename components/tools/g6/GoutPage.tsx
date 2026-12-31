import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GoutCalc from '@/components/tools/g6/GoutCalc'
import { MUSH, FOODS, LIMIT, JP, N24 } from '@/components/tools/g6/gout'
import { fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const CHOI = 'https://doi.org/10.1056/NEJMoa035700', ZHANG = 'https://doi.org/10.1136/annrheumdis-2011-201215', ACR = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/', NJ = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10664361/', BOIL = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9040045/', KAN = 'https://doi.org/10.1248/bpb.b13-00967'
const by = (k: string) => MUSH.find((m) => m.k === k) as (typeof MUSH)[number]
const per = (k: string) => (by(k).mg * by(k).g) / 100
const raw = MUSH.filter((m) => m.k !== 'dshiitake')
const lo = raw.reduce((a, b) => (b.mg < a.mg ? b : a)), hi = raw.reduce((a, b) => (b.mg > a.mg ? b : a))
const all = [...MUSH.map((m) => ({ name: m.name, mg: m.mg, mush: true })), ...FOODS.map((f) => ({ ...f, mush: false }))].sort((a, b) => b.mg - a.mg)
const DESC = `A cup of sliced white mushrooms holds about ${fx(per('white'))} mg of purines, oyster ${fx(per('oyster'))} mg. Lab values for ${MUSH.length} mushrooms by serving, and what gout studies found.`
const faq: Faq[] = [
  { q: 'Are mushrooms high in purines?', a: `Most are not. White mushrooms measure ${by('white').mg} mg per 100 g, close to spinach. Oyster (${by('oyster').mg} mg) and maitake (${by('maitake').mg} mg) are higher, in the range of some meats per 100 g. Dried shiitake is highest at ${by('dshiitake').mg} mg, but a serving is only a few grams.` },
  { q: 'Can I eat mushrooms if I have gout?', a: 'Ask the doctor who treats you. In a study of 47,150 men, eating purine-rich vegetables was not linked to a higher risk of getting gout. That study was in men without gout at the start, so it does not settle what triggers flares in people who already have it.' },
  { q: 'Which mushrooms are lowest in purines?', a: `In the lab tables we read, king oyster at ${by('king').mg} mg per 100 g, then raw shiitake and beech at ${by('shiitake').mg} mg each. White button and enoki sit near 50 mg.` },
  { q: 'Do mushrooms raise uric acid?', a: 'The one large study we found on mushrooms saw no rise. It covered 5,778 American adults and 1,738 Japanese adults. In Japanese men under 65, those who ate the most were less likely to develop high uric acid. It was observational, so it cannot prove that mushrooms were the reason.' },
  { q: 'Does cooking remove purines from mushrooms?', a: 'Boiling moves some of them into the water. In a study on shiitake, the cooking liquid ended up with more purines than the boiled mushrooms. So broth and soaking water are not purine-free.' },
  { q: 'How much purine a day is allowed with gout?', a: `Japan's guideline advises staying under ${LIMIT} mg a day. The American College of Rheumatology advises limiting purines but names no number, and rates the evidence as low certainty. Your doctor decides what applies to you.` },
]
export const goutMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GoutPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushrooms and Gout', faq, dataset: { name: 'Purines in mushrooms per 100 g and per serving', description: DESC, variables: ['Purines per 100 g', 'Serving weight', 'Purines per serving'], keywords: ['mushrooms and gout', 'are mushrooms high in purines', 'purines in mushrooms'], creditTo: JP } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushrooms and Gout" badges={['Food Data', 'Lab values']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Most mushrooms are low to moderate in purines: a cup of sliced white mushrooms holds about {fx(per('white'))} mg, while 4 oz of raw chicken breast holds about {fx(1.134 * 141.2)} mg.</B> A 12-year study of 47,150 men found no link between purine-rich vegetables and getting gout. If you already have gout, follow your doctor&apos;s advice first.</P>
      <Takeaways>
        <li><B>Lowest:</B> {lo.name.replace(', raw', '').toLowerCase()}, {lo.mg} mg per 100 g.</li>
        <li><B>Highest fresh:</B> {hi.name.replace(', raw', '').toLowerCase()}, {hi.mg} mg per 100 g.</li>
        <li><B>Dried shiitake:</B> {by('dshiitake').mg} mg per 100 g, but about {fx(per('dshiitake'))} mg in four mushrooms.</li>
        <li><B>Studies:</B> meat and seafood were linked to gout. Vegetables rich in purines were not.</li>
        <li><B>Open question:</B> we found no study that looked at mushrooms and gout flares alone.</li>
      </Takeaways>
      <Section><H2 id="calculator">How Many Purines Are in Your Serving?</H2><GoutCalc /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Purines in Mushrooms by Type</H2>
        <P><B>The type makes a big difference. Oyster mushrooms hold about {fx(by('oyster').mg / by('king').mg)} times as much as king oyster.</B> All values come from one research group in Japan, so they can be compared with each other. Other labs have printed quite different figures for oyster and dried shiitake, so trust the order more than the exact number.</P>
        <Table head={['Mushroom', 'Purines per 100 g', 'Serving', 'Purines per serving', 'Source']}>{[...MUSH].sort((a, b) => a.mg - b.mg).map((m) => (<Row key={m.k}><td className={td} style={strong}>{m.name}</td><td className={td}>{m.mg} mg</td><td className={td}>{m.serve}, {m.g} g</td><td className={td} style={strong}>{fx((m.mg * m.g) / 100)} mg</td><td className={td}><A href={m.src === 'JP' ? JP : N24}>{m.src === 'JP' ? 'Gout Foundation, Japan' : 'Nutrients, 2024'}</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="compare">How Do Mushrooms Compare With Other Foods?</H2>
        <P><B>White mushrooms sit next to spinach. Oyster mushrooms sit next to chicken breast.</B> These are weights before cooking, 100 g each.</P>
        <Table head={['Food, 100 g', 'Purines']}>{all.map((f) => (<Row key={f.name} mark={f.mush}><td className={td} style={f.mush ? strong : undefined}>{f.name}</td><td className={td}>{f.mg} mg</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="studies">What Do Studies Say About Mushrooms and Gout?</H2>
        <P><B>The evidence points away from vegetables and toward meat and seafood, but almost none of it is about mushrooms themselves.</B></P>
        <Bullets>
          <li><B><A href={CHOI}>Choi, 2004</A>:</B> 47,150 men, 12 years, 730 new cases of gout. Men who ate the most meat had 41% higher risk, and the most seafood 51% higher. Moderate intake of purine-rich vegetables was not linked to risk. No women took part.</li>
          <li><B><A href={ZHANG}>Zhang, 2012</A>:</B> 633 people who already had gout. The highest purine intake over two days went with almost five times the odds of a flare compared with the lowest. The link was much weaker for purines from plants than from animals, but it was there.</li>
          <li><B><A href={NJ}>Nutrition Journal, 2023</A>:</B> mushrooms and high uric acid. No link in 5,778 Americans. In Japan, men under 65 who ate the most had lower odds (0.55, range 0.31 to 0.99). No link in women.</li>
          <li><B><A href={ACR}>American College of Rheumatology, 2020</A>:</B> conditionally recommends that people with gout limit purines. It rates the certainty as low.</li>
        </Bullets>
        <P>None of these studies shows that mushrooms treat or prevent gout. Do not change your diet or your medicine because of them without asking your doctor.</P>
      </Section>
      <Section>
        <H2 id="dried">Are Dried Mushrooms Worse for Gout?</H2>
        <P><B>Weight for weight they hold far more purines, but you use far less.</B> Four dried shiitake weigh about 15 g and hold about {fx(per('dshiitake'))} mg. Soaking and boiling also shift purines into the liquid, <A href={BOIL}>a 2022 lab study</A> found. If your doctor has set you a purine limit, count the broth too. For soaking amounts, see <To slug="/how-to-rehydrate-dried-mushrooms">how to rehydrate dried mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Purines:</B> <A href={JP}>Gout and Uric Acid Foundation of Japan</A> and <A href={N24}>Nutrients, 2024</A>, Table 1. Both use values measured by the same research group. The two tables print slightly different figures for some foods. USDA and NIH publish a purine database too. We could not open the official file, so none of its values are used here.</li>
          <li><B>Daily limit:</B> the {LIMIT} mg figure is the Japanese recommendation, as given by <A href={KAN}>Kaneko and colleagues, 2014</A>.</li>
          <li><B>Serving weights:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>. Where USDA gives no cup weight, we use 100 g.</li>
          <li><B>Read on:</B> {longDate(CHECKED)}. For the Choi and Zhang studies we read the published abstracts.</li>
          <li><B>Limits:</B> other laboratories can report higher or lower numbers for the same mushroom. The tables have no value for cremini, portobello, morel, chanterelle or lion&apos;s mane.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>This page is general information, not medical advice.</B> If you have gout, kidney disease or high uric acid, ask your doctor or dietitian before you change what you eat.</P>
    </ToolShell>
  )
}
