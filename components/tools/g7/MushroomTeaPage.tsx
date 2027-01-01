import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrTeaFilter from './DrTeaFilter'
import { READ, HUB, NCI } from './DrTeaData'
import raw from '@/lib/data/g7-tea-trials.json'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Count = { all: number; trials: number; hot: number; url: string }
const data = raw as unknown as { read: string; rows: Record<string, Count> }
const C = data.rows; const read = longDate(data.read)
const comps = HUB.flatMap((h) => h.comps); const yes = comps.filter((c) => c.water === 'Yes').length
const ranked = [...HUB].sort((a, b) => C[b.key].hot - C[a.key].hot)
const totalTrials = HUB.reduce((a, h) => a + C[h.key].trials, 0)
const slim: Record<string, { trials: number; hot: number }> = Object.fromEntries(HUB.map((h) => [h.key, { trials: C[h.key].trials, hot: C[h.key].hot }]))
const DESC = `Mushroom tea by type: ${yes} of ${comps.length} studied compound groups dissolve in hot water. PubMed lists ${C.turkey.trials} clinical-trial records for turkey tail and ${C.chaga.trials} for chaga.`
const faq: Faq[] = [
  { q: 'What are the benefits of mushroom tea?', a: `No benefit has been shown for home-brewed mushroom tea, because it has not been tested in people. What exists are trials of factory-made hot-water extracts, mainly PSK from turkey tail, given to cancer patients along with chemotherapy. A cup of tea is a different and much weaker thing.` },
  { q: 'Which mushroom tea has the most research?', a: `Turkey tail, by a wide margin, if you count hot-water products: ${C.turkey.hot} of its ${C.turkey.trials} clinical-trial records in PubMed name one. Shiitake has ${C.shiitake.trials} records, but most are about lentinan given by injection. Chaga has ${C.chaga.trials}.` },
  { q: 'What dissolves in mushroom tea?', a: 'The sugars and other water-loving compounds: polysaccharides such as beta-glucans, phenolic compounds, cordycepin from cordyceps, and oxalate from chaga. Oily compounds such as chaga triterpenes did not show up in brewed tea when a lab looked for them.' },
  { q: 'Is mushroom tea the same as a mushroom extract?', a: 'No. A studied extract such as PSK is made from cultured mycelium, purified, and given at a measured 3 g a day. Tea is whatever a pot of hot water draws out of dried mushroom in the time you give it, and that amount has rarely been measured.' },
  { q: 'Can you drink mushroom tea every day?', a: 'No study sets a daily amount for home-brewed mushroom tea. Chaga is the one to be careful with, because it is very high in oxalate, and people with kidney disease or stones should ask a doctor first. Anyone on blood thinners or diabetes medicine should ask too.' },
  { q: 'Does mushroom tea have caffeine?', a: 'The mushrooms themselves are not a source of caffeine. Blends that add black tea, green tea, matcha, cacao or coffee have caffeine from those ingredients, so read the label.' },
]
export const mushroomTeaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomTeaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.read, crumb: 'Mushroom Tea', faq, dataset: { name: 'Mushroom tea: compounds, water solubility and human trial counts by mushroom', description: DESC, variables: ['Mushroom', 'Compound', 'Extracted by hot water', 'PubMed clinical-trial records', 'Records naming a hot-water product', 'Source'], keywords: ['mushroom tea', 'mushroom tea benefits', 'medicinal mushroom tea', 'best mushroom tea'], creditTo: 'https://pubmed.ncbi.nlm.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Tea" badges={['Compound Filter', `${HUB.length} mushrooms`, `${comps.length} compound groups`]} updated={shortDate(data.read)} schema={schema}>
      <P><B>Mushroom tea carries the compounds that dissolve in hot water, mainly polysaccharides, and leaves most of the oily ones in the pot: {yes} of the {comps.length} compound groups we checked come out in water.</B> The human evidence is lopsided. PubMed lists {C.turkey.trials} clinical-trial records for turkey tail and {C.chaga.trials} for chaga, and almost all of the trials used factory extracts, not tea. Pick a mushroom to see what reaches the cup.</P>
      <DrTeaFilter counts={slim} />
      <Takeaways>
        <li><B>Comes out in water:</B> polysaccharides in six of the seven, plus cordycepin, phenols and, in chaga, oxalate.</li>
        <li><B>Stays behind:</B> chaga&apos;s triterpenes were below the detection limit in brewed tea.</li>
        <li><B>Most studied hot-water product:</B> PSK from turkey tail, 3 g a day, 8,009 patients in 8 trials.</li>
        <li><B>Least studied:</B> chaga, with {C.chaga.trials} clinical-trial records among the {C.chaga.all.toLocaleString('en-US')} PubMed papers that mention it.</li>
        <li><B>Home-brewed tea in a human trial:</B> none found for any of the seven.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="evidence">Which Mushroom Tea Has the Most Human Evidence?</H2>
        <P><B>Turkey tail, when you count trials of hot-water products.</B> The table sorts the seven by the number of clinical-trial records in PubMed that name a hot-water extract, decoction or tea. A record is one paper, and one trial can produce several.</P>
        <Table head={['Mushroom', 'PubMed papers', 'Tagged clinical trial', 'Of those, naming a hot-water product', 'What people were actually given']}>{ranked.map((h) => (<Row key={h.key}><td className={td} style={strong}>{h.page ? <To slug={h.page}>{h.name}</To> : h.name}</td><td className={td}>{C[h.key].all.toLocaleString('en-US')}</td><td className={td}><A href={C[h.key].url}>{C[h.key].trials}</A></td><td className={td} style={strong}>{C[h.key].hot}</td><td className={td} style={{ minWidth: 260 }}>{h.human} <span className="block text-xs">{h.hu.startsWith('/') ? <To slug={h.hu}>{h.hs}</To> : <A href={h.hu}>{h.hs}</A>}</span></td></Row>))}</Table>
        <P>Two cautions. Shiitake&apos;s count is mostly lentinan, a purified drug that doctors inject. And nearly every turkey tail trial enrolled cancer patients on chemotherapy, so the results say nothing about a healthy person drinking tea.</P>
      </Section>
      <Section>
        <H2 id="benefits">What Are the Benefits of Mushroom Tea?</H2>
        <P><B>For tea you brew at home, none has been tested.</B> Here is what can be said for each type, and no more:</P>
        <Bullets>
          <li><B>Turkey tail:</B> the extract PSK improved survival a little when added to chemotherapy in Japanese trials. See <To slug="/turkey-tail-tea">turkey tail tea</To>.</li>
          <li><B>Reishi:</B> a water extract in capsules did not change immune tests in a 12-week study of 36 people with lung cancer, per the <A href={NCI}>National Cancer Institute</A>. Labs usually use ethanol to extract its triterpenes.</li>
          <li><B>Cordyceps:</B> cordycepin dissolves in boiling water within 15 minutes, and two small drink trials exist. One measured immune cells in healthy adults, the other sleep scores in people with insomnia.</li>
          <li><B>Lion&apos;s mane:</B> trials used powder and capsules. Its best-known compounds have not been measured in tea. See <To slug="/lions-mane-tea">lion&apos;s mane tea</To>.</li>
          <li><B>Chaga:</B> no clinical trial at all, and a real oxalate question. See <To slug="/chaga-tea">chaga tea</To>.</li>
          <li><B>Shiitake and maitake:</B> good to eat, and studied as purified extracts, not as tea.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="extract">Why Is Tea Not the Same as an Extract?</H2>
        <P><B>Because a studied extract is a measured product and a cup of tea is not.</B> PSK starts from mycelium grown in culture, is extracted with hot water, purified, and given at 3 g a day. Lentinan is a purified polysaccharide that is injected. A home brew uses wild or dried fruiting bodies, a short simmer and no measurement. Where a lab did measure tea, the result was mixed: chaga tea held sugars and phenols but none of three triterpenes, and a steeped lion&apos;s mane tea held about six times the phenols of a boiled one.</P>
      </Section>
      <Section>
        <H2 id="safety">Is Mushroom Tea Safe to Drink?</H2>
        <Bullets>
          <li><B>Chaga and kidneys:</B> chaga powders held 2.8 to 14.2 g of oxalate per 100 g, and three people who swallowed the powder daily had kidney damage. Details are on the chaga tea page.</li>
          <li><B>Medicines:</B> Memorial Sloan Kettering lists cautions for blood thinners and diabetes medicine with several of these mushrooms. Our <To slug="/mushroom-coffee-side-effects">medicine checker</To> covers them one by one.</li>
          <li><B>Identification:</B> only brew a wild mushroom after an expert has confirmed it. Chaga, reishi and turkey tail all have look-alikes.</li>
          <li><B>Pregnancy and breastfeeding:</B> safety data are missing for most of these, so ask your clinician first.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Counts:</B> <A href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</A>, searched {read}. &quot;Tagged clinical trial&quot; means the publication type is clinical trial or randomized controlled trial: {totalTrials} records across the seven. The last column adds the words hot water, water extract, aqueous extract, decoction, tea, infusion, PSK, lentinan, D-fraction or Ganopoly in the title or summary.</li>
          <li><B>Noise:</B> a few of the chaga papers are misspellings of Chagas disease, so its paper count runs slightly high.</li>
          <li><B>What the counts miss:</B> trials that PubMed has not tagged, trials in Chinese or Japanese journals it does not index, and papers that describe the extract only in the full text.</li>
          <li><B>Compounds:</B> one paper or monograph per row, read {read} and linked in the table. Most are lab measurements of one batch of mushroom.</li>
          <li><B>&quot;Not measured&quot;</B> means we found no paper that looked for the compound in a water extract or tea. It is not a finding that the compound is absent.</li>
          <li><B>Species:</B> edible and supplement mushrooms only.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Know the Mushroom First</H2><P>Read what these fungi look like before you brew one: {HUB.filter((h) => h.guide).map((h, i, l) => (<span key={h.key}><A href={h.guide as string}>{h.name.toLowerCase()}</A>{i < l.length - 2 ? ', ' : i === l.length - 2 ? ' and ' : ''}</span>))}. You can also check a photo with the <A href="/">free mushroom identifier</A>. A name from an app is a starting point, not a green light.</P></Section>
    </ToolShell>
  )
}
