import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrLionCalc from './DrLionCalc'
import { READ, LM, LM_BREWS, LM_COMPOUNDS, CORANA, WU, TEA21, MSK_LM, FORAGED, MORI, KAWAGISHI } from './DrTeaData'
import To from '@/components/tools/g5/To'
import { fx } from '@/components/tools/g6/kmath'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const read = longDate(READ); const dryShare = 100 - LM.water
const DESC = `Lion's mane tea: hot water draws out the polysaccharides (up to ${LM.yieldHi}% of dry weight in a lab). Hericenones were measured in ethanol, not tea. Calculator inside.`
const faq: Faq[] = [
  { q: "How do you make lion's mane tea?", a: "Simmer dried lion's mane in water and strain. The one dated recipe we found, from the seller Foraged, uses 2 tablespoons of dried lion's mane in 4 cups of water, simmered for 15 to 20 minutes. Lab extractions use far longer: 2 to 3 hours at a boil." },
  { q: "What is in lion's mane tea?", a: `Mostly the water-soluble parts: polysaccharides, including beta-glucans, and phenolic compounds. A 2021 study measured 1.72 mg of phenols per gram of dry mushroom in an infusion. The compounds lion's mane is best known for, hericenones and erinacines, have not been measured in tea.` },
  { q: "Does lion's mane tea have hericenones or erinacines?", a: `Erinacines, no: they are made by the mycelium, and a 2019 study found none in the mushroom. Hericenones are in the mushroom, at ${LM.hcLo} to ${fx(LM.hcHi)} micrograms of hericenone C per gram, but they were measured in 70% ethanol. We found no paper that checked whether they pass into tea.` },
  { q: "Is lion's mane tea good for your brain?", a: "That has not been tested. The human trials of lion's mane used dried powder, capsules or extracts at 1,000 to 10,000 mg a day, and their results are mixed. No trial we found used tea." },
  { q: "Can you use fresh lion's mane for tea?", a: `Yes, but fresh mushroom is mostly water. USDA data puts raw lion's mane at ${LM.water}% water, so 100 g of fresh mushroom holds about ${fx(dryShare, 1)} g of dry matter. The calculator does the conversion.` },
  { q: "Is lion's mane tea safe?", a: "Memorial Sloan Kettering says it is generally safe to use lion's mane in food and tea, and lists belly discomfort, nausea and skin rash as possible side effects. Talk with your healthcare provider before taking supplements, and never brew a wild mushroom you have not had identified." },
]
export const lionsManeTeaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LionsManeTeaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: "Lion's Mane Tea", faq, dataset: { name: "Lion's mane tea: what hot water extracts", description: DESC, variables: ['Compound', 'Part of the fungus', 'Extracted by hot water', 'Measured amount', 'Source'], keywords: ["lion's mane tea", "lion's mane mushroom tea", 'hericenones', 'erinacines'], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: "Lion's mane tea calculator", url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Lion's Mane Tea" badges={['Brew Calculator', `${LM_COMPOUNDS.length} compounds checked`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Lion&apos;s mane tea carries the water-soluble part of the mushroom: in a lab, hot water drew out up to {LM.yieldHi}% of the dry weight as polysaccharide.</B> The compounds the mushroom is famous for are a different story. Erinacines are made by the mycelium, not the mushroom, and hericenones have only been measured in ethanol extracts. Enter what you brew to see the numbers for your pot.</P>
      <DrLionCalc />
      <Takeaways>
        <li><B>Dissolves:</B> polysaccharides, including beta-glucans, and phenols. A brewed infusion held {LM.phenInf} mg of phenols per gram of dry mushroom.</li>
        <li><B>Not measured in tea:</B> hericenones. The mushroom holds {LM.hcLo} to {fx(LM.hcHi)} µg of hericenone C per gram.</li>
        <li><B>Not there to begin with:</B> erinacine A, found only in mycelium at {LM.eriLo} to {LM.eriHi} µg per gram.</li>
        <li><B>Fresh mushroom is {LM.water}% water,</B> so 100 g fresh is about {fx(dryShare, 1)} g dry.</li>
        <li><B>Human trials of the tea:</B> none that we found.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="dissolves">What Dissolves in Lion&apos;s Mane Tea?</H2>
        <P><B>Sugars and phenols do. The oily compounds probably do not, but nobody has published the test.</B> Each row names the paper we read for it.</P>
        <Table head={['Compound', 'Where it is', 'Does hot water extract it?', 'What the paper found', 'Source']}>{LM_COMPOUNDS.map((c) => (<Row key={c.name} mark={c.water === 'Yes'}><td className={td} style={{ ...strong, minWidth: 140 }}>{c.name}</td><td className={td} style={{ minWidth: 140 }}>{c.where}</td><td className={td} style={strong}>{c.water}</td><td className={td} style={{ minWidth: 220 }}>{c.detail}</td><td className={td}><A href={c.u}>{c.s}</A></td></Row>))}</Table>
        <P>Why the split? Hericenones were isolated from the hexane-soluble part of an ethanol extract in a <A href={KAWAGISHI}>2025 chemistry paper</A>. Hexane dissolves oils, and water does not mix with it. That is a reason to doubt they move into tea, not a measurement. One lab also found that the extract which raised nerve growth factor in cells owed nothing to hericenones C, D or E (<A href={MORI}>Mori and others, 2008</A>).</P>
      </Section>
      <Section>
        <H2 id="brew">How Do You Make Lion&apos;s Mane Tea?</H2>
        <P><B>Simmer dried lion&apos;s mane in water for 15 to 20 minutes and strain.</B> That is the only dated kitchen recipe we could read. The other rows are lab methods, which use finer powder, more water and far more time.</P>
        <Table head={['Source', 'Kind', 'Amount', 'Heat', 'Time', 'Result or note']}>{LM_BREWS.map((b) => (<Row key={b.who}><td className={td} style={{ minWidth: 150 }}><A href={b.u}>{b.who}</A></td><td className={td}>{b.kind}</td><td className={td} style={{ ...strong, minWidth: 170 }}>{b.amount}</td><td className={td}>{b.heat}</td><td className={td}>{b.time}</td><td className={td} style={{ minWidth: 190 }}>{b.note}</td></Row>))}</Table>
        <Bullets>
          <li><B>Steep or boil?</B> In the <A href={TEA21}>2021 tea study</A> the infusion held about six times the phenols of the decoction: {LM.phenInf} against {LM.phenDec} mg per gram of dry mushroom.</li>
          <li><B>Grind for more.</B> The <A href={WU}>2018 lab method</A> ground the dried mushroom for 15 minutes to break the cell walls before it went into the water.</li>
          <li><B>Fresh or dried:</B> <To slug="/lions-mane-mushroom-nutrition-facts">USDA data</To> (FoodData Central record 1999626) lists raw lion&apos;s mane at {LM.water}% water. Multiply fresh grams by {fx(dryShare / 100, 3)} to get dry matter.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="work">Does Lion&apos;s Mane Tea Do Anything?</H2>
        <P><B>No trial has tested the tea, so nobody knows.</B> Human trials of lion&apos;s mane gave people 1,000 to 10,000 mg a day of dried powder, capsules or extracts, and the results were mixed. All of them are in our <To slug="/mushroom-coffee-benefits">table of human trials</To>. One early trial gave 3,000 mg a day of dried mushroom powder, so people swallowed the whole mushroom, oily compounds included. A strained tea leaves the solids behind.</P>
        <P>If you want the mushroom in a hot drink and a printed amount, compare <To slug="/lions-mane-coffee">lion&apos;s mane coffee, brand by brand</To> or <To slug="/lions-mane-powder">lion&apos;s mane powder labels</To>. Other teas: <To slug="/mushroom-tea">mushroom tea by type</To>, <To slug="/chaga-tea">chaga tea</To> and <To slug="/turkey-tail-tea">turkey tail tea</To>.</P>
      </Section>
      <Section>
        <H2 id="safe">Is Lion&apos;s Mane Tea Safe?</H2>
        <P><B>Memorial Sloan Kettering says it is generally safe to use lion&apos;s mane in food and tea.</B> Its <A href={MSK_LM}>monograph</A>, updated November 19, 2025, lists belly discomfort, nausea and skin rash as side effects seen in a clinical study, and tells patients to talk with their healthcare providers before taking supplements. Reports sent to the FDA are on our page about <To slug="/lions-mane-side-effects">lion&apos;s mane side effects</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Compound amounts:</B> <A href={CORANA}>Corana and others, Molecules 2019</A>, measured in two Italian strains. Other strains will differ.</li>
          <li><B>Polysaccharide yield:</B> <A href={WU}>Wu and others, Polymers 2018</A>. The {LM.yieldHi}% is the best growth stage and {LM.yieldLo}% is over-ripe mushroom. It counts cell wall polysaccharide that came out in water, from powder that had already been extracted with water once.</li>
          <li><B>Tea study:</B> <A href={TEA21}>Int J Med Mushrooms 2021</A>. We could read only the summary, which does not give the brewing ratio.</li>
          <li><B>Recipe:</B> <A href={FORAGED}>Foraged</A>. The seller pages we tried did not load on {read}, so the table has one kitchen recipe.</li>
          <li><B>Limits:</B> the calculator applies lab figures to your grams. It cannot know what your own mushroom holds or how much a short simmer draws out.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="id">Picked It Yourself?</H2><P>Lion&apos;s mane has close relatives and a few things that only look like it from a distance. Check <To slug="/lions-mane-look-alikes">lion&apos;s mane look-alikes</To> and our <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane guide</A>, compare your photo with the <A href="/">free mushroom identifier</A>, and have a local expert confirm a wild find before you brew or eat it.</P></Section>
    </ToolShell>
  )
}
