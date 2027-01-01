import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import DrStudyFilter from './DrStudyFilter'
import { READ, TT_STUDIES, TT_BREWS, NCI, MSK_TT, PEI, COCHRANE, TORKELSON } from './DrTeaData'
import counts from '@/lib/data/g7-tea-trials.json'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const read = longDate(READ); const N = TT_STUDIES.length; const psk = TT_STUDIES.filter((s) => s.kind === 'PSK').length
const pm = (counts as unknown as { rows: Record<string, { trials: number; hot: number; url: string }> }).rows.turkey
const DESC = `Turkey tail tea: simmer dried turkey tail 15 to 20 minutes. The cancer studies used 3 g a day of PSK extract instead, in trials with 8,009 patients.`
const faq: Faq[] = [
  { q: 'How do you make turkey tail mushroom tea?', a: 'Simmer dried, ground or torn turkey tail in water for 15 to 20 minutes, then strain. One naturalist\'s recipe uses 2 to 3 tablespoons of ground dried turkey tail per pot. The brackets are woody, so the tea is strained and the solids are thrown away.' },
  { q: 'How do you dry turkey tail mushrooms?', a: 'Clean them, then dry until they snap. The recipe we read uses an oven on its lowest setting, 150 °F, for about four hours, and says a dehydrator or a few days of air drying also work. They are dry when they crack like a potato chip.' },
  { q: 'Is turkey tail tea the same as PSK?', a: 'No. PSK is a purified hot-water extract made from cultured turkey tail mycelium and sold as a prescription product in Japan. Home tea is a short simmer of wild fruiting bodies. No study we found has measured what that tea contains or tested it in people.' },
  { q: 'What did the turkey tail cancer studies use?', a: 'Almost all used PSK at 3 g a day, taken with chemotherapy after surgery. One pooled analysis covers 8 randomized trials and 8,009 people with stomach cancer. A small US safety study used 3 to 9 g a day of freeze-dried mycelium in capsules.' },
  { q: 'Does turkey tail tea help the immune system?', a: 'That has not been tested for the tea. PSK changed immune measures and survival in cancer patients who also had chemotherapy. Those results cannot be carried over to a home brew or to healthy people.' },
  { q: 'Is turkey tail tea safe?', a: 'Memorial Sloan Kettering says it is generally safe to use the mushroom in food and tea. It lists dark stools and darkened fingernails as possible side effects, and says to talk to your healthcare provider first if you are pregnant or breastfeeding. The bigger risk with a wild find is picking the wrong mushroom.' },
]
export const turkeyTailTeaMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TurkeyTailTeaPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: READ, crumb: 'Turkey Tail Tea', faq, dataset: { name: 'Turkey tail: what the human studies used', description: DESC, variables: ['Product', 'How it is made', 'Daily amount', 'Who was studied', 'Participants', 'Result', 'Source'], keywords: ['turkey tail tea', 'turkey tail mushroom tea', 'dry turkey tail mushroom', 'PSK'], creditTo: NCI } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Turkey Tail Tea" badges={['Study Filter', `${N} study rows`, 'Brew and drying notes']} updated={shortDate(READ)} schema={schema}>
      <P><B>Turkey tail tea is dried turkey tail simmered in water for 15 to 20 minutes and strained. It is not what the cancer studies tested: they used 3 g a day of PSK, a purified hot-water extract of cultured mycelium.</B> The National Cancer Institute summary counts 8,009 patients in 8 randomized trials of PSK for stomach cancer alone. We found no study of the home tea.</P>
      <DrStudyFilter />
      <Takeaways>
        <li><B>Studied product:</B> PSK, 3 g a day, with chemotherapy. {psk} of our {N} study rows are PSK.</li>
        <li><B>Largest pool:</B> 8 randomized trials, 8,009 people with stomach cancer, survival hazard ratio 0.88.</li>
        <li><B>Cochrane, 2022:</B> 7 trials, 1,569 people with colorectal cancer, low-certainty evidence of a small survival gain.</li>
        <li><B>Home tea:</B> no human study found. PubMed lists {pm.trials} clinical-trial records for turkey tail products, and {pm.hot} of them name an extract such as PSK.</li>
        <li><B>Drying:</B> about four hours at 150 °F in one recipe, until the pieces crack like a chip.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brew">How Do You Make Turkey Tail Tea?</H2>
        <P><B>Dry it, grind or tear it, simmer for 15 to 20 minutes, and strain.</B> We found few recipes that give numbers, and no lab study of a home brew. The last row shows how different the studied product is.</P>
        <Table head={['Source', 'Kind', 'Amount', 'Heat', 'Time', 'Notes']}>{TT_BREWS.map((b) => (<Row key={b.who}><td className={td} style={{ minWidth: 150 }}>{b.u === PEI ? b.who : <A href={b.u}>{b.who}</A>}</td><td className={td}>{b.kind}</td><td className={td} style={{ ...strong, minWidth: 170 }}>{b.amount}</td><td className={td}>{b.heat}</td><td className={td}>{b.time}</td><td className={td} style={{ minWidth: 200 }}>{b.note}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="dry">How Do You Dry Turkey Tail Mushrooms?</H2>
        <P><B>Low heat until they snap.</B> The recipe of the foraging site PEI Untamed dries them in an oven on its lowest setting, 150 °F, for about four hours, and says a dehydrator or a few days in open air also work. The test is simple: a dry piece cracks like a potato chip. The author then grinds the dried brackets in a blender and keeps the powder in a glass jar. For times and temperatures for other kinds, see <A href="/how-to-dry-mushrooms">how to dry mushrooms</A>.</P>
      </Section>
      <Section>
        <H2 id="psk">Is Home Tea the Same as the Extract in the Studies?</H2>
        <P><B>No, in three ways.</B></P>
        <Bullets>
          <li><B>Different part.</B> PSK comes from mycelium grown in culture. Tea is made from the wild fruiting body.</li>
          <li><B>Purified.</B> The <A href={NCI}>National Cancer Institute</A> describes PSK as a purified hot-water extract and a proprietary product. Between 25% and 38% of its weight is protein bound to the sugar chains.</li>
          <li><B>Measured amount.</B> Trial patients took 3 g of the extract every day along with chemotherapy, for anything from four weeks to three years. Nobody has published how much of anything a cup of tea holds.</li>
        </Bullets>
        <P>The one US study with whole material did not use tea either. It gave <A href={TORKELSON}>3, 6 or 9 g a day of freeze-dried mycelium</A> in capsules to women who had finished radiation for breast cancer. Nine women finished it, and it was designed to test safety.</P>
      </Section>
      <Section>
        <H2 id="evidence">How Strong Is the Evidence for Turkey Tail?</H2>
        <P><B>Strongest for PSK next to chemotherapy in Japan, and still rated low certainty by independent reviewers.</B> The <A href={COCHRANE}>2022 Cochrane review</A> of colorectal cancer found low-certainty evidence of a small gain in five-year survival and could not tell whether side effects of chemotherapy changed. It also notes that the chemotherapy used in those trials is no longer the preferred kind. Memorial Sloan Kettering adds that the FDA has not approved turkey tail extracts as cancer treatments. None of this is a reason to delay or replace treatment. If you have cancer, bring any supplement or tea to your oncology team first.</P>
      </Section>
      <Section>
        <H2 id="safe">Is Turkey Tail Tea Safe?</H2>
        <P><B>Memorial Sloan Kettering says it is generally safe to use the mushroom in food and tea.</B> Its <A href={MSK_TT}>monograph</A>, updated April 22, 2026, lists dark stools and darkened fingernails as possible side effects, and mild blood and stomach effects when extracts were used with chemotherapy, which the chemotherapy itself may have caused. It says to talk to your healthcare provider before using it in any form if you are pregnant or breastfeeding, because safety is not known.</P>
        <P>The risk you control is the identification. The National Cancer Institute notes that some other Trametes species are hard to tell from turkey tail. Work through <A href="/turkey-tail-mushroom-identification">turkey tail mushroom identification</A> and <To slug="/turkey-tail-look-alikes">turkey tail look-alikes</To> before you dry anything.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Studies:</B> the <A href={NCI}>National Cancer Institute PDQ summary on medicinal mushrooms</A>, updated November 6, 2024, read {read}, plus the PubMed records linked in the table. We worked from summaries, not full trial reports, except for the 2012 US study.</li>
          <li><B>Counts:</B> <A href={pm.url}>PubMed</A> on {read} listed {pm.trials} records tagged as clinical trials for turkey tail, PSK or PSP. {pm.hot} of them name a hot-water product such as PSK. A search for turkey tail with tea, decoction or infusion returned 10 records, none of them a human study of tea.</li>
          <li><B>Recipes:</B> two web recipes with numbers. Seller pages with brewing directions did not load for us that day. The tablespoon amounts have no weight or water volume, so we do not convert them.</li>
          <li><B>Not covered:</B> dogs. That is a separate page, <To slug="/turkey-tail-mushroom-for-dogs">turkey tail for dogs</To>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">More on Mushroom Teas</H2><P>See <To slug="/mushroom-tea">which compounds reach the cup, by mushroom</To>, or the brew calculators for <To slug="/chaga-tea">chaga tea</To> and <To slug="/lions-mane-tea">lion&apos;s mane tea</To>. Not sure what is growing on your log? Try the <A href="/">free mushroom identifier</A>, then confirm with a local expert.</P></Section>
    </ToolShell>
  )
}
