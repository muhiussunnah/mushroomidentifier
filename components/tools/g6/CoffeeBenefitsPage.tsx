import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import TrialFilter from './TrialFilter'
import { TRIALS, READ, type Trial, type Result } from './trials'
import { COFFEES } from './lionsCoffee'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const N = TRIALS.length; const by = (r: Result, l: Trial[] = TRIALS) => l.filter((t) => t.r === r).length
const claim = (c: string) => TRIALS.filter((t) => t.c.includes(c)); const mush = (m: string) => TRIALS.filter((t) => t.m.includes(m)).length
const sizes = TRIALS.map((t) => t.n).filter((x): x is number => x !== null).sort((a, b) => a - b); const mid = sizes[Math.floor(sizes.length / 2)]
const printed = COFFEES.filter((c) => c.lm); const lo = Math.min(...printed.map((c) => c.lm as number)); const hi = Math.max(...printed.map((c) => c.lm as number))
const focus = claim('focus'); const energy = claim('energy'); const sleep = claim('sleep'); const imm = claim('immunity'); const stress = claim('stress'); const read = longDate(READ)
const DESC = `Mushroom coffee benefits, checked: ${N} placebo-controlled human trials of the mushrooms inside, ${by('better')} with a clear gain, and none that tested mushroom coffee itself.`
const faq: Faq[] = [
  { q: 'Is mushroom coffee good for you?', a: `Nobody has shown that it is better for you than regular coffee. We found no human trial of mushroom coffee as a drink. The mushrooms inside have ${N} small placebo-controlled trials, and ${by('better')} of them showed a clear gain. For most healthy adults it is a cup of coffee with a small amount of mushroom.` },
  { q: 'What are the benefits of mushroom coffee?', a: 'The one you can count on is often less caffeine, if you choose a brand that prints a low number. Claims about focus, energy, sleep, immunity and stress rest on small trials of mushroom capsules or powders, mostly at higher amounts than a cup of coffee holds.' },
  { q: 'Does mushroom coffee help you focus?', a: `It may, a little, but the proof is thin. Of ${focus.length} trials that measured focus or memory, ${by('better', focus)} showed a clear gain, ${by('mixed', focus)} were mixed and ${by('none', focus)} found nothing. Caffeine is the simpler reason for a sharper morning.` },
  { q: 'Does mushroom coffee boost your immune system?', a: `That is not shown. Trials of cordyceps and reishi changed immune cell counts in blood samples. None of the ${imm.length} trials in our table showed that healthy people got sick less often.` },
  { q: 'Is there mushroom coffee research on weight loss?', a: 'We found no placebo-controlled trial that tested mushroom coffee for weight loss. Treat that claim as advertising until a trial exists.' },
  { q: 'How long does mushroom coffee take to work?', a: 'Nobody has timed the drink itself. The mushroom trials with a gain ran for 4 to 16 weeks of daily use, and in one of them the gain faded within 4 weeks of stopping.' },
]
export const coffeeBenefitsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)
const AMT: [string, string, string, string][] = [
  ["Lion's mane", '1,000 to 10,000 mg a day', `${lo} to ${hi} mg, printed by ${printed.length} of the ${COFFEES.length} coffees we read`, 'Two to twelve cups or more to match'],
  ['Cordyceps', '1,000 to 4,000 mg a day', '500 mg (Nootropics Depot), 562 mg (MUD\\WTR)', 'About two to eight cups to match'],
  ['Reishi', '500 to 6,000 mg a day', '100 mg extract (Om), 562 mg (MUD\\WTR)', 'From about one cup to well over ten'],
  ['Turkey tail', '12,000 mg a day, mixed with agarikon', 'Never printed alone on a label we read', 'Cannot be worked out'],
  ['Chaga', 'No trial of chaga alone found', '250 mg (VitaCup, Four Sigmatic), 562 mg (MUD\\WTR)', 'Nothing to compare with'],
]

