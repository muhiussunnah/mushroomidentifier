import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrChagaCalc from './DrChagaCalc'
import { READ, BREWS, OX, OX_ROWS, CASES, MSK, BCCDC, LEE, RAT, GERY, MAINE, BB_BREW } from './DrChagaData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const rated = BREWS.filter((b) => b.gl); const glLo = Math.min(...rated.map((b) => (b.gl as [number, number])[0])); const glHi = Math.max(...rated.map((b) => (b.gl as [number, number])[1]))
const N = BREWS.length; const read = longDate(READ)
const DESC = `Chaga tea brew calculator built on ${N} published methods (${glLo} to ${glHi} g per liter), plus the oxalate data: ${OX.low} to ${OX.high} g per 100 g and ${CASES.length} kidney case reports.`
const faq: Faq[] = [
  { q: 'How do you make chaga mushroom tea?', a: `Published methods fall into two groups. Ground chaga or a tea bag is steeped in just-boiled water for 3 to 10 minutes, at about 1.5 g per 200 mL in a University of Maine study. Chunks are heated below a boil for 30 minutes or longer, at 15 to 30 g per liter in a Canadian producer's method. Strain before drinking.` },
  { q: 'What are the benefits of drinking chaga mushroom tea?', a: 'None has been shown in people. Memorial Sloan Kettering says the safety and efficacy of chaga have yet to be evaluated in clinical studies. The findings you see quoted come from cell and animal work, and a study of brewed tea found that three of the best-known chaga compounds did not reach the cup in measurable amounts.' },
  { q: 'Is chaga tea bad for your kidneys?', a: `It can be a risk if you have kidney disease or stones, because chaga is very high in oxalate. Three published cases of kidney damage involved people who swallowed chaga powder daily for 3 months to 5 years. We found no published case from strained tea alone, but nobody has published how much oxalate a cup holds.` },
  { q: 'How much oxalate is in chaga tea?', a: `Dry chaga powders measured in Korea held ${OX.low} to ${OX.high} g of oxalate per 100 g. No journal paper we found measures a brewed cup. One seller reports about 16 mg from a 2 g tea bag steeped 30 minutes at 80 °C, from its own lab. A typical diet holds ${OX.dietLow} to ${OX.dietHigh} mg a day.` },
  { q: 'How many times can you reuse chaga chunks?', a: 'The one seller guide we read, from Birch Boys, says a chunk can be brewed 2 or 3 more times, or until the tea is no longer dark, and kept in the freezer between uses. No study we found measured what later brews contain.' },
  { q: 'Does chaga tea have caffeine?', a: 'Chaga is a fungus, not a tea plant, and none of the chemical studies we read lists caffeine in it. A chaga blend that adds black tea, green tea, cacao or coffee will have caffeine from those.' },
  { q: 'Who should ask a doctor before drinking chaga tea?', a: 'People who take blood thinners or diabetes medicine, people with kidney disease or a history of kidney stones, and anyone pregnant or breastfeeding. Memorial Sloan Kettering lists the two drug cautions, and Health Canada asks pregnant and breastfeeding women to check first.' },
]
export const chagaTeaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ChagaTeaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Chaga Tea', faq, dataset: { name: 'Chaga tea: published brew ratios, oxalate content and kidney case reports', description: DESC, variables: ['Source', 'Chaga per liter', 'Water temperature', 'Time', 'Oxalate per 100 g', 'Case amount', 'Case outcome'], keywords: ['chaga tea', 'chaga mushroom tea', 'chaga tea recipe', 'chaga oxalate'], creditTo: 'https://pmc.ncbi.nlm.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Chaga tea brew calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Chaga Tea" badges={['Brew Calculator', `${N} published methods`, `${CASES.length} case reports`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Chaga tea is made by steeping or simmering dry chaga in hot water, and the published methods use {glLo} to {glHi} grams of chaga per liter.</B> A quick tea-bag steep sits at the low end and a long simmer of chunks at the high end. Chaga is also very high in oxalate: three powders measured in Korea held {OX.low} to {OX.high} g of oxalate per 100 g. The calculator shows where your brew sits on both counts.</P>
      <DrChagaCalc />
      <Takeaways>
        <li><B>Ratios:</B> 1.5 g per 200 mL for ground chaga, 15 to 30 g per liter for chunks. A lab decoction used 32 g per liter.</li>
        <li><B>Steeping longer changed little.</B> In the Maine study, 3, 6 and 10 minute steeps gave about the same yield. Loose powder gave more than a tea bag.</li>
        <li><B>Oxalate:</B> {OX.low}, {OX.mid} and {OX.high} g per 100 g in three chaga powders.</li>
        <li><B>{CASES.length} published kidney cases,</B> all in people who swallowed chaga powder every day for 3 months to 5 years.</li>
        <li><B>Human trials:</B> none. Memorial Sloan Kettering says chaga has yet to be evaluated in clinical studies.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="recipe">How Do You Make Chaga Tea?</H2>
        <P><B>Use ground chaga for a quick cup and chunks for a slow pot.</B> These are the methods that a study or a seller has written down with numbers. Where the sources differ, the table shows the range and leaves blanks blank.</P>
        <Table head={['Source', 'Chaga', 'Amount', 'Heat', 'Time', 'Reuse']}>{BREWS.map((b) => (<Row key={b.id}><td className={td} style={{ minWidth: 170 }}><A href={b.u}>{b.who}</A><span className="block text-xs">{b.kind}{b.gl ? `, ${b.gl[0] === b.gl[1] ? b.gl[0] : `${b.gl[0]} to ${b.gl[1]}`} g per liter` : ''}</span></td><td className={td}>{b.form}</td><td className={td} style={strong}>{b.amount}</td><td className={td}>{b.heat}</td><td className={td}>{b.time}</td><td className={td}>{b.reuse}</td></Row>))}</Table>
        <Bullets>
          <li><B>Quick cup:</B> the <A href={MAINE}>University of Maine study</A> steeped 1.5 g of chaga powder in 200 mL of just-boiled water. Steeping for 3, 6 or 10 minutes made no significant difference to what came out.</li>
          <li><B>Loose beats bagged.</B> At 6 minutes, loose powder gave a 30.21% crude polysaccharide yield and the same powder in a tea bag gave 17.33%.</li>
          <li><B>Slow pot:</B> the Canadian method in a <A href={GERY}>2018 French study</A> soaks three chunks of 5 to 10 g in a liter of cold water for 30 minutes, then heats them for 30 more without boiling.</li>
          <li><B>Storage:</B> <A href={BB_BREW}>Birch Boys</A> says brewed tea keeps covered in the fridge for up to two weeks and is best within one.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="oxalate">How Much Oxalate Is in Chaga?</H2>
        <P><B>Between {OX.low} and {OX.high} g per 100 g of dry powder, in the only direct measurements we found.</B> That is a wide range, and it means one gram of chaga can hold anywhere from {OX.low * 10} to {OX.high * 10} mg of oxalate. For scale, the same paper puts a typical diet at {OX.dietLow} to {OX.dietHigh} mg of oxalate a day.</P>
        <Table head={['What was measured', 'Oxalate', 'How', 'Source']}>{OX_ROWS.map((r) => (<Row key={r.what}><td className={td} style={{ minWidth: 160 }}>{r.what}</td><td className={td} style={{ ...strong, minWidth: 130 }}>{r.value}</td><td className={td} style={{ minWidth: 180 }}>{r.how}</td><td className={td}><A href={r.u}>{r.s}</A></td></Row>))}</Table>
        <P><B>What is not known:</B> how much of that oxalate ends up in a strained cup. No journal paper we found measures brewed chaga tea. The one tea figure comes from a seller&apos;s own lab and has not been checked by anyone else. Until a real measurement exists, the total in the dry chaga is the only firm upper limit, and that is what the calculator shows.</P>
      </Section>
      <Section>
        <H2 id="kidney">Has Chaga Damaged Anyone&apos;s Kidneys?</H2>
        <P><B>Yes, in {CASES.length} published case reports, and in each one the person swallowed chaga powder daily.</B> Doctors found oxalate crystals in the kidney tissue of all three. A case report shows that something happened to one person. It cannot show how often it happens.</P>
        <Table head={['Patient', 'What they took', 'Amount', 'For how long', 'Other factors', 'Outcome']}>{CASES.map((c) => (<Row key={c.u}><td className={td} style={{ minWidth: 120 }}><span style={strong}>{c.who}</span><span className="block text-xs">{c.where}</span><span className="block text-xs"><A href={c.u}>{c.s}</A></span></td><td className={td}>{c.took}</td><td className={td} style={strong}>{c.g}</td><td className={td}>{c.time}</td><td className={td} style={{ minWidth: 140 }}>{c.other}</td><td className={td} style={{ minWidth: 180 }}>{c.end}</td></Row>))}</Table>
        <Bullets>
          <li><B>The 49-year-old&apos;s intake was worked out.</B> His doctors put it at 420 to 1,260 mg of oxalate a day from the chaga alone, two to five times a typical diet.</li>
          <li><B>Tea has been reported too, but not proven.</B> British Columbia&apos;s poison center logged <A href={BCCDC}>five illness reports</A> after store-bought chaga tea between 2014 and 2018. One was hepatitis and kidney failure in a person who also took alder bark. No tea was recovered for testing, and the agency calls the evidence circumstantial.</li>
          <li><B>Rats:</B> a <A href={RAT}>2026 study</A> fed rats chaga powder for 16 weeks. The rats ate a calcium-free diet, which raises oxalate uptake. The high-dose group, at three times the standard dose, had oxalate crystals in widened kidney tubules. The standard-dose group did not.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="benefits">What Are the Benefits of Drinking Chaga Tea?</H2>
        <P><B>No benefit has been tested in people.</B> <A href={MSK}>Memorial Sloan Kettering</A> says the safety and efficacy of chaga &quot;have yet to be evaluated in clinical studies&quot;. The claims you read come from cells in dishes and from mice.</P>
        <P>It also matters what reaches the cup. The French study looked for three chaga compounds that cancer researchers study: betulin, betulinic acid and inotodiol. It found all three in a 22-hour room-temperature water extract and none, above its detection limit, in the tea or the boiled decoction. The Maine tea did contain sugars and phenolic compounds, and it lowered inflammation signals in mouse immune cells in a dish. That is a lab result, not a health effect. Our page on <To slug="/chaga-benefits">chaga benefits</To> counts the human evidence, and <To slug="/mushroom-tea">mushroom tea by type</To> compares chaga with six other mushrooms.</P>
      </Section>
      <Section>
        <H2 id="drugs">Which Medicines Does Chaga Interact With?</H2>
        <P><B>Memorial Sloan Kettering lists two groups, both from lab and animal work.</B></P>
        <Bullets>
          <li><B>Blood thinners and antiplatelet drugs.</B> A chaga extract slowed platelet clumping in mice. The page says it may add to these drugs and that the relevance for people is not known. Its advice to patients: talk with your healthcare provider if you take a blood thinner such as warfarin.</li>
          <li><B>Diabetes medicine.</B> In lab tests chaga added to the blood-sugar-lowering effect. The clinical significance is unknown.</li>
          <li><B>Kidney disease or stones.</B> Not a drug interaction, but the oxalate figures above are the reason to ask a doctor first.</li>
          <li><B>Pregnancy and breastfeeding.</B> Health Canada&apos;s mushroom monograph tells women to consult a practitioner first, as the British Columbia report notes. The same monograph limits licensed products to {OX.hcCap} g of dried mushroom a day.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Case reports:</B> PubMed and Europe PMC, searched {read} for chaga with oxalate, kidney injury and kidney failure. Three reports came up: <A href={CASES[0].u}>2014</A>, <A href={LEE}>2020</A> and <A href={CASES[2].u}>2022</A>. For the 2014 case we could read only the summary.</li>
          <li><B>Oxalate content:</B> the <A href={LEE}>2020 Korean report</A>. The 2015 extract figures are quoted from that paper, because the original is behind a paywall.</li>
          <li><B>Brew methods:</B> the methods sections of three open-access studies and two pages of one seller, Birch Boys of Tupper Lake, New York. We found no university extension guide to chaga tea.</li>
          <li><B>Cautions:</B> <A href={MSK}>Memorial Sloan Kettering, About Herbs</A>, page updated December 3, 2025, and the <A href={BCCDC}>BC Centre for Disease Control food issue note</A> of July 2018, which says of itself that it is not peer reviewed.</li>
          <li><B>Limits:</B> the calculator multiplies your grams by measured oxalate contents. It cannot know the oxalate in your own chaga, and it does not estimate risk.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Before You Brew Wild Chaga</H2><P>Black growths on trees are not all chaga. Burls, black knot and other conks get mistaken for it, and once a growth is ground up nobody can check it. See <To slug="/chaga-look-alikes">chaga look-alikes</To> and our <A href="/inonotus-obliquus-chaga">chaga guide</A>, compare your find with the <A href="/">free mushroom identifier</A>, and have a local expert confirm it before you drink it. Other teas in this series: <To slug="/turkey-tail-tea">turkey tail tea</To> and <To slug="/lions-mane-tea">lion&apos;s mane tea</To>.</P></Section>
    </ToolShell>
  )
}
