import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuDogCheck from './SuDogCheck'
import { READ, STUDIES, CONDITIONS, LABELS, TRIALS, TRIAL_DOGS, BROWN, GEDNEY, WANG, MAITAKE, FDA_PET, FR1996, NASC, PENN, SEARCH } from './SuDogData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const read = longDate(READ)
const pilot = STUDIES[0]; const big = STUDIES[1]; const fed = STUDIES[2]
const cases = STUDIES.filter((s) => s.kind === 'Case report').length
const shop = LABELS.filter((l) => l.src === 'Target listing')
const noPart = shop.filter((l) => l.part === '-').length; const noAmount = shop.filter((l) => l.amount === '-').length; const blends = shop.filter((l) => !l.mushrooms.startsWith('Turkey tail only')).length
const DESC = `Turkey tail for dogs, checked against the ${TRIALS} published dog trials (${pilot.dogs}, ${big.dogs} and ${fed.dogs} dogs). The largest found no survival gain. With a label checker and vet questions.`
const faq: Faq[] = [
  { q: 'Is turkey tail mushroom good for dogs?', a: `It is not proven. ${TRIALS} trials in ${TRIAL_DOGS} dogs have been published. A ${pilot.dogs}-dog pilot in 2012 looked promising for spleen cancer, but the ${big.dogs}-dog trial that followed in 2022 found that the extract did not improve survival. A trial in ${fed.dogs} healthy beagles found no change in blood or immune tests. Ask your vet before you give it.` },
  { q: 'Does turkey tail help dogs with hemangiosarcoma?', a: `The best evidence says no. In the 2022 University of Pennsylvania trial of ${big.dogs} dogs, adding the turkey tail extract PSP to doxorubicin did not improve survival, and female dogs given PSP alone lived significantly less long than females given doxorubicin. The hopeful figures you see quoted come from the earlier pilot of ${pilot.dogs} dogs, which had no placebo group.` },
  { q: 'How much turkey tail should I give my dog?', a: 'We do not give a dose, and no dose has been shown to work. The cancer studies set the amount by body weight for one purified extract, under the care of veterinary oncologists. Store powders and chews are different products. Your vet is the person to set an amount, or to tell you not to use it.' },
  { q: 'Is turkey tail safe for dogs?', a: `The studies saw few problems, but they were small. Blood counts and blood chemistry did not change significantly in the ${pilot.dogs} dogs of the 2012 pilot. ${fed.dogs} healthy beagles stayed healthy for 12 weeks on a blend that contained it. No study covers long-term use, puppies, pregnant dogs or dogs on several medicines.` },
  { q: 'Is fruiting body or mycelium better in a turkey tail supplement for dogs?', a: 'No dog study has compared them. The product in the cancer studies was neither a fruiting body powder nor mycelium dried on grain. It was a purified extract from mycelium grown in liquid culture, measured by its PSP content. Labels that name the part and give a measured amount tell you more than labels that do not.' },
  { q: 'What is PSP in turkey tail?', a: 'PSP stands for polysaccharopeptide, a mix of long sugars bound to protein that is extracted from turkey tail mycelium. The 2012 dog paper describes its test product as 46% soluble polysaccharide and 31% soluble protein. PSP is not the same thing as the beta-glucan percentage on many labels.' },
  { q: 'Can my dog eat turkey tail growing on a log?', a: 'Do not let your dog chew wild bracket fungi. Turkey tail has look-alikes, and you cannot be sure which fungus your dog picked up. If your dog ate an unknown mushroom, call your vet or a pet poison line right away.' },
]
export const turkeyTailDogsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TurkeyTailDogsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Turkey Tail for Dogs', faq, dataset: { name: 'Published studies of turkey tail (Trametes versicolor, PSP) in dogs', description: DESC, variables: ['Study', 'Number of dogs', 'Condition', 'Product', 'Amount in the study', 'Comparison', 'Result', 'Funding'], keywords: ['turkey tail mushroom for dogs', 'turkey tail dogs', 'turkey tail mushroom supplement for dogs', 'PSP hemangiosarcoma'], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Dog turkey tail label check', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Turkey Tail for Dogs" badges={['Label Checker', `${TRIALS} dog trials read`, `${TRIAL_DOGS} dogs`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Turkey tail has been tested in {TRIALS} published dog trials, and the largest one, with {big.dogs} dogs, found that it did not help dogs with spleen cancer live longer.</B> A pilot of {pilot.dogs} dogs in 2012 had raised hopes. The follow-up from the same university in 2022 did not confirm them. The third trial fed a mushroom blend to {fed.dogs} healthy beagles and saw no change in their blood or immune tests. Below are all the dog studies we could find, what the labels print, and what to ask your vet.</P>
      <Takeaways>
        <li><B>{TRIALS} trials, {TRIAL_DOGS} dogs in all,</B> plus {cases} reports about single dogs. That is the whole published record in dogs.</li>
        <li><B>2012 pilot, {pilot.dogs} dogs:</B> the cancer took 112 days to spread at the highest amount and 30 days at the lowest. There was no placebo group.</li>
        <li><B>2022 trial, {big.dogs} dogs:</B> adding the extract to doxorubicin did not improve survival. Female dogs on the extract alone did worse than females on chemotherapy.</li>
        <li><B>One product.</B> Every cancer study used I&apos;m-Yunity, a purified PSP extract from cultured mycelium. No dog study has tested turkey tail powder, chews or a wild mushroom.</li>
        <li><B>No FDA review.</B> The FDA does not recognize pet supplements as a category and does not review them before sale.</li>
      </Takeaways>
      <Section>
        <H2 id="checker">Does Your Dog&apos;s Turkey Tail Match What Was Studied?</H2>
        <P><B>Pick your reason and tick what the label prints.</B> You see what the dog studies found for that reason, whether the product is the kind the studies used, what the label leaves out, and a list of questions for your vet.</P>
        <SuDogCheck />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="studies">What Did the Dog Studies Find?</H2>
        <P><B>Two trials in dogs with hemangiosarcoma, one feeding trial in healthy dogs and {cases} single-dog reports.</B> The amounts are what each paper says the dogs were given. They are shown so you can compare the studies. They are not a dose for your dog.</P>
        <Table head={['Study', 'Dogs', 'Product and amount in the study', 'Compared with', 'Result', 'Who paid']}>{STUDIES.map((s) => (
          <Row key={s.id}><td className={td} style={{ minWidth: 150 }}><span className="block" style={strong}>{s.kind}, {s.year}</span><A href={s.u}>{s.s}</A></td><td className={td} style={{ minWidth: 150 }}><span style={strong}>{s.dogs}</span><span className="block text-xs">{s.who}</span></td><td className={td} style={{ minWidth: 170 }}>{s.product}<span className="block text-xs mt-1">{s.amount}</span></td><td className={td} style={{ minWidth: 170 }}>{s.compared}</td><td className={td} style={{ minWidth: 240 }}>{s.found}<span className="block text-xs mt-1">Limit: {s.limit}</span></td><td className={td} style={{ minWidth: 150 }}>{s.paid}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="cancer">Does Turkey Tail Help Dogs With Cancer?</H2>
        <P><B>The larger and better trial says it does not extend life in dogs with hemangiosarcoma, the one cancer it has been tested for.</B> The story has two parts.</P>
        <Bullets>
          <li><B>The pilot.</B> In <A href={BROWN}>2012</A>, University of Pennsylvania vets gave {pilot.dogs} dogs one of three amounts of a turkey tail extract after their spleens were removed. Dogs on the highest amount went a median of 112 days before the cancer spread, against 30 days on the lowest. Median survival in that group was 199 days. The paper compared this with 86 days, the longest figure it found in older studies of surgery alone.</li>
          <li><B>Its weak points.</B> Five dogs per group, no placebo, and the survival curves of the three groups were not significantly different. The authors called for a properly sized placebo-controlled study.</li>
          <li><B>The follow-up.</B> <A href={GEDNEY}>In 2022</A> the same hospital reported on {big.dogs} dogs. Dogs whose owners chose chemotherapy got doxorubicin with the extract or with a placebo, assigned at random. The extract added nothing to survival. Among female dogs, those given the extract alone lived significantly less long than those given doxorubicin.</li>
          <li><B>Who paid.</B> Both trials were funded by the company behind the extract. The second one still reported a result that did not favor it.</li>
        </Bullets>
        <P>A <A href={PENN}>Penn Vet client handout</A> still says the extract &quot;has shown benefit&quot;. It is dated November 2017, before the larger trial came out. For any other cancer in dogs, we found no turkey tail study at all.</P>
      </Section>
      <Section>
        <H2 id="conditions">What Is the Evidence for Each Use?</H2>
        <P><B>Only two uses have any dog data, and neither shows a clear gain.</B></P>
        <Table head={['Use', 'Dog studies', 'Dogs', 'What they show']}>{CONDITIONS.map((c) => (<Row key={c.k}><td className={td} style={{ ...strong, minWidth: 150 }}>{c.cond}</td><td className={td} style={{ minWidth: 120 }}>{c.studies}</td><td className={td}>{c.dogs || '0'}</td><td className={td} style={{ minWidth: 260 }}>{c.say}</td></Row>))}</Table>
        <P>The maitake study is <A href={MAITAKE}>here</A>. The healthy-dog trial is <A href={WANG}>here</A>: it tested a mix of three mushroom extracts and colostrum, so its results cannot be credited to turkey tail.</P>
      </Section>
      <Section>
        <H2 id="labels">What Do Turkey Tail Supplements for Dogs Print on the Label?</H2>
        <P><B>Less than you need to compare them with the studies.</B> We read the Target listings of {shop.length} dog products. {noPart} do not name the part of the fungus, {noAmount} give no amount of turkey tail, and {blends} are blends of seven or nine mushrooms. None states a PSP content. The first row is the product the cancer studies used.</P>
        <Table head={['Product', 'Form', 'Mushrooms', 'Part used', 'Turkey tail per serving', 'What is measured or claimed', 'Seal']}>{LABELS.map((l) => (<Row key={l.id} mark={l.id === 'yunity'}><td className={td} style={{ minWidth: 170 }}><span className="block" style={strong}>{l.name}</span><A href={l.u}>{l.src}</A></td><td className={td}>{l.kind}</td><td className={td} style={{ minWidth: 170 }}>{l.mushrooms}</td><td className={td} style={{ minWidth: 130 }}>{l.part}</td><td className={td} style={{ minWidth: 130 }}>{l.amount}</td><td className={td} style={{ minWidth: 200 }}>{l.measure}</td><td className={td} style={{ minWidth: 110 }}>{l.seal}</td></Row>))}</Table>
        <Bullets>
          <li><B>Powder, capsule or chew.</B> A turkey tail mushroom powder for dogs is dried, ground fungus or a dried extract. The studies did not use either as sold in stores.</li>
          <li><B>Fruiting body or mycelium.</B> The fruiting body is the bracket you see on a log. Mycelium is the thread-like growth, often raised on oats or rice and dried with the grain. The studied extract came from mycelium grown in liquid, with no grain in it.</li>
          <li><B>Beta-glucan is not PSP.</B> A beta-glucan percentage is a lab measure of one fiber. PSP is a sugar and protein complex. A high number for one tells you nothing about the other.</li>
          <li><B>Organic.</B> An organic turkey tail mushroom for dogs was grown under organic rules. The word does not say which part was used or how much.</li>
        </Bullets>
        <P>Listings can differ from the package, so read the label in your hand. To decode terms such as extract ratios, see the <To slug="/mushroom-complex">mushroom complex label decoder</To>. How turkey tail has been studied in people is in <To slug="/functional-mushrooms">functional mushrooms by trial count</To> and <To slug="/turkey-tail-tea">turkey tail tea</To>.</P>
      </Section>
      <Section>
        <H2 id="legal">Is Turkey Tail for Dogs Approved by the FDA?</H2>
        <P><B>No. The FDA does not approve pet supplements, and it does not even recognize them as a category.</B> The agency <A href={FDA_PET}>says</A> that products sold as dietary supplements for animals do not fall under the 1994 supplement law, and that it regulates them &quot;as either food for animals or animal drugs, depending on their composition of ingredients and intended use&quot;. It set out that position in the <A href={FR1996}>Federal Register in 1996</A>.</P>
        <P>The same FDA page says food for animals does not need the agency&apos;s review before it is sold. So a dog supplement sold as food reaches the shelf without anyone checking whether it works. A product sold to treat or prevent a disease counts as an animal drug, and a drug needs approval. That is why these labels are worded as support, not as treatment.</P>
        <P>The <A href={NASC}>NASC Quality Seal</A> comes from a trade group, the National Animal Supplement Council. To use it a company must pass an independent quality audit, keep a system for adverse event reports, follow labeling rules and accept random product testing. It is a mark of how a product is made, not a sign that turkey tail works.</P>
      </Section>
      <Section>
        <H2 id="vet">What Should You Ask Your Vet About Turkey Tail?</H2>
        <P><B>Take the package, or a photo of the whole label, and ask these.</B></P>
        <Bullets>
          <li>What do you expect it to do for my dog, and how will we tell if it does?</li>
          <li>Does it fit with my dog&apos;s medicines, chemotherapy or planned surgery?</li>
          <li>Is this product close to the extract that was studied, or something else?</li>
          <li>If we try it, what amount, for how long, and when do we stop?</li>
          <li>Which signs mean I should stop and call you?</li>
          <li>For a dog with hemangiosarcoma: what does surgery with chemotherapy offer, and is there a clinical trial near us?</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Search:</B> <A href={SEARCH}>PubMed</A>, searched {read} for turkey tail, its Latin names, PSP and PSK together with dog or canine. Six records came up, and two wider searches added none that tested turkey tail in dogs. Lab work on dog cancer cells is not counted.</li>
          <li><B>Read in full:</B> the <A href={BROWN}>2012 pilot</A> and both case reports. <B>Summary only:</B> the <A href={GEDNEY}>2022 trial</A> and the <A href={WANG}>2026 feeding trial</A>. Their funders are as PubMed lists them.</li>
          <li><B>Labels:</B> Target listings read {read}. Other pet stores refused automated reading, so the table is small and is not a market survey. Two chews were left out.</li>
          <li><B>Law:</B> <A href={FDA_PET}>FDA&apos;s Regulation of Pet Food</A>, content current as of February 17, 2022, and the <A href={FR1996}>1996 Federal Register notice</A>.</li>
          <li><B>Limits:</B> {TRIAL_DOGS} dogs is a small base. A study that has not been published, or is indexed under other words, would be missing here.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="wild">Supplement or Wild Mushroom?</H2><P>This page is about products. A bracket your dog pulls off a log is a different matter: see <A href="/turkey-tail-mushroom-identification">how to identify turkey tail</A>, and if your dog has eaten any wild mushroom, read <A href="/dog-ate-mushroom">what to do when a dog ate a mushroom</A> and call your vet. Our pages on <To slug="/can-dogs-eat-mushrooms">whether dogs can eat mushrooms</To> and <To slug="/mushrooms-toxic-to-dogs">mushrooms toxic to dogs by state</To> cover kitchen and yard mushrooms. You can also photograph a find with the <A href="/">free mushroom identifier</A>. Nothing here replaces your vet.</P></Section>
    </ToolShell>
  )
}