export default function CoffeeBenefitsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const line = (l: Trial[]) => `${l.length} trials: ${by('better', l)} with a clear gain, ${by('mixed', l)} mixed, ${by('none', l)} with no benefit${by('lab', l) ? `, ${by('lab', l)} that only looked at lab markers` : ''}`
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Mushroom Coffee Benefits', faq, dataset: { name: 'Placebo-controlled human trials of the mushrooms used in mushroom coffee', description: DESC, variables: ['Mushroom', 'Participants', 'Daily amount', 'Length', 'Outcome', 'Result', 'PubMed ID'], keywords: ['mushroom coffee benefits', 'is mushroom coffee good for you', "lion's mane trials"], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Coffee Benefits" badges={['Trial Filter', `${N} human trials`]} updated={shortDate(READ)} schema={schema}>
      <P><B>No human trial we found has tested mushroom coffee itself, so its benefits are not proven.</B> What exists are {N} small placebo-controlled trials of the mushrooms inside it. Of those, {by('better')} showed a clear gain, {by('mixed')} were mixed, {by('none')} found no benefit and {by('lab')} only looked at lab markers. We read the summary of each one and put them in the table below.</P>
      <Takeaways>
        <li><B>Trials of mushroom coffee as a drink: 0.</B> The studies used capsules, powders, extracts, a few drinks or baked goods.</li>
        <li><B>Small groups.</B> The middle trial had {mid} people. The largest had {sizes[sizes.length - 1]}.</li>
        <li><B>Focus</B> is the claim you see most, and only {by('better', focus)} of {focus.length} trials showed a clear gain.</li>
        <li><B>Chaga</B> has no placebo-controlled trial of its own that we could find.</li>
        <li><B>Amounts differ.</B> Most trials used 1,000 mg a day or more. Coffees that print lion&apos;s mane list {lo} to {hi} mg a cup.</li>
      </Takeaways>
      <Section>
        <H2 id="trials">What Did the Human Trials Find?</H2>
        <P><B>Choose a mushroom or a claim and the table shows only the trials that fit.</B> Each row links to the study on PubMed. &quot;Lab markers only&quot; means blood or muscle samples changed, but nobody measured whether people felt or did better.</P>
        <TrialFilter />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="good">Is Mushroom Coffee Good for You?</H2>
        <P><B>It is regular coffee with a small amount of mushroom, and there is no proof that it does more for you than plain coffee.</B> The <A href="https://health.clevelandclinic.org/mushroom-coffee-should-you-be-drinking-it">Cleveland Clinic</A> also says there is little research behind the health claims. Here is how each claim holds up in our table:</P>
        <Bullets>
          <li><B>Focus and memory:</B> {line(focus)}. The best results came from older adults, not from healthy students.</li>
          <li><B>Energy and exercise:</B> {line(energy)}. Trained cyclists got nothing from 3,000 mg a day of cordyceps.</li>
          <li><B>Sleep:</B> {line(sleep)}. One of them favored the placebo.</li>
          <li><B>Immunity:</B> {line(imm)}. A change in immune cells is not the same as fewer colds.</li>
          <li><B>Stress and mood:</B> {line(stress)}. In one of them every group improved, placebo included.</li>
        </Bullets>
        <P>The FDA has not approved any medicinal mushroom to treat a disease, as the <A href="https://www.cancer.gov/about-cancer/treatment/cam/hp/mushrooms-pdq">National Cancer Institute</A> notes.</P>
      </Section>
      <Section>
        <H2 id="amounts">Is There Enough Mushroom in the Cup?</H2>
        <P><B>Usually less than the trials used.</B> This compares the daily amounts in the trials with what coffee makers print per cup. An extract and a plain powder are not equal gram for gram, so read it as a rough guide.</P>
        <Table head={['Mushroom', 'Amount in the trials', 'Printed per cup', 'Simple math']}>{AMT.map(([a, b, c, d]) => (<Row key={a}><td className={td} style={strong}>{a}</td><td className={td}>{b}</td><td className={td}>{c}</td><td className={td}>{d}</td></Row>))}</Table>
        <P>Many brands print only a total for all their mushrooms, or nothing at all. See <To slug="/lions-mane-coffee">lion&apos;s mane coffee, brand by brand</To> for the labels and a cup calculator. Extra cups also mean extra caffeine, so do not drink more just to reach a trial amount.</P>
      </Section>
      <Section>
        <H2 id="caffeine">Is Less Caffeine the Real Benefit?</H2>
        <P><B>It can be, if your brand prints a low number.</B> Several mushroom coffees list about 45 to 50 mg a cup, which can suit you if regular coffee makes you jittery. Others print 120 to 150 mg, so the word mushroom does not tell you much. Compare brands in the <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To>. The other side of the story is on our page about <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Where:</B> <A href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</A> and <A href="https://clinicaltrials.gov/">ClinicalTrials.gov</A>, searched {read}. PubMed has one record that names mushroom coffee in people, a case report. The one registered study that came up was about juice.</li>
          <li><B>What counts:</B> trials with a placebo group, in adults, of a mushroom used in coffee, that measured something coffee sellers claim.</li>
          <li><B>Left out:</B> trials in people with cancer, kidney, liver or blood sugar disease, herb mixes, and trials with no placebo group.</li>
          <li><B>Limits:</B> we worked mostly from the published summaries. A small trial can miss a real effect or show a lucky one. Some were paid for by the maker, and we say so where we saw it.</li>
          <li><B>By mushroom:</B> cordyceps {mush('cord')}, reishi {mush('reishi')}, lion&apos;s mane {mush('lion')}, turkey tail {mush('turkey')}, chaga {mush('chaga')}. Trials of a blend count under each one.</li>
        </Bullets>
        <P>To see the fungi behind the label, read about <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane</A>, <A href="/cordyceps-militaris">cordyceps</A>, <A href="/inonotus-obliquus-chaga">chaga</A> and <A href="/trametes-versicolor-turkey-tail">turkey tail</A>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Before You Switch</H2><P>If you take blood thinners, diabetes medicine or immune-suppressing drugs, or you are pregnant, ask your doctor or pharmacist first. This page reports what studies found. It is not medical advice.</P></Section>
    </ToolShell>
  )
}
