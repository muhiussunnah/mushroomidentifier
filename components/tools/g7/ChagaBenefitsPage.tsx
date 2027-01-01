import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuClaimGrid, { type Claim } from './SuClaimGrid'
import { BEST, HUMAN, LEVEL, MSK, CT } from './SuChagaData'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g7-chaga-benefits.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Count = { count: number; url: string }
type Reg = { nct: string; title: string; status: string; n: number; start: string; sponsor: string; arms: string[]; results: boolean }
const d = raw as unknown as { read: string; overall: Record<string, Count>; claims: Claim[]; registry: Reg[] }
const o = d.overall; const total = o.all.count; const trials = o.trialTagged.count; const animal = o.animal.count; const cells = o.cellOnly.count
const noise = o.raw.count - total; const read = longDate(d.read)
const claim = (k: string) => d.claims.find((c) => c.k === k) as Claim
const done = d.registry.find((r) => r.status === 'COMPLETED') as Reg; const open = d.registry.find((r) => r.status !== 'COMPLETED') as Reg
const STATUS: Record<string, string> = { COMPLETED: 'Completed', RECRUITING: 'Recruiting' }
const DESC = `Chaga benefits, counted: ${total} PubMed papers, ${trials} tagged as human trials, ${animal} on animals and ${cells} on cells alone. An evidence check for ${d.claims.length} claims.`
const faq: Faq[] = [
  { q: 'What are the benefits of chaga?', a: `None has been shown in a human trial. PubMed holds ${total} papers on chaga and tags ${trials} of them as a clinical trial. The benefits you read about, for cancer, immunity, blood sugar and inflammation, come from ${animal} papers that mention animal tests and ${cells} on cells alone. Memorial Sloan Kettering says the safety and efficacy of chaga have yet to be evaluated in clinical studies.` },
  { q: 'What is chaga?', a: 'Chaga is the hard, black growth that the fungus Inonotus obliquus forms on birch trees in cold climates. Memorial Sloan Kettering notes that the conk is part birch wood and part fungal mycelium. It is sold as chunks and powder for tea, and as capsules and extracts.' },
  { q: 'What is chaga good for?', a: `Nothing has been proven in people. It is a traditional tea in Russia and northern Europe. In mice it has shrunk tumors, lowered blood sugar and eased colitis, and ${claim('cancer').all} papers mention cancer. Results in mice often do not carry over to people, so these are leads, not benefits.` },
  { q: 'Does chaga help with cancer?', a: `There is no human trial. ${claim('cancer').all} PubMed papers on chaga mention cancer or tumors: ${claim('cancer').animal} name animal tests and ${claim('cancer').cellOnly} only cells. In one mouse study tumors were 60% smaller. No study has tested whether chaga helps a person with cancer, and it is not an approved treatment.` },
  { q: 'Does chaga lower blood sugar?', a: `It has in diabetic mice, in ${claim('sugar').animal} papers that mention animal tests, but no human trial exists. Memorial Sloan Kettering warns that chaga added to the effect of blood-sugar-lowering agents in lab tests. If you take diabetes medicine, ask your doctor before using it.` },
  { q: 'Is chaga safe to take every day?', a: 'Nobody has tested that in a trial. Chaga is very high in oxalate, and three published cases describe kidney damage in people who swallowed chaga powder daily for months or years. Memorial Sloan Kettering also tells people on blood thinners such as warfarin to talk with their healthcare provider first.' },
  { q: 'Are any human trials of chaga under way?', a: `Two studies on ClinicalTrials.gov list chaga as one of several supplements tested. One with ${done.n} adults is marked completed and has posted no results. One with ${open.n} adults was recruiting when we checked on ${read}.` },
]
export const chagaBenefitsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ChagaBenefitsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: 'Chaga Benefits', faq, dataset: { name: 'Chaga (Inonotus obliquus) research counted by claim and by kind of study', description: DESC, variables: ['Claimed benefit', 'PubMed papers', 'Papers that mention animal tests', 'Papers on cells only', 'Papers tagged as clinical trial', 'Best study found'], keywords: ['chaga benefits', 'what is chaga', 'health benefits of chaga mushrooms', 'chaga human trials'], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Chaga evidence check', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Chaga Benefits" badges={['Evidence Check', `${total} papers counted`, `${trials} human trials`]} updated={shortDate(d.read)} schema={schema}>
      <P><B>No benefit of chaga has been shown in a human trial: of {total} PubMed papers on chaga, {trials} are tagged as a clinical trial.</B> What exists is lab work. {animal} of the papers mention tests in mice, rats or other animals, and {cells} mention cells only. So the benefits of chaga you see listed, from immune support to cancer, are findings in animals and dishes that nobody has yet confirmed in people. Pick a claim below to see the count behind it and the best study we found.</P>
      <SuClaimGrid claims={d.claims} total={total} />
      <Takeaways>
        <li><B>{trials} of {total}</B> chaga papers on PubMed are tagged as a clinical trial or a randomized trial.</li>
        <li><B>Cancer is the most studied claim:</B> {claim('cancer').all} papers, {claim('cancer').animal} with animals, {claim('cancer').cellOnly} with cells only, none in patients.</li>
        <li><B>{HUMAN.length} published studies involved people or their cells.</B> Two gave a mix with chaga in it, and one treated blood cells in a dish.</li>
        <li><B>2 registered trials</B> list chaga as one of several supplements. The completed one, with {done.n} adults, has posted no results.</li>
        <li><B>The known harm is to kidneys:</B> 3 case reports after daily chaga powder. See the oxalate table on our <To slug="/chaga-tea">chaga tea page</To>.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="grid">What Is the Best Evidence for Each Chaga Benefit?</H2>
        <P><B>For all {d.claims.length} claims the best evidence is a study in animals or cells.</B> The counts are PubMed papers whose title or summary names the topic. One paper can count under several.</P>
        <Table head={['Claimed benefit', 'Papers', 'Animal', 'Cells only', 'Human trials', 'Best evidence found', 'The study']}>{d.claims.map((c) => { const b = BEST.find((x) => x.k === c.k); return (
          <Row key={c.k}><td className={td} style={{ ...strong, minWidth: 120 }}><A href={c.url}>{c.name}</A></td><td className={td}>{c.all}</td><td className={td}>{c.animal}</td><td className={td}>{c.cellOnly}</td><td className={td} style={strong}>{c.trialTagged}</td><td className={td} style={{ minWidth: 120 }}>{b ? LEVEL[b.level] : 'None'}</td><td className={td} style={{ minWidth: 280 }}>{b ? <>{b.what}. {b.found} <A href={b.u}>{b.s}</A>. {b.size}.</> : 'No study found'}</td></Row>) })}</Table>
        <P>We picked one study per claim to show what the work looks like. They are examples, not a ranking, and most summaries do not say how many animals were used.</P>
      </Section>
      <Section>
        <H2 id="human">Has Chaga Ever Been Tested in People?</H2>
        <P><B>Not on its own.</B> We found {HUMAN.length} published studies where people, or cells taken from people, met chaga. None can tell you what chaga does in a person.</P>
        <Table head={['Study', 'Who', 'What was given', 'Why it does not settle anything']}>{HUMAN.map((h) => (<Row key={h.id}><td className={td} style={{ minWidth: 150 }}><span className="block" style={strong}>{h.kind}</span>{h.id === 'dts' ? <>{h.s}, PubMed 28462133</> : <A href={h.u}>{h.s}</A>}</td><td className={td} style={{ minWidth: 110 }}>{h.people}</td><td className={td} style={{ minWidth: 200 }}>{h.what}</td><td className={td} style={{ minWidth: 200 }}>{h.why}</td></Row>))}</Table>
        <P><B>Registered trials.</B> ClinicalTrials.gov lists two studies with a chaga arm, as of {read}:</P>
        <Table head={['Study', 'People', 'Status', 'Arms', 'Sponsor', 'Results posted']}>{d.registry.map((r) => (<Row key={r.nct}><td className={td} style={{ minWidth: 170 }}><A href={`${CT}${r.nct}`}>{r.title}</A><span className="block text-xs">{r.nct}, started {r.start.slice(0, 4)}</span></td><td className={td}>{r.n}</td><td className={td}>{STATUS[r.status] ?? r.status}</td><td className={td} style={{ minWidth: 200 }}>{r.arms.join(', ')}</td><td className={td}>{r.sponsor}</td><td className={td}>{r.results ? 'Yes' : 'No'}</td></Row>))}</Table>
        <P>Both test chaga next to other supplements, and neither is sponsored by a university or hospital. A third entry named chaga only as the comparison substance and was withdrawn before it enrolled anyone.</P>
      </Section>
      <Section>
        <H2 id="what">What Is Chaga?</H2>
        <P><B>Chaga is the black, cracked growth that the fungus Inonotus obliquus forms on birch trees in cold climates.</B> It looks like a lump of burnt charcoal. <A href={MSK}>Memorial Sloan Kettering</A> points out that the conk used as a remedy is made of wood from the tree together with the mycelium of the fungus. So it is not a mushroom with a cap and gills, and not all of it is fungus.</P>
        <P>People steep chunks or powder as a tea, a folk remedy in Russia and northern Europe. It is also sold in capsules and as extract powder. Our <A href="/inonotus-obliquus-chaga">chaga field guide</A> shows how to recognize it, and <To slug="/chaga-look-alikes">chaga look-alikes</To> covers the burls and other growths that get mistaken for it.</P>
      </Section>
      <Section>
        <H2 id="msk">What Does Memorial Sloan Kettering Say About Chaga?</H2>
        <P><B>That lab findings exist and human proof does not.</B> Its <A href={MSK}>chaga monograph</A>, updated December 3, 2025, lists antitumor, antiviral, antidiabetic, antioxidant and anti-inflammatory effects from preclinical studies, then says: &quot;But the safety and efficacy of chaga have yet to be evaluated in clinical studies.&quot;</P>
        <Bullets>
          <li><B>Uses it names for patients:</B> to boost the immune system and to reduce inflammation, with the note that chaga &quot;also has other uses that haven&apos;t been studied by doctors to see if they work&quot;.</li>
          <li><B>Blood thinners:</B> a chaga extract slowed platelet clumping in mice. Patients on warfarin are told to talk with their healthcare provider, because chaga may raise the risk of bleeding.</li>
          <li><B>Diabetes medicine:</B> in lab tests chaga added to the blood-sugar-lowering effect. The clinical meaning is not known.</li>
          <li><B>Kidneys:</B> the page for professionals lists three cases of kidney damage after chaga powder. The patient page says there are no reports of side effects, so read both parts.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="safety">Is Chaga Safe?</H2>
        <P><B>The one documented harm is kidney damage from oxalate, in people who swallowed chaga powder every day.</B> PubMed holds {o.caseReport.count} case reports on chaga, and all three describe this. Chaga powders measured in one of them held 2.8 to 14.2 g of oxalate per 100 g. Our <To slug="/chaga-tea">chaga tea page</To> has the oxalate table, the three cases and a brew calculator, so we do not repeat them here.</P>
        <P>With no human trials, there is also no tested amount, no tested length of use and no safety data for pregnancy. If you have kidney disease or stones, take a blood thinner or diabetes medicine, or have surgery planned, ask your doctor first. For cautions across mushroom products, see <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Search:</B> <A href={o.all.url}>PubMed</A>, {read}. The words chaga or Inonotus obliquus in the title or summary give {o.raw.count} records. {noise} of them never name a fungus, mushroom or birch, and most of those are about Chagas disease, an infection with a similar name. We left them out, which leaves {total}.</li>
          <li><B>Human trials:</B> <A href={o.trialTagged.url}>the same search limited to PubMed&apos;s clinical trial and randomized trial tags</A>: {trials}. A looser search for words such as patients, volunteers or placebo gave {o.humanWords.count} records, which we read one by one.</li>
          <li><B>Animal and cell counts:</B> papers whose title or summary names mice, rats, other animals or &quot;in vivo&quot; ({animal}), and papers that name cells or &quot;in vitro&quot; but no animal ({cells}). {o.review.count} more are reviews. These are word counts, not a reading of every paper.</li>
          <li><B>Registry:</B> <A href="https://clinicaltrials.gov/">ClinicalTrials.gov</A>, searched {read} by intervention. Its search also returns Chagas disease studies, so we kept only entries that name the fungus.</li>
          <li><B>Limits:</B> PubMed tags can miss a trial, and research in Russian or Chinese journals outside PubMed is not counted. We worked from summaries, not full papers.</li>
        </Bullets>
        <P>How does chaga compare with other mushrooms? <To slug="/functional-mushrooms">Functional mushrooms by human trial count</To> puts 15 of them side by side.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Before You Try Chaga</H2><P>This page reports what studies have and have not shown. It is not medical advice. Chaga is not a treatment for cancer or any other disease, and it should not delay care from a doctor. If you gather it yourself, have an expert confirm the find first, and compare it with the <A href="/">free mushroom identifier</A>.</P></Section>
    </ToolShell>
  )
}
