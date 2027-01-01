import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuReportFilter, { type Report } from './SuReportFilter'
import { TRIAL_AE, CASES, TRIAL_PEOPLE, REVIEW, MSK, FDA_CAERS, OPENFDA, FDA_REPORT } from './SuLionData'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g7-lions-effects.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const d = raw as unknown as { read: string; fdaUpdated: string; allReports: number; named: number; n: number; also: number; alone: number; mix: number; hosp: number; life: number; dis: number; death: number; er: number; serious: number; ages: number[]; withAge: number; women: number; men: number; groups: [string, number][]; top: [string, number][]; years: [string, number][]; alsoHosp: number; rows: Report[] }
const n = d.n; const grp = (k: string) => d.groups.find((x) => x[0] === k)?.[1] ?? 0
const mood = grp('Mood, anxiety or sleep'); const nerve = grp('Headache, nerves or muscles'); const gut = grp('Stomach and gut'); const heart = grp('Heart, blood pressure or fainting'); const allergy = grp('Allergy, skin or swelling')
const top = d.groups[0][1]; const read = longDate(d.read); const upd = longDate(d.fdaUpdated)
const solo = d.rows.filter((r) => r.others === 0 && !r.mix).length
const recent = d.years.filter(([y]) => Number(y) >= 2023).reduce((a, [, c]) => a + c, 0)
const withEvents = TRIAL_AE.filter((t) => t.kind === 'some').length; const clean = TRIAL_AE.filter((t) => t.kind === 'none').length; const silent = TRIAL_AE.filter((t) => t.kind === 'silent').length
const li = TRIAL_AE[0]
const DESC = `Lion's mane side effects in ${n} FDA reports: ${mood} name mood, anxiety or sleep trouble and ${gut} stomach upset. Plus what ${TRIAL_AE.length} human trials and ${CASES.length} case reports recorded.`
const faq: Faq[] = [
  { q: "What are the side effects of lion's mane?", a: `In human trials the ones recorded were belly discomfort, nausea and skin rash, and they were uncommon. In the FDA's files, ${n} reports list a lion's mane product as the suspected cause: ${mood} mention mood, anxiety or sleep trouble, ${nerve} headache, nerve or muscle complaints and ${gut} stomach upset. A report is not proof that the product was the cause.` },
  { q: "Is lion's mane safe?", a: `No serious harm showed up in the ${TRIAL_AE.length} trials we read, which covered ${TRIAL_PEOPLE} people for up to 49 weeks. That is a small base, and ${silent} of those papers say little or nothing about side effects. Memorial Sloan Kettering calls lion's mane generally safe in food and tea and tells people to talk with their healthcare providers before taking supplements.` },
  { q: "Can lion's mane cause anxiety?", a: `Some people have told the FDA so. Anxiety is the single most reported reaction, in ${d.top.find((x) => x[0] === 'anxiety')?.[1] ?? 0} of the ${n} reports. No trial we read recorded more anxiety on lion's mane than on placebo, so the reports raise a question that nobody has tested.` },
  { q: "Can you be allergic to lion's mane?", a: 'Yes. One FDA report describes anaphylaxis with hives and a swollen face. A 1999 report describes an allergic skin reaction in a worker, and a 2003 case from Japan describes severe lung inflammation after four months of an extract. Anyone allergic to other mushrooms should be careful.' },
  { q: "Can lion's mane upset your stomach?", a: `It can. Diarrhea, vomiting or nausea appear in ${gut} of the ${n} FDA reports. In a 49-week trial, three people on lion's mane stopped because of belly discomfort, nausea or a rash.` },
  { q: "Does lion's mane interact with medicines?", a: "No interaction has been shown in people, and the Memorial Sloan Kettering page names no specific drug. That mostly reflects how little has been tested. Its advice is to talk with your healthcare providers before taking a lion's mane supplement." },
  { q: "How do I report a reaction to a lion's mane supplement?", a: 'Stop the product, keep the package and tell your doctor. The FDA asks consumers to file a report through its Safety Reporting Portal, choosing the voluntary report option. Give the brand, lot number and what happened.' },
]
export const lionsManeEffectsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LionsManeEffectsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: "Lion's Mane Side Effects", faq, dataset: { name: "FDA adverse event reports that name a lion's mane product", description: DESC, variables: ['Report number', 'Date received', 'Product as named', 'Reactions', 'Reaction group', 'Outcome', 'Other products listed'], keywords: ["lion's mane side effects", "lion's mane mushroom side effects", "is lion's mane safe"], creditTo: OPENFDA } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: "Lion's mane FDA report filter", url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Lion's Mane Side Effects" badges={['Report Filter', `${n} FDA reports read`, `${TRIAL_AE.length} trials checked`]} updated={shortDate(d.read)} schema={schema}>
      <P><B>The FDA holds {n} reports that name a lion&apos;s mane product as the suspected cause of a bad reaction. {mood} of them mention mood, anxiety or sleep trouble, {nerve} headache, nerve or muscle complaints, and {gut} stomach upset.</B> A report is a complaint from a user, a doctor or a maker. It does not show that lion&apos;s mane was the cause. In the {TRIAL_AE.length} human trials we read, side effects were few: belly discomfort, nausea and skin rash in the longest one.</P>
      <Takeaways>
        <li><B>{d.named} reports name lion&apos;s mane.</B> In {n} it is the suspected product. In the other {d.also} it was only something else the person took.</li>
        <li><B>{recent} of the {n}</B> came in from 2023 on.</li>
        <li><B>{d.hosp} reports</B> mention a hospital stay, {d.life} were marked life-threatening and {d.death} lists a death. The FDA confirmed none of them.</li>
        <li><B>{solo} reports</B> name a lion&apos;s mane product and nothing else. {d.mix} are about blends or gummies with other ingredients.</li>
        <li><B>Trials:</B> {withEvents} of {TRIAL_AE.length} recorded side effects, {clean} recorded none, and {silent} do not say. The largest had {Math.max(...TRIAL_AE.map((t) => t.n))} people.</li>
      </Takeaways>
      <Section>
        <H2 id="reports">What Do the FDA Reports on Lion&apos;s Mane Say?</H2>
        <P><B>Choose a kind of reaction to see the reports behind the number.</B> One report can sit in several groups. Product names are shown as the FDA file has them.</P>
        <SuReportFilter rows={d.rows} groups={d.groups} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="groups">Which Side Effects Are Reported Most?</H2>
        <P><B>Mood, anxiety or sleep trouble leads with {mood} of {n} reports.</B> Single reactions named most often: {d.top.slice(0, 6).map(([k, c]) => `${k} (${c})`).join(', ')}.</P>
        <div className="rounded-2xl p-4 md:p-5 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {d.groups.map(([k, c]) => (
            <div key={k} className="grid items-center gap-x-3 py-1.5 text-sm grid-cols-[1fr_auto] md:grid-cols-[260px_1fr_40px]" style={{ borderTop: '1px solid var(--border)' }}>
              <span style={strong}>{k}</span>
              <span className="order-3 md:order-none col-span-2 md:col-span-1 rounded" style={{ height: 12, width: `${(c / top) * 100}%`, background: 'var(--accent)', display: 'block' }} />
              <span className="text-right" style={strong}>{c}</span>
            </div>))}
        </div>
        <Table head={['Year received', 'Reports']}>{d.years.map(([y, c]) => (<Row key={y}><td className={td} style={strong}>{y}</td><td className={td}>{c}</td></Row>))}</Table>
        <Bullets>
          <li><B>Who:</B> {d.women} reports are about women and {d.men} about men. Where an age is given ({d.withAge} reports), it runs from {d.ages[0]} to {d.ages[2]}, with {d.ages[1]} in the middle.</li>
          <li><B>Heart and blood pressure:</B> {heart} reports, among them a racing or irregular heartbeat, fainting and both high and low blood pressure.</li>
          <li><B>Allergy:</B> {allergy} report, of anaphylaxis with hives and a swollen face.</li>
          <li><B>Blends:</B> two reports about &quot;nootropic&quot; mushroom gummies list hallucination. Those products hold other ingredients, so they say little about lion&apos;s mane itself.</li>
          <li><B>Possible repeats:</B> two pairs of reports list the same reactions a few days apart. The FDA removes duplicates when it detects them, so a pair may still be one event.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="limits">How Much Do These Reports Prove?</H2>
        <P><B>Not that lion&apos;s mane caused anything.</B> The <A href={FDA_CAERS}>FDA says</A> of this database: &quot;For any given report, there is no certainty that a suspected product caused a reaction.&quot; It adds that the information &quot;has not been scientifically or otherwise verified as to a cause and effect relationship and cannot be used to estimate incidence (occurrence rate) or to estimate risk.&quot;</P>
        <Bullets>
          <li><B>Anyone can report.</B> Reports from the public and from doctors are voluntary. Makers must pass on serious ones they receive.</li>
          <li><B>No denominator.</B> Nobody knows how many people take lion&apos;s mane, so {n} reports cannot be turned into a rate. The whole database holds {d.allReports.toLocaleString('en-US')} reports.</li>
          <li><B>No brand names here.</B> The FDA files name the brands. We show only the kind of product, because a report does not show that a product caused anything, and a brand that sells more collects more reports.</li>
          <li><B>Other causes.</B> The FDA notes that an event may come from an illness the person already had, or from another product.</li>
        </Bullets>
        <P>The same kind of file for mushroom coffee is on our page about <To slug="/mushroom-coffee-side-effects">mushroom coffee side effects</To>.</P>
      </Section>
      <Section>
        <H2 id="trials">What Side Effects Did the Human Trials Record?</H2>
        <P><B>Few, and mostly mild.</B> We read {TRIAL_AE.length} trials with {TRIAL_PEOPLE} people in all. {withEvents} recorded side effects, {clean} recorded none on lion&apos;s mane, and {silent} papers or summaries do not say.</P>
        <Table head={['Trial', 'People', 'Amount and length', 'Side effects recorded']}>{TRIAL_AE.map((t) => (<Row key={t.id}><td className={td} style={{ minWidth: 110 }}><A href={t.u}>{t.full ? 'Full paper' : 'Summary'}, {t.year}</A></td><td className={td} style={{ minWidth: 150 }}><span style={strong}>{t.n}</span><span className="block text-xs">{t.who}</span></td><td className={td} style={{ minWidth: 130 }}>{t.amount}<span className="block text-xs">{t.len}</span></td><td className={td} style={{ minWidth: 260 }}>{t.events}</td></Row>))}</Table>
        <P>The clearest signal is from the <A href={li.u}>49-week trial</A> in {li.n} people with mild Alzheimer&apos;s disease: three people taking lion&apos;s mane mycelium left because of belly discomfort, nausea or a skin rash, against one on placebo. <A href={MSK}>Memorial Sloan Kettering</A> lists the same three as possible side effects. A <A href={REVIEW}>2025 systematic review</A> adds headache and says side effects are &quot;commonly unreported&quot; in this research. What the trials found on the benefit side is in <To slug="/mushroom-coffee-benefits">the human trials table</To>.</P>
      </Section>
      <Section>
        <H2 id="cases">Which Cases Have Doctors Published?</H2>
        <P><B>We found {CASES.length} on PubMed.</B> A case report describes one person and cannot show how often something happens.</P>
        <Table head={['Problem', 'Who', 'What was taken', 'Outcome', 'Limits']}>{CASES.map((c) => (<Row key={c.id}><td className={td} style={{ minWidth: 160 }}><span className="block" style={strong}>{c.what}</span><A href={c.u}>{c.s}</A></td><td className={td} style={{ minWidth: 130 }}>{c.who}</td><td className={td} style={{ minWidth: 160 }}>{c.took}</td><td className={td} style={{ minWidth: 180 }}>{c.end}</td><td className={td} style={{ minWidth: 160 }}>{c.limit}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="who">Who Should Ask a Doctor Before Taking Lion&apos;s Mane?</H2>
        <P><B>Anyone who takes medicine, is pregnant or breastfeeding, or has a mushroom allergy.</B> Memorial Sloan Kettering calls lion&apos;s mane generally safe in food and tea, and says to talk with your healthcare providers before taking supplements, which are stronger than food.</P>
        <Bullets>
          <li><B>Allergy or asthma:</B> the published lung case and the anaphylaxis report are the reason.</li>
          <li><B>Pregnancy and breastfeeding:</B> none of the trials we read was done in pregnant or breastfeeding women.</li>
          <li><B>Long use:</B> the longest trial ran 49 weeks. Nothing longer has been studied.</li>
          <li><B>What is in the jar:</B> powders differ in part used and amount. Compare them in <To slug="/lions-mane-powder">lion&apos;s mane powder labels</To>.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>FDA reports:</B> <A href={OPENFDA}>openFDA food adverse events</A>, read {read}, data updated by the FDA on {upd}. The FDA now calls the system behind it the Human Foods Complaint System. It was known as CAERS.</li>
          <li><B>Search:</B> product names with lion&apos;s mane in six spellings, Hericium, erinaceus and yamabushitake. A report that spells the product another way, or names only a brand, would be missing.</li>
          <li><B>Counted:</B> the {n} reports where a lion&apos;s mane product has the role &quot;suspect&quot;. In {d.also} more it is listed as also taken. Those are not in the table, and {d.alsoHosp} of them mention a hospital stay.</li>
          <li><B>Groups:</B> we sorted the FDA&apos;s reaction terms into {d.groups.length} groups and put them in plain words. Products are shown by kind, without brand names.</li>
          <li><B>Trials and cases:</B> <A href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</A>, searched {read}. {TRIAL_AE.filter((t) => t.full).length} trials were read in full and {TRIAL_AE.filter((t) => !t.full).length} as summaries. Trials of multi-herb products are left out.</li>
          <li><B>Reporting a reaction:</B> the FDA page <A href={FDA_REPORT}>How to Report a Problem with Dietary Supplements</A>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">When to Get Help</H2><P>Trouble breathing, a swollen face, lips or tongue, hives, chest pain, fainting or thoughts of harming yourself need urgent care. Stop the product and take the package with you. For anything milder that does not pass, stop and call your doctor. This page reports what the files and papers say. It is not medical advice. For the fungus itself, see our <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane guide</A>.</P></Section>
    </ToolShell>
  )
}
