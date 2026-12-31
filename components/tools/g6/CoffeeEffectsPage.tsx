import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CautionCheck from './CautionCheck'
import { COFFEE_CASES } from './cautions'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g6-coffee-effects.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { id: string; date: string; p: string; others: number; r: string[]; g: string[]; hosp: boolean; life: boolean; old: boolean }
const data = raw as unknown as { read: string; fdaUpdated: string; groups: [string, number][]; brands: [string, number][]; years: [string, number][]; rows: R[] }
const rows = data.rows; const n = rows.length; const recent = rows.filter((x) => !x.old); const old = rows.filter((x) => x.old)
const grp = (k: string) => data.groups.find((x) => x[0] === k)?.[1] ?? 0
const hosp = rows.filter((x) => x.hosp).length; const alone = rows.filter((x) => x.others === 0).length
const ryze = rows.filter((x) => x.p.startsWith('RYZE')); const count = (l: R[], k: string) => l.filter((x) => x.g.includes(k)).length
const top = data.groups[0][1]; const read = longDate(data.read); const upd = longDate(data.fdaUpdated)
const since = recent.map((x) => x.date.slice(0, 4)).sort()[0]
const DESC = `Mushroom coffee side effects in ${n} FDA reports: ${grp('Stomach and gut')} name stomach trouble and ${grp('Liver')} the liver. Published cases, plus a checker for medicines and conditions.`
const faq: Faq[] = [
  { q: 'What are the side effects of mushroom coffee?', a: `The ones people report to the FDA most are nerves, mood or sleep trouble (${grp('Nerves, mood or sleep')} of ${n} reports), stomach upset (${grp('Stomach and gut')}) and liver problems (${grp('Liver')}). The caffeine alone can cause jitters, a fast heartbeat and poor sleep. Reports are not proof of cause.` },
  { q: 'What are the side effects of RYZE mushroom coffee?', a: `FDA files hold ${ryze.length} reports that list a RYZE coffee as the suspected product. They name stomach upset in ${count(ryze, 'Stomach and gut')}, the liver in ${count(ryze, 'Liver')}, allergy or skin trouble in ${count(ryze, 'Allergy, skin or swelling')} and tiredness in ${count(ryze, 'Tiredness or feeling ill')}. The FDA has not confirmed that the coffee caused any of them.` },
  { q: 'Can mushroom coffee hurt your liver?', a: 'It is possible but not proven. Doctors have published several cases of liver injury in people who drank mushroom coffee, and most had other possible causes. Stop drinking it and call a doctor if you get dark urine, yellow eyes or skin, or strong tiredness.' },
  { q: 'Can mushroom coffee cause diarrhea or stomach pain?', a: `Some people report it. Diarrhea, nausea, vomiting or belly pain appear in ${grp('Stomach and gut')} of the ${n} FDA reports. Coffee, creamers and added fiber can also upset the stomach, so the mushrooms may not be the reason.` },
  { q: 'Who should not drink mushroom coffee without asking a doctor?', a: 'People who take blood thinners, diabetes medicine or immune-suppressing drugs, people with kidney or liver disease, anyone with surgery planned, and people who are pregnant or breastfeeding. The checker on this page shows the published reason for each.' },
  { q: 'How do I report a bad reaction to mushroom coffee?', a: 'Keep the package, write down the lot number and tell your doctor. Then report it to the FDA through its page on reporting a problem with food, or call the FDA consumer complaint coordinator for your state.' },
]
export const coffeeEffectsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

const ReportTable = ({ list }: { list: R[] }) => (
  <Table head={['Received', 'Product as named', 'What was reported', 'Hospital']}>{list.map((x) => (<Row key={x.id}><td className={`${td} whitespace-nowrap`}>{shortDate(x.date)}<span className="block text-xs">{x.id}</span></td><td className={td} style={strong}>{x.p}{x.others ? <span className="block text-xs font-normal">plus {x.others} other {x.others === 1 ? 'product' : 'products'}</span> : null}</td><td className={td}>{x.r.join(', ')}</td><td className={td}>{x.hosp ? 'Yes' : '-'}</td></Row>))}</Table>
)

