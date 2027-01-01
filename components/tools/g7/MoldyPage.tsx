import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsMoldCheck from '@/components/tools/g7/KsMoldCheck'
import { SEE, SMELL, MS, MOLD_CHECKED } from '@/components/tools/g7/KsMoldData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { primary, fmt } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const water = primary('white').n.water
const COLOR: Record<string, string> = { toss: '#b42318', care: '#8a5a00', keep: 'var(--text-primary)' }
const signs = [...SEE.filter((s) => s.k !== 'fine'), ...SMELL.filter((s) => s.k !== 'earthy')]
const toss = signs.filter((s) => s.level === 'toss').length
/* Share of Pseudomonas among the bacteria on white button mushrooms: fresh, after 6 days, by day 12 (Banerjee et al. 2026, citing Hou et al. 2023). */
const PSEUDO = [22.8, 68.7, 84.5]
const DESC = `Moldy or slimy mushrooms: toss or keep? ${toss} of ${signs.length} signs mean toss, because mushrooms are ${fmt(water, 0)}% water and mold cannot be cut off soft food. Check yours by look and smell.`
const faq: Faq[] = [
  { q: 'Can you eat moldy mushrooms?', a: `No. Food safety guidance is to discard soft, high-moisture produce with mold on it, because the mold can reach below the surface. Mushrooms are about ${fmt(water, 0)}% water. The cut-away rule, at least 1 inch around the spot, is only for firm foods such as hard cheese, carrots and cabbage.` },
  { q: 'Are slimy mushrooms OK to eat?', a: 'No. Slime is a film of spoilage bacteria, mostly Pseudomonas. Spoilage is normally noticed when bacteria reach 1 to 10 million per gram of food, and Oregon State University Extension says food with such spoilage signs should not be eaten. Washing the slime off does not undo the growth.' },
  { q: 'Why do my mushrooms smell fishy?', a: 'A fishy, ammonia-like or sour smell means bacteria are breaking the mushrooms down, and they should be thrown out. Studies of stored mushrooms name sulfur compounds, ethanol and acetic acid as the off odors. We found no study that identifies the fishy note itself.' },
  { q: 'Is white fuzz on mushrooms mold?', a: 'It can be, and you cannot tell by eye. Many websites say white fuzz is the mushroom\'s own mycelium, but we found no university or journal source confirming that for store mushrooms. Two mushroom molds, cobweb and Syzygites, begin as white cottony growth, and Syzygites has been recorded on packaged mushrooms in stores. The cautious answer is to toss them.' },
  { q: 'What are the brown spots on my mushrooms?', a: 'Dry, flat brown marks are usually bruises: handling makes the mushroom\'s own enzymes form dark pigment, and that is a quality flaw. Dark spots that are sunken, wet or slimy are bacterial blotch, a disease caused by Pseudomonas bacteria. Cook bruised mushrooms soon and toss wet, slimy ones.' },
  { q: 'Can you cut mold off mushrooms?', a: 'No. Extension services that restate USDA guidance say to cut at least 1 inch around mold only on firm, low-moisture foods, and to discard soft produce entirely. Mold grows threads that may not be visible, and its toxins have no taste or smell and survive cooking.' },
  { q: 'How do I keep mushrooms from going slimy?', a: 'Keep them cold and let them breathe. The University of New Hampshire warns against airtight containers, which cause fermentation and a slimy texture, and suggests a paper bag or vented pack. Utah State University Extension says to clean mushrooms only when you are ready to use them.' },
]
export const moldyMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MoldyPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: MOLD_CHECKED, crumb: 'Moldy Mushrooms', faq, dataset: { name: 'Spoilage signs on store mushrooms: cause, verdict and source', description: DESC, variables: ['Sign', 'Likely cause', 'Verdict', 'Source'], keywords: ['moldy mushrooms', 'slimy mushrooms', 'mushrooms smell fishy', 'can you eat moldy mushrooms'], creditTo: MS.ncsu } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Moldy mushroom toss-or-keep checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Moldy Mushrooms" badges={['Food Safety', 'Checker', 'Extension sources']} updated={shortDate(MOLD_CHECKED)} schema={schema}>
      <P><B>Throw out mushrooms with fuzzy mold, slime or a sour or fishy smell: mushrooms are {fmt(water, 0)}% water, and the rule of cutting 1 inch around mold works only on firm foods.</B> Dry bruises, open caps and wrinkles are aging, not rot, and those mushrooms can still be cooked. The checker below sorts what you see and smell into toss, check or keep, and shows the source for each call.</P>
      <KsMoldCheck />
      <Takeaways>
        <li><B>Mold on a soft food:</B> discard it whole. Cutting 1 inch around the spot is for firm foods only.</li>
        <li><B>Slime:</B> bacteria. Pseudomonas made up {PSEUDO[0]}% of the bacteria on fresh button mushrooms and {PSEUDO[1]}% after 6 days of storage.</li>
        <li><B>White fuzz:</B> cannot be cleared by eye. A mold that starts white has been recorded on packaged mushrooms in stores.</li>
        <li><B>Sour or fishy smell:</B> toss. Spoilage shows at 1 to 10 million bacteria per gram.</li>
        <li><B>Bruises and wrinkles:</B> quality loss. Mushrooms wilt after losing 5 to 10% of their weight in water.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Mushroom Spoilage Signs: Toss or Keep?</H2>
        <P><B>{toss} of the {signs.length} signs below mean the bin.</B> The verdict for each follows the source in the last column.</P>
        <Table head={['What you notice', 'What it is', 'Verdict', 'Source']}>{signs.map((s) => (<Row key={s.k}><td className={td} style={{ ...strong, minWidth: 130 }}>{s.short}</td><td className={td} style={{ minWidth: 220 }}>{s.what}</td><td className={td} style={{ color: COLOR[s.level], fontWeight: 600, minWidth: 120 }}>{s.verdict}</td><td className={td}><A href={s.why.u}>{s.why.who}</A></td></Row>))}</Table>
        <P>For how many days mushrooms keep in the fridge, freezer or pantry, use the date checker in <To slug="/how-long-do-mushrooms-last">how long do mushrooms last</To>.</P>
      </Section>
      <Section>
        <H2 id="white">Is White Fuzz on Mushrooms Mold or Mycelium?</H2>
        <P><B>It can be either, and the two look alike.</B> A mushroom is made of the same white threads as the mycelium it grew from, and many websites say the fuzz is those threads growing again. We looked for a university, industry or journal source that confirms this for store mushrooms and found none.</P>
        <P>What is documented is the opposite case. A growers&apos; <A href={MS.syzygites}>fact sheet on Syzygites megalocarpus</A> describes a mold that is white at first, then yellow to golden brown, then grey. It tolerates low temperatures and has been seen in packaged mushrooms after harvest, &quot;the mould appearing while on the store shelf&quot;. <A href={MS.ahdbCobweb}>Cobweb disease</A> also starts as cottony white patches. The same fact sheet notes that in the early stages the two are hard to tell apart.</P>
        <P>So white fuzz is not proof of safety, and it is not proof of mold either. Since mold on soft food means discard, we file white fuzz under toss. If you grow mushrooms and see fuzz on a kit or a tub, that is a different question: see <To slug="/mycelium-or-mold">mycelium or mold</To> and <To slug="/cobweb-mold">cobweb mold</To>.</P>
      </Section>
      <Section>
        <H2 id="cut">Why Can You Not Cut the Mold Off a Mushroom?</H2>
        <P><B>Because mushrooms are soft and wet, and mold travels through soft, wet food.</B> <A href={MS.ncsu}>NC State Extension</A>, restating USDA guidance, puts soft fruits and vegetables in the pitch column: they have high moisture and can be contaminated below the surface. <A href={MS.ucanr}>UC Agriculture and Natural Resources</A> explains the other side: mold cannot easily penetrate dense hard cheese and firm fruits and vegetables with low moisture, so there you cut at least 1 inch around and below the spot.</P>
        <P>Raw white mushrooms are {fmt(water, 1)}% water in USDA data. What you see on the surface is only part of the mold: it may have root threads deep in the food, and some molds make toxins that are invisible, have no taste or smell and are not destroyed by heat. That is also why <A href={MS.ncsu}>the advice</A> is not to sniff moldy food.</P>
      </Section>
      <Section>
        <H2 id="slimy">Are Slimy Mushrooms OK to Eat?</H2>
        <P><B>No. Slime means bacteria have taken over the surface.</B> A <A href={MS.banerjee}>2026 review of mushroom microbiology</A> reports that Pseudomonas made up {PSEUDO[0]}% of the bacteria on fresh white button mushrooms, {PSEUDO[1]}% after 6 days of storage and {PSEUDO[2]}% by day 12. These bacteria grow at fridge temperature and bring slime, discoloration, unpleasant odors and soft spots.</P>
        <P>Spoilage bacteria are not the same as the germs that cause food poisoning, and <A href={MS.oregon}>Oregon State University Extension</A> says spoilage bacteria do not cause illness but make food deteriorate. Its advice is still not to eat food that shows spoilage. The same review lists Listeria, Salmonella and Bacillus cereus among bacteria found on stored mushrooms, and a slimy pack has had the time and moisture for anything to grow. The <A href={MS.ucHandbook}>UC food safety handbook</A> puts the point where spoilage becomes noticeable at 1 to 10 million organisms per gram.</P>
      </Section>
      <Section>
        <H2 id="smell">Why Do Mushrooms Smell Fishy or Sour?</H2>
        <P><B>Because their chemistry changes as they spoil.</B> Fresh mushrooms smell earthy from eight-carbon compounds such as 1-octen-3-ol. A <A href={MS.moayedi}>2026 study of mushroom aroma</A> found that storage shifts the mix toward ethanol, acetaldehyde and the sulfur compound methanethiol, with acetic acid behind sour notes. Ethanol passed 10,000 parts per billion after 8 days at room temperature and served as a reliable spoilage marker.</P>
        <P>No study we found names the compound behind a fishy or ammonia smell in mushrooms, so we will not guess. The practical rule does not need the chemistry: a sour or putrid odor is one of the two classic signs of spoilage, next to slime.</P>
      </Section>
      <Section>
        <H2 id="spots">Are Brown Spots Bruises or Bacteria?</H2>
        <P><B>Dry and flat is a bruise. Sunken, wet or slimy is bacterial blotch.</B> Bruising is the mushroom&apos;s own chemistry: enzymes turn phenols into dark melanin wherever cells are damaged. A <A href={MS.dawadi}>2022 review</A> reports that 10 seconds of damage changes mushrooms as much as 7 days of storage at 5 °C.</P>
        <P>Blotch is an infection. <A href={MS.taparia}>Pseudomonas tolaasii</A> causes small, sunken, dark brown spots, and <A href={MS.ahdbBlotch}>ginger blotch</A> gives lighter, ginger-colored marks. It needs a wet cap surface, which is why the <A href={MS.pnw}>Pacific Northwest disease handbook</A> tells growers to avoid surface wetness. We found no source that says whether blotched mushrooms harm people. Treat a few dry spots as a quality flaw and anything wet as spoilage.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Mold rules:</B> <A href={MS.ncsu}>NC State Extension</A>, <A href={MS.uconn}>UConn Extension</A>, <A href={MS.ucanr}>UC Agriculture and Natural Resources</A> and <A href={MS.ohio}>Ohio State University Extension</A>, all restating USDA guidance. None of them names mushrooms. We apply their rule for soft, high-moisture produce.</li>
          <li><B>Spoilage and storage:</B> <A href={MS.ucHandbook}>UC food safety handbook</A>, <A href={MS.oregon}>Oregon State</A>, <A href={MS.fda}>FDA refrigerator facts</A>, <A href={MS.unh}>University of New Hampshire</A>, <A href={MS.usu}>Utah State</A>, <A href={MS.iowa}>Iowa State</A>.</li>
          <li><B>Research:</B> <A href={MS.banerjee}>Banerjee 2026</A>, <A href={MS.castellanos}>Castellanos-Reyes 2021</A>, <A href={MS.dawadi}>Dawadi 2022</A>, <A href={MS.taparia}>Taparia 2020</A>, <A href={MS.moayedi}>Moayedi 2026</A>. <B>Mushroom molds:</B> <A href={MS.syzygites}>Syzygites fact sheet (July 2018)</A>, AHDB on <A href={MS.ahdbCobweb}>cobweb</A> and <A href={MS.ahdbGreen}>green mold</A>. All read on {longDate(MOLD_CHECKED)}.</li>
          <li><B>Limits:</B> the USDA &quot;Molds on Food&quot; page itself did not open for us, so its rules are quoted through extension services. No source covers white fuzz on store mushrooms directly. The farm disease pages describe crops, not kitchens.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>When the signs disagree, toss.</B> No checker can see your food. To stretch a fresh pack instead, see <To slug="/can-you-freeze-mushrooms">can you freeze mushrooms</To>.</P>
    </ToolShell>
  )
}
