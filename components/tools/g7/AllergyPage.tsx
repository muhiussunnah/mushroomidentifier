import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsReactionGuide from '@/components/tools/g7/KsReactionGuide'
import KsAllergyTable, { type CaseRow } from '@/components/tools/g7/KsAllergyTable'
import { AS, ALLERGY_CHECKED } from '@/components/tools/g7/KsAllergyData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-ks-allergy.json'

const rows = (raw as unknown as { rows: CaseRow[] }).rows
const count = (c: string) => rows.filter((r) => r.cat === c).length
const eaten = rows.filter((r) => r.cat === 'eaten')
const anaph = eaten.filter((r) => /anaphylaxis/i.test(r.reaction)).length
const countries = new Set(rows.map((r) => r.country)).size
const years = rows.map((r) => r.year)
/* Ali and Smith 2024 (PMID 39282616): review of 27 published anaphylaxis cases after eating mushrooms. */
const REVIEW = { n: 27, agaricus: 10, shiitake: 5, mold: 8, meanAge: 28.8 }
const KINDS: { k: string; what: string; when: string; cause: string; u: string; who: string }[] = [
  { k: 'Immediate food allergy', what: 'Hives, swelling, itchy mouth, vomiting, wheezing, anaphylaxis', when: 'Minutes to 2 hours after eating', cause: 'IgE antibodies to mushroom proteins, often shared with molds', u: AS.acaai, who: 'ACAAI' },
  { k: 'Shiitake dermatitis', what: 'Itchy, whip-like streaks on the trunk, arms and legs', when: 'Median 48 hours after eating, lasting a median 10 days', cause: 'Thought to be a toxic reaction to lentinan in raw or undercooked shiitake', u: AS.boels, who: 'Boels 2022' },
  { k: 'Spore allergy (inhaled)', what: 'Runny nose, itchy eyes, asthma', when: 'During exposure. Outdoor spores peak in August and September', cause: 'IgE to mushroom spores in the air', u: AS.koivikko, who: 'Koivikko 1988' },
  { k: 'Mushroom worker\'s lung', what: 'Cough, fever, breathlessness', when: '4 to 8 hours after heavy exposure. The acute phase settles 10 days to 6 weeks after exposure stops', cause: 'Hypersensitivity pneumonitis from compost dust or spores', u: AS.merckHp, who: 'Merck Manual, Stolz 1976' },
  { k: 'Contact dermatitis', what: 'Eczema on the hands or face of growers and pickers', when: 'One to two days after contact in one wild-mushroom report', cause: 'Skin allergy to the mushroom or its threads', u: 'https://pubmed.ncbi.nlm.nih.gov/1749402/', who: 'Bruhn 1991' },
  { k: 'Intolerance', what: 'Gas, bloating, loose stools', when: 'After eating, and it depends on the amount', cause: 'Mannitol or trehalose that is poorly absorbed. Not an immune reaction', u: 'https://www.monashfodmap.com/blog/what-are-polyols/', who: 'Monash University' },
  { k: 'Poisoning', what: 'Vomiting and abdominal pain, then signs that depend on the species', when: 'Within 2 hours for milder toxins, after 5 hours for the most dangerous', cause: 'Toxins in a wild mushroom. Not an allergy at all', u: AS.merckPoison, who: 'Merck Manual' },
]
const DESC = `Mushroom allergy is rare but real. See ${rows.length} published papers by species, from itchy mouth to anaphylaxis, plus mold cross-reactions, worker's lung and shiitake rash.`
const faq: Faq[] = [
  { q: 'Can you be allergic to mushrooms?', a: `Yes, though it is uncommon. A 2024 review found ${REVIEW.n} published cases of anaphylaxis after eating mushrooms, ${REVIEW.agaricus} of them from the common button mushroom. Mushrooms are not among the nine major food allergens that US law requires on labels, and no survey has measured how many people are affected.` },
  { q: 'What are the symptoms of a mushroom allergy?', a: 'Published cases describe itching in the mouth and throat, hives, swelling of the lips or face, abdominal pain, vomiting, trouble breathing and anaphylaxis. Most food allergy symptoms start within two hours of eating and often within minutes, according to the American College of Allergy, Asthma and Immunology.' },
  { q: 'If I am allergic to mold, am I allergic to mushrooms?', a: `Not necessarily. Some people with mold allergy react to mushrooms because a few proteins are shared: in the 2024 review, ${REVIEW.mold} of ${REVIEW.n} anaphylaxis patients were also sensitized to Alternaria or Cladosporium molds. But a 1990 study called the cross-reactivity minimal and of unclear clinical importance. A 2024 case report notes that only a few such cross-reactions have ever been published. An allergist can test if you are unsure.` },
  { q: 'Is shiitake dermatitis an allergy?', a: 'Most authors say no. It is a skin reaction to lentinan, a compound in raw or undercooked shiitake that heat breaks down, and skin allergy tests in these patients are inconsistent. The rash appears about two days after eating and fades in one to two weeks. A true allergy to shiitake exists too, mainly in growers.' },
  { q: 'How is a mushroom allergy diagnosed?', a: 'By an allergist, starting with your history. The usual tools are a skin prick test, which gives a result in about 20 minutes, a blood test for IgE antibodies and, when needed, a supervised oral food challenge, which ACAAI calls the most accurate way to diagnose a food allergy. Case reports often used fresh mushroom for the skin test.' },
  { q: 'Can cooking prevent an allergic reaction to mushrooms?', a: 'Sometimes, but do not count on it. In two reports, patients reacted to raw or lightly cooked mushrooms and tolerated cooked or canned ones. In others, such as the omelette cases with button mushroom and bay bolete, cooked mushrooms caused anaphylaxis. Only testing with an allergist can show which applies to you.' },
  { q: 'What is mushroom worker\'s lung?', a: 'A lung inflammation, called hypersensitivity pneumonitis, in people who breathe compost dust or mushroom spores at work. It causes cough, fever and breathlessness some hours after exposure. It is not a food allergy, and eating mushrooms does not cause it.' },
]
export const allergyMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function AllergyPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: ALLERGY_CHECKED, crumb: 'Mushroom Allergy', faq, dataset: { name: 'Published reports of allergic reactions to edible mushrooms', description: DESC, variables: ['Species', 'Reaction', 'Route of exposure', 'Patients', 'Country', 'Year', 'PubMed ID'], keywords: ['mushroom allergy', 'mushroom allergy symptoms', 'shiitake mushroom allergy'], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Allergy" badges={['Health', `${rows.length} papers`, 'Case data']} updated={shortDate(ALLERGY_CHECKED)} schema={schema}>
      <P><B>Mushroom allergy is real but uncommon: a 2024 review found {REVIEW.n} published cases of anaphylaxis after eating mushrooms, and the {rows.length} papers in our table come from {countries} countries over {Math.max(...years) - Math.min(...years)} years.</B> Reactions range from an itchy mouth to life-threatening anaphylaxis. Several things that look like allergy are something else: shiitake dermatitis, gas from mannitol, or poisoning. This page sorts them out with the published evidence.</P>
      <div className="rounded-2xl p-5 my-4" style={{ border: '2px solid #b42318', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
        <p className="font-bold mb-1">Emergency signs of a severe allergic reaction</p>
        <p className="text-sm">The American Academy of Allergy, Asthma and Immunology lists an itchy red rash with hives, swelling of the throat or body, wheezing, chest tightness, trouble breathing or swallowing, a hoarse voice, vomiting, diarrhea or stomach cramps, passing out, a pale or flushed face and a feeling of doom. They usually affect more than one part of the body and typically start within 5 to 30 minutes. <B>If you think you are having such a reaction, use your epinephrine and call 911 immediately</B>, says <A href={AS.aaaai}>AAAAI</A>.</p>
      </div>
      <KsReactionGuide />
      <Takeaways>
        <li><B>Anaphylaxis after eating:</B> {REVIEW.n} published cases in a 2024 review, {REVIEW.agaricus} from button mushrooms and {REVIEW.shiitake} from shiitake.</li>
        <li><B>Mold link:</B> {REVIEW.mold} of those {REVIEW.n} patients were also sensitized to Alternaria or Cladosporium molds.</li>
        <li><B>Not a major allergen:</B> mushrooms are not on the US list of nine that labels must declare.</li>
        <li><B>Shiitake dermatitis:</B> rash a median 48 hours after eating, lasting a median 10 days, in 59 French cases.</li>
        <li><B>At work:</B> {count('inhaled')} of the {rows.length} papers are about inhaled spores or dust, mostly in growers.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="cases">Published Cases of Mushroom Allergy by Species</H2>
        <P><B>We compiled {rows.length} papers: {count('eaten')} on reactions to eaten mushrooms ({anaph} of them anaphylaxis), {count('inhaled')} on inhaled spores or dust, {count('skin')} on skin contact and {count('shiitake')} on shiitake dermatitis.</B> Filter by mushroom or by how the person was exposed. We read the abstract of every paper and the full text where it was open.</P>
        <KsAllergyTable rows={rows} />
        <P>We found no case report for chanterelles, morels or truffles. That is an absence of reports, not proof that nobody reacts.</P>
      </Section>
      <Section>
        <H2 id="kinds">Is It an Allergy, an Intolerance or Something Else?</H2>
        <P><B>Timing and the body part involved separate them.</B> Skin and breathing signs within two hours point toward allergy. Gut trouble alone points toward intolerance, and a rash two days after shiitake is its own condition.</P>
        <Table head={['Kind of reaction', 'What it looks like', 'When', 'Cause', 'Source']}>{KINDS.map((x) => (<Row key={x.k}><td className={td} style={{ ...strong, minWidth: 130 }}>{x.k}</td><td className={td} style={{ minWidth: 170 }}>{x.what}</td><td className={td} style={{ minWidth: 160 }}>{x.when}</td><td className={td} style={{ minWidth: 180 }}>{x.cause}</td><td className={td}><A href={x.u}>{x.who}</A></td></Row>))}</Table>
        <P>Gut symptoms from mannitol are covered in <To slug="/are-mushrooms-low-fodmap">are mushrooms low FODMAP</To>. Poisoning needs a different response entirely: call Poison Help at 1-800-222-1222 after any wild mushroom that makes someone ill.</P>
      </Section>
      <Section>
        <H2 id="common">How Common Is Mushroom Allergy?</H2>
        <P><B>Nobody has measured it.</B> The figure of about 1% that circulates online goes back to a 1988 review by <A href={AS.koivikko}>Koivikko and Savolainen</A>, who wrote that the overall extent &quot;is not known&quot; and may be very slight (1%) from eating. That was an estimate, not a survey. <A href={AS.fda}>FDA</A> lists nine major food allergens, which are milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame, and mushrooms are not among them.</P>
        <P>Sensitization to mushroom spores in the air is better studied. <A href={AS.lehrer}>Lehrer and colleagues (1994)</A> skin-tested 701 adults with respiratory allergy in the USA and Western Europe, and 25.4% reacted to at least one mushroom-family spore extract. In a Swiss clinic, <A href={AS.helbling}>48 of 1,207 patients (4%)</A> reacted. A positive skin test to spores does not mean a reaction to mushrooms on the plate.</P>
      </Section>
      <Section>
        <H2 id="mold">Does a Mold Allergy Cross-React With Mushrooms?</H2>
        <P><B>It can, through shared proteins, but the link is weaker than many lists suggest.</B> <A href={AS.herrera}>Herrera-Mozo and colleagues (2006)</A> found that positive skin tests to mushroom or spinach went together with allergy to the molds Alternaria, Cladosporium or Aspergillus, and seven mold-allergic patients recognized a protein of about 30 kD in both foods. In one Spanish patient, <A href={AS.gabriel}>Gabriel and colleagues (2015)</A> named the mushroom allergens: manganese superoxide dismutase and mannitol dehydrogenase, with mushroom extract blocking 68% of IgE binding to the matching Aspergillus protein.</P>
        <P>On the other side, <A href={AS.oneil}>O&apos;Neil and colleagues (1990)</A> concluded that cross-reactivity between mushroom-family fungi and molds &quot;is minimal and its clinical significance is not clear&quot;. A <A href={AS.xing}>2022 review</A> still attributes most reactions to eaten mushrooms to cross-reactivity with airborne fungi. Both can be true: a shared protein can carry a mold allergy over to mushrooms, yet the authors of a <A href={AS.gauld}>2024 case report</A> note that only a few such reactions have ever been published.</P>
      </Section>
      <Section>
        <H2 id="lung">What Is Mushroom Worker&apos;s Lung?</H2>
        <P><B>An inflammation of the lungs from breathing farm dust, not from eating mushrooms.</B> The <A href={AS.merckHp}>Merck Manual</A> lists it among the forms of hypersensitivity pneumonitis, with mushroom compost as the source and thermophilic actinomycetes and the beech mushroom as suspected antigens. On compost farms the bacteria are the main cause: in Dutch compost tunnels, <A href={AS.bogart}>all 10 affected growers</A> had antibodies to actinomycete spores, and the button mushroom itself was absent from the air samples.</P>
        <P>With specialty mushrooms grown indoors, the spores themselves do it. In a Japanese beech mushroom factory, <A href={AS.tanaka}>3 of 60 workers</A> developed pneumonitis and antibodies to the spores rose from 30% of workers to 94% in two years. In the Netherlands, <A href={AS.kamm}>provocation tests</A> confirmed the disease in 18 of 28 button mushroom workers with a suggestive history, all 4 oyster mushroom workers and 4 of 6 shiitake workers. Home growers of oyster mushrooms indoors breathe the same spores on a smaller scale: see <To slug="/how-to-grow-oyster-mushrooms">how to grow oyster mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="shiitake">How Does Shiitake Dermatitis Differ From an Allergy?</H2>
        <P><B>It is slower, looks different and does not behave like an IgE allergy.</B> <A href={AS.nakamura}>Nakamura</A>, who first described it in 1977, had seen 51 patients by 1991. A <A href={AS.nguyen}>review of 50 published cases</A> found the whip-like rash in 98%, noted that skin and patch tests were nonspecific and inconsistent, and reported recovery in about 12.5 days without treatment. Among <A href={AS.boels}>59 French cases</A>, people who ate more shiitake had the rash longer: a median of 4, 7 and 15 days for low, medium and high amounts.</P>
        <P>The suspected cause is lentinan, which <A href={AS.stephany}>one review</A> describes as a heat-inactivated polysaccharide. That is why most cases follow raw or undercooked shiitake, and why a <A href={AS.maruthappu}>case after shiitake tea</A> made with boiling water is explained by too little heat. A few reports after cooked shiitake exist. True allergy to shiitake is a separate thing, seen mostly in growers as asthma or hand eczema. Cooking advice is in <To slug="/can-you-eat-raw-mushrooms">can you eat raw mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Case table:</B> {rows.length} papers indexed in <A href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</A>, {rows.filter((r) => r.read === 'full text').length} read in full text and the rest as abstracts. The review of 27 anaphylaxis cases is <A href={AS.ali}>Ali and Smith 2024</A>.</li>
          <li><B>Professional bodies:</B> <A href={AS.aaaai}>AAAAI on anaphylaxis</A> (page dated August 13, 2026), <A href={AS.acaai}>ACAAI on food allergy</A>, <A href={AS.fda}>FDA on food allergies</A>, <A href={AS.fare}>FARE</A>, Merck Manual on <A href={AS.merckHp}>hypersensitivity pneumonitis</A> and <A href={AS.merckPoison}>mushroom poisoning</A>. None of the allergy society pages we read mentions mushrooms by name.</li>
          <li><B>All sources read on {longDate(ALLERGY_CHECKED)}.</B></li>
          <li><B>Limits:</B> case reports cannot show how common a reaction is, and papers without a PubMed abstract are left out. Older reports use older mushroom names. Nothing here is a diagnosis or a treatment plan.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>If you suspect a mushroom allergy, stop eating mushrooms and see an allergist.</B> Bring the package or a photo of what you ate. If it was a wild mushroom, the <A href="/">free mushroom identifier</A> can help you name it for the doctor, but illness after a wild mushroom is a poisoning call first.</P>
    </ToolShell>
  )
}