export default function CoffeeEffectsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.read, crumb: 'Mushroom Coffee Side Effects', faq, dataset: { name: 'FDA adverse event reports that name a mushroom coffee', description: DESC, variables: ['Report number', 'Date received', 'Product', 'Reactions', 'Hospital stay'], keywords: ['mushroom coffee side effects', 'ryze side effects', 'mushroom coffee liver'], creditTo: 'https://open.fda.gov/apis/food/event/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Coffee Side Effects" badges={['Medicine Checker', `${n} FDA reports read`]} updated={shortDate(data.read)} schema={schema}>
      <P><B>We found {n} FDA reports of side effects that name a mushroom coffee. Stomach upset appears in {grp('Stomach and gut')} of them, liver problems in {grp('Liver')}, and nerves, mood or sleep trouble in {grp('Nerves, mood or sleep')}.</B> A report is a complaint, not a finding. It does not show that the coffee was the cause. We read every one, then added the cases doctors have published and the cautions for each mushroom.</P>
      <Takeaways>
        <li><B>{recent.length} of the {n} reports</B> came in since {since}. The other {old.length} are about older reishi (ganoderma) coffees.</li>
        <li><B>{hosp} reports</B> mention a hospital stay. In {alone}, the coffee was the only product listed.</li>
        <li><B>Liver:</B> doctors have published at least four cases of liver injury after mushroom coffee. Most had another possible cause.</li>
        <li><B>Caffeine still counts.</B> Jitters, a fast heartbeat and bad sleep can come from the coffee itself.</li>
        <li><B>Ask first</B> if you take blood thinners, diabetes medicine or immune-suppressing drugs.</li>
      </Takeaways>
      <Section>
        <H2 id="checker">Does Mushroom Coffee Mix With Your Medicine?</H2>
        <P><B>Pick your medicine or condition and tick the mushrooms on your label.</B> You get the published caution, how strong the evidence is, and the source.</P>
        <CautionCheck />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="fda">What Do the FDA Reports Say?</H2>
        <P><B>Number of reports that mention each kind of problem.</B> One report can count in more than one line.</P>
        <div className="rounded-2xl p-4 md:p-5 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {data.groups.map(([k, c]) => (
            <div key={k} className="grid items-center gap-x-3 py-1.5 text-sm grid-cols-[1fr_auto] md:grid-cols-[260px_1fr_40px]" style={{ borderTop: '1px solid var(--border)' }}>
              <span style={strong}>{k}</span>
              <span className="order-3 md:order-none col-span-2 md:col-span-1 rounded" style={{ height: 12, width: `${(c / top) * 100}%`, background: 'var(--accent)', display: 'block' }} />
              <span className="text-right" style={strong}>{c}</span>
            </div>))}
        </div>
        <P>The FDA says of this data: the information &quot;has not been scientifically or otherwise verified&quot; and it &quot;cannot be used to estimate incidence&quot; or risk. A big seller will collect more reports than a small one, so do not use the counts to rank brands.</P>
        <ReportTable list={recent} />
      </Section>
      <Section>
        <H2 id="ryze">What Do the Reports That Name RYZE Say?</H2>
        <P><B>{ryze.length} of the {n} reports list a RYZE coffee as the suspected product.</B> {count(ryze, 'Stomach and gut')} mention the stomach, {count(ryze, 'Liver')} the liver, {count(ryze, 'Allergy, skin or swelling')} allergy or skin, and {count(ryze, 'Tiredness or feeling ill')} tiredness. In {ryze.filter((x) => x.others > 0).length} of them the person had also used another product. The FDA has not said that RYZE caused any of these events. We left out one report about its hot cocoa and one where RYZE was only listed as something else the person used.</P>
        <P>Other names in the files: {data.brands.filter((x) => x[0] !== 'RYZE').map(([k, c]) => `${k} (${c})`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="cases">Which Cases Have Doctors Published?</H2>
        <P><B>We found six reports about mushroom coffee itself.</B> One person&apos;s story cannot prove cause, and most of these people had other risks. We show those too.</P>
        <Table head={['Problem', 'Who', 'Coffee use', 'Other possible causes', 'Outcome']}>{COFFEE_CASES.map((c) => (<Row key={c.u}><td className={td}><span style={strong}>{c.what}</span><span className="block text-xs"><A href={c.u}>{c.s}</A></span></td><td className={td}>{c.who}</td><td className={td}>{c.use}</td><td className={td}>{c.other}</td><td className={td}>{c.end}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="chaga">Is Chaga in Coffee Bad for Your Kidneys?</H2>
        <P><B>The known harm comes from large daily amounts of chaga powder, far more than most coffee labels list.</B> Chaga is very high in oxalate, which can form crystals in the kidneys. Three cases are published:</P>
        <Bullets>
          <li>A woman, 72, took <A href="https://pubmed.ncbi.nlm.nih.gov/23149251/">4 to 5 teaspoons a day for 6 months</A> and needed dialysis.</li>
          <li>A man, 69, took <A href="https://pubmed.ncbi.nlm.nih.gov/35451393/">10 to 15 grams a day for 3 months</A>, plus vitamin C.</li>
          <li>A man, 49, took <A href="https://pubmed.ncbi.nlm.nih.gov/32419395/">chaga powder for years</A> and ended with kidney failure.</li>
        </Bullets>
        <P>Coffee blends that print a total often stay near 2 grams for all their mushrooms together. If you have kidney disease or stones, that is still a question for your doctor. See our <A href="/inonotus-obliquus-chaga">chaga guide</A> for the fungus itself.</P>
      </Section>
      <Section>
        <H2 id="caffeine">Could It Just Be the Caffeine?</H2>
        <P><B>For some of these reports, it could be.</B> The FDA lists a fast heartbeat, higher blood pressure, poor sleep, anxiety, jitters, upset stomach, nausea and headache as signs of too much caffeine. Those overlap with many of the reports above. It cites 400 mg a day as an amount not usually linked with bad effects in most adults. Look up your brand in the <To slug="/mushroom-coffee-caffeine">mushroom coffee caffeine chart</To>, or read <A href="/can-mushroom-coffee-raise-blood-pressure">can mushroom coffee raise blood pressure</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>FDA reports:</B> <A href="https://open.fda.gov/apis/food/event/">openFDA food events</A>, read {read}, data updated by the FDA on {upd}. We searched more than 20 brand and product words and read each hit by hand. A report that uses another spelling could be missing.</li>
          <li><B>Counted:</B> only reports where a coffee or coffee-style mushroom drink is the suspected product. One names the brand and no product. A report of a liver mass is in the table but not in the liver count.</li>
          <li><B>FDA caution:</B> the agency says there is <A href="https://www.fda.gov/food/compliance-enforcement-food/cfsan-adverse-event-reporting-system-caers">no certainty that a suspected product caused a reaction</A>.</li>
          <li><B>Cases:</B> PubMed, Europe PMC and Crossref, searched {read}. Three are meeting abstracts, not full papers, and for one only the title is public.</li>
          <li><B>Drug cautions:</B> <A href="https://www.mskcc.org/cancer-care/diagnosis-treatment/symptom-management/integrative-medicine/herbs/search">Memorial Sloan Kettering, About Herbs</A>. Many rest on lab or animal work.</li>
          <li><B>Caffeine:</B> the <A href="https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much">FDA page on caffeine</A>.</li>
        </Bullets>
        <P>Older reishi coffee reports, for completeness:</P>
        <ReportTable list={old} />
        <P>Want the other side of the question? See <To slug="/mushroom-coffee-benefits">what the human trials found</To>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">When to Get Help</H2><P>Dark urine, yellow skin or eyes, trouble breathing, a swollen face or tongue, chest pain or black stools need a doctor the same day. Take the package with you. Bring a photo of the label if you no longer have it.</P></Section>
    </ToolShell>
  )
}
