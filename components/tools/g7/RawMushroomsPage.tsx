import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsRawCheck from '@/components/tools/g7/KsRawCheck'
import { RAW_ROWS, AGARITINE, RS, RAW_CHECKED } from '@/components/tools/g7/KsRawData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const COLOR: Record<string, string> = { ok: 'var(--text-primary)', care: '#8a5a00', no: '#b42318' }
const cookRows = RAW_ROWS.filter((r) => r.mark !== 'ok').length
const DESC = `Can you eat raw mushrooms? White button types, yes. Shiitake, enoki and morels, no: raw morels made 51 people ill in 2023. Check ${RAW_ROWS.length} types with sources.`
const faq: Faq[] = [
  { q: 'Can you eat mushrooms raw?', a: 'White button, cremini and portobello mushrooms are widely eaten raw, and no US food agency advises against it. Shiitake, enoki, morels, dried wood ear and every wild mushroom should be cooked. University of Illinois Extension goes further and does not recommend any specialty mushroom raw.' },
  { q: 'Is it OK to eat raw mushrooms in a salad?', a: 'Raw white button or cremini slices in a salad are a common food. Wash them under running water first, which is the FDA advice for all produce. Raw is also when their agaritine is highest, and cooking lowers it, so people who want to limit that compound cook them.' },
  { q: 'Can you eat raw shiitake mushrooms?', a: 'It is not advised. Raw or undercooked shiitake can cause shiitake dermatitis, an itchy whip-like rash that starts 24 to 72 hours after eating. In a review of 50 published patients the rash cleared in about 12.5 days without treatment. Cook shiitake until hot all the way through.' },
  { q: 'Can you eat enoki mushrooms raw?', a: 'No. FDA traced two US Listeria outbreaks to enoki mushrooms, the first with 36 illnesses, 31 hospitalizations and 4 deaths. CDC and FDA advise people who are pregnant, 65 or older or have a weakened immune system to cook enoki thoroughly and avoid eating it raw.' },
  { q: 'What happens if you eat raw morels?', a: 'They can make you seriously ill. In March and April 2023, 51 people became ill after eating raw or barely cooked morels at one Montana restaurant. 3 were hospitalized and 2 died. Symptoms were vomiting and diarrhea that started about an hour after the meal.' },
  { q: 'Does cooking make wild mushrooms safe?', a: 'No. Cooking lowers the risk from edible species that upset the stomach when raw, such as morels and honey mushrooms. It does not remove the toxins of poisonous species: Colorado State University states that cooking or drying cannot reduce the toxicity of poisonous mushrooms.' },
  { q: 'Are raw mushrooms hard to digest?', a: 'Possibly harder than cooked ones, but the evidence is thin. Mushroom cell walls contain chitin and beta-glucans. One research group states that people lack the enzymes to break these down, while a pilot study found a chitin-digesting enzyme in the stomach juice of 20 of 25 people. No study we found compared raw with cooked mushrooms.' },
]
export const rawMushroomsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RawMushroomsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: RAW_CHECKED, crumb: 'Can You Eat Raw Mushrooms', faq, dataset: { name: 'Eating mushrooms raw: published findings by type', description: DESC, variables: ['Mushroom type', 'Raw, lightly cooked, cooked', 'Published basis', 'Agaritine left after cooking'], keywords: ['can you eat mushrooms raw', 'can raw mushrooms be eaten', 'raw mushrooms in salad'], creditTo: RS.fdaMorel } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Raw mushroom check by type', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Can You Eat Raw Mushrooms" badges={['Food Safety', 'Type Check', 'FDA and CDC sources']} updated={shortDate(RAW_CHECKED)} schema={schema}>
      <P><B>You can eat white button, cremini and portobello mushrooms raw, but {cookRows} of the {RAW_ROWS.length} kinds we checked should be cooked, and raw morels made 51 people ill at one restaurant in 2023.</B> The reason differs by type: a rash from shiitake, Listeria on enoki, unknown toxins in morels, and plain caution for the rest. Pick a type to see what is published.</P>
      <KsRawCheck />
      <Takeaways>
        <li><B>White button family:</B> widely eaten raw. Marketed mushrooms hold 200 to 500 mg of agaritine per kg, and 1 minute in a microwave left 35% of it.</li>
        <li><B>Morels:</B> 51 ill, 3 hospitalized, 2 deaths after raw and barely cooked morels in Montana, 2023.</li>
        <li><B>Enoki:</B> 2 US Listeria outbreaks. FDA found Listeria in 43% of sampled enoki from Korea.</li>
        <li><B>Shiitake:</B> a rash 24 to 72 hours after raw or undercooked shiitake. 22% of reviewed cases followed light cooking.</li>
        <li><B>Wild mushrooms:</B> never raw, and cooking does not fix a poisonous one.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Which Mushrooms Can Be Eaten Raw?</H2>
        <P><B>Only the white button family and canned mushrooms pass without a warning.</B> Every row links the papers or agency pages behind it.</P>
        <Table head={['Mushroom', 'Raw?', 'What is published', 'Sources']}>{RAW_ROWS.map((r) => (<Row key={r.k}><td className={td} style={{ minWidth: 130 }}><span style={strong}>{r.l}</span><span className="block text-xs italic">{r.latin}</span></td><td className={td} style={{ color: COLOR[r.mark], fontWeight: 600, minWidth: 120 }}>{r.answer}</td><td className={td} style={{ minWidth: 240 }}>{r.basis}</td><td className={td} style={{ minWidth: 120 }}>{r.src.map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{s.t}</A></span>))}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="agaritine">How Much Does Cooking Lower Agaritine in Button Mushrooms?</H2>
        <P><B>By about a quarter to nearly nine tenths, depending on the method.</B> Agaritine is a natural compound in the Agaricus family that caused concern in rodent studies. <A href={RS.schulzova}>Schulzova and colleagues (2002)</A> measured how much survives in the kitchen. The bars show the share of the starting amount still in the mushroom.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {AGARITINE.map((x) => (<div key={x.t} className="py-1 text-sm"><div className="flex justify-between gap-3"><span style={{ color: 'var(--text-primary)' }}>{x.t}{x.note ? <span style={{ color: 'var(--text-faint)' }}> ({x.note})</span> : null}</span><span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{x.left}%</span></div><div style={{ height: 10, background: 'var(--bg-secondary)', borderRadius: 5 }}><div style={{ width: `${x.left}%`, height: 10, background: 'var(--accent)', borderRadius: 5 }} /></div></div>))}
          <p className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>Share of agaritine left, fresh and uncooked = 100%. The study tested Agaricus bitorquis and A. hortensis bought in Prague. The authors say the levels agree with the common button mushroom.</p>
        </div>
        <P>Canning goes furthest: a <A href={RS.andersson}>1999 survey of 35 canned brands</A> found 14.9 to 18.1 mg per kg on average, more than 10 times below fresh. Drying is not cooking, though. Air-dried mushrooms kept 76 to 82% in the 2002 study.</P>
        <P>Does it matter for people? Reviewers disagree. <A href={RS.roupas}>Roupas and colleagues (2010)</A> concluded that agaritine from cultivated mushrooms &quot;poses no known toxicological risk to healthy humans&quot;; the repository record for that review lists funding from the Mushroom and Health Global Initiative. <A href={RS.lagrange}>Lagrange and Vernoux (2020)</A> called that conclusion not very relevant to cancer risk and advised against raw button mushrooms, while noting that no study has shown a cancer effect in people. No US agency has issued advice either way.</P>
      </Section>
      <Section>
        <H2 id="morels">Why Must Morels Be Cooked?</H2>
        <P><B>Because raw morels have put people in the hospital, and nobody has found the toxin.</B> <A href={RS.mmwr}>CDC&apos;s report on the 2023 Montana outbreak</A> counted 51 ill people, 45 of whom had eaten morels. The restaurant served them raw and marinated one day and barely cooked another. Symptoms began a median of 1 hour after the meal. Lab tests found no toxin and no germ, and six California restaurants that cooked morels from the same importer reported no illness.</P>
        <P><A href={RS.fdaMorel}>FDA&apos;s statement</A> is careful: proper cooking can reduce the risk, &quot;however there is no guarantee of safety even if cooking steps are taken&quot;. False morels are worse, since FDA says their toxins may remain even after cooking. Read <To slug="/morel-mushrooms">our morel guide</To> and <To slug="/how-to-clean-morels">how to clean morels</To> before you cook any.</P>
      </Section>
      <Section>
        <H2 id="enoki">Why Do Enoki and Shiitake Need Heat?</H2>
        <P><B>Enoki for germs, shiitake for a skin reaction.</B> The first US enoki outbreak ran from 2016 to 2019 and reached 17 states: <A href={RS.enoki2020}>36 illnesses, 31 hospitalizations, 4 deaths</A>. A <A href={RS.enoki2022}>second outbreak</A> sickened 5 people in 4 states, all hospitalized. FDA then sampled imports and found Listeria in 43% of enoki from Korea and 15% from China, which is why both countries are under an <A href={RS.alert}>import alert</A>. Current recalls are on our <To slug="/mushroom-recall">mushroom recall tracker</To>, and cooking steps in <To slug="/how-to-cook-enoki-mushrooms">how to cook enoki</To>.</P>
        <P>Shiitake dermatitis looks like whip marks and itches badly. A <A href={RS.nguyen}>systematic review of 50 patients</A> found the streaked rash in 98% and itching in 78%. The suspected cause, lentinan, breaks down with heat, which is why thorough cooking prevents most cases. It is a reaction to a compound, not a classic food allergy: see <To slug="/mushroom-allergy">mushroom allergy</To> for the difference.</P>
      </Section>
      <Section>
        <H2 id="digest">Are Raw Mushrooms Harder to Digest?</H2>
        <P><B>Probably somewhat, but no study has measured raw against cooked.</B> Mushroom cell walls are built from chitin and beta-glucans. The authors of a <A href={RS.hess}>2018 feeding trial</A> state that humans lack the enzymes to break these down, and they found undigested mushroom in some volunteers&apos; stool even though the mushrooms were roasted. A <A href={RS.paoletti}>2007 pilot study</A> complicates that: it found a chitin-digesting enzyme in the gastric juice of 20 of 25 people tested.</P>
        <P>So cooking is not needed to &quot;unlock&quot; anything proven, and the case for cooking rests on the safety findings above. Times and temperatures are in <To slug="/how-long-to-cook-mushrooms">how long to cook mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Agaritine:</B> <A href={RS.schulzova}>Schulzova 2002</A> (full text), <A href={RS.schulzova2009}>Schulzova 2009</A>, <A href={RS.andersson}>Andersson 1999</A> and <A href={RS.roupas}>Roupas 2010</A> (abstracts), <A href={RS.lagrange}>Lagrange and Vernoux 2020</A> (full text).</li>
          <li><B>Morels:</B> <A href={RS.mmwr}>CDC MMWR, 2024</A>; <A href={RS.fdaMorel}>FDA investigation page</A> (July 19, 2023); <A href={RS.tesfai}>Tesfai and colleagues 2025</A>.</li>
          <li><B>Enoki and wood ear:</B> FDA outbreak pages for <A href={RS.enoki2020}>2020</A> and <A href={RS.enoki2022}>2022</A>, <A href={RS.alert}>Import Alert 25-21</A>, <A href={RS.strategy}>FDA prevention strategy</A>, <A href={RS.viazis}>Viazis and colleagues 2025</A>.</li>
          <li><B>Shiitake:</B> <A href={RS.nguyen}>Nguyen 2017</A> (abstract), <A href={RS.bergamo}>Bergamo 2026</A>, <A href={RS.gofman}>Gofman 2024</A>, <A href={RS.namaSyn}>North American Mycological Association</A>.</li>
          <li><B>Other types and wild mushrooms:</B> <A href={RS.illinois}>University of Illinois Extension</A>, <A href={RS.namaSafe}>NAMA</A>, <A href={RS.mdc}>Missouri Department of Conservation</A>, <A href={RS.csu}>Colorado State University</A>, <A href={RS.produce}>FDA on produce</A>. All read on {longDate(RAW_CHECKED)}.</li>
          <li><B>Limits:</B> we found no human study of oyster, maitake, lion&apos;s mane or beech mushrooms eaten raw, and no agency statement for or against raw button mushrooms. Agaritine percentages come from one lab study. Case reports show what can happen, not how often.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Cooking never makes an unknown mushroom edible.</B> If you picked it yourself, get a name first: start with the <A href="/">free mushroom identifier</A>, then confirm with a local expert before it reaches a pan.</P>
    </ToolShell>
  )
}
