import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsFodmapPick from '@/components/tools/g7/KsFodmapPick'
import { FOD_ROWS, FS, MANNITOL, TREHALOSE_FRESH, CUTOFF_G, FOD_CHECKED, MONASH_PAGES, MONASH_MUSHROOM_PAGES, NOT_OPEN, mannitolMg } from '@/components/tools/g7/KsFodmapData'
import { fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const SERVE = 75
const inServe = mannitolMg(SERVE, MANNITOL.fresh) / 1000
const drop = Math.round((1 - MANNITOL.blanched / MANNITOL.fresh) * 100)
/* Hess et al. 2018: 226 g of roasted mushrooms per serving, mannitol 2.96% by the trial's lab analysis. */
const HESS_G = 226, HESS_PCT = 2.96, hessMannitol = (HESS_G * HESS_PCT) / 100
const YAO_DOSE = 10, yaoKg = YAO_DOSE / (MANNITOL.fresh / 1000) / 10
const COLOR: Record<string, string> = { high: '#8a5a00', mid: '#8a5a00', low: 'var(--accent)', none: 'var(--text-muted)' }
const DESC = `Fresh button mushrooms are high FODMAP, but oyster mushrooms are low at ${SERVE} g and canned champignons pass. See what Monash publishes openly for ${FOD_ROWS.length} types and forms.`
const faq: Faq[] = [
  { q: 'Are mushrooms low FODMAP?', a: `Most fresh mushrooms are not. Monash University lists mushrooms as high FODMAP and particularly rich in mannitol. Two exceptions are published openly: oyster mushrooms are low FODMAP at a ${SERVE} gram serve, and canned champignons in brine, drained and rinsed, get a green light.` },
  { q: 'Which mushrooms are low FODMAP?', a: `Oyster mushrooms, at 1 standard serve of ${SERVE} grams (2.65 oz), and canned champignon mushrooms in brine. Those are the only two that Monash names as low FODMAP on its public pages. Ratings for shiitake, portobello, enoki and others are only in the paid Monash app.` },
  { q: 'Are canned mushrooms low FODMAP?', a: 'Monash says canned mushrooms were tested and get the green light, probably because of how they are processed, and recommends rinsing them. A lab study shows why: mannitol moves out of the mushroom into the brine within about two days. Monash does not state the serving size openly.' },
  { q: 'Do mushrooms cause gas?', a: 'They can, especially in large portions and at first. In a trial of 32 healthy adults who ate 226 grams of roasted mushrooms twice a day, gas and flatulence scores were higher than on a meat diet on days 1 and 2. By day 10 there was no difference.' },
  { q: 'Why do mushrooms give me gas?', a: 'Three carbohydrates are candidates. Mannitol is slowly absorbed, draws water into the bowel and is fermented by gut bacteria into gas. Mushroom fiber, including chitin and beta-glucans, also reaches the colon. Trehalose, the mushroom sugar, causes symptoms in the few people who lack the enzyme trehalase.' },
  { q: 'Are shiitake mushrooms low FODMAP?', a: 'Monash has not published a shiitake rating on its public pages. A 2020 lab paper found 59 to 79 milligrams of mannitol per gram of dry shiitake, along with trehalose and arabitol, so shiitake is not mannitol-free. Check the Monash app or ask a FODMAP-trained dietitian.' },
  { q: 'Does cooking make mushrooms low FODMAP?', a: 'Not reliably. Monash says it cannot currently recommend cooking as a way to lower FODMAPs. In its own lab project, microwaving diced mushrooms in water and rinsing them cut total FODMAPs by 58%, but they still rated moderate or high.' },
]
export const fodmapMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FodmapPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: FOD_CHECKED, crumb: 'Are Mushrooms Low FODMAP', faq, dataset: { name: 'Mushrooms and FODMAPs: open Monash ratings and lab mannitol values', description: DESC, variables: ['Mushroom type and form', 'Monash open rating', 'Serve stated openly', 'Mannitol by lab measurement'], keywords: ['are mushrooms low fodmap', 'mushrooms fodmap', 'do mushrooms cause gas'], creditTo: FS.list } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom FODMAP picker and mannitol estimate', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Are Mushrooms Low FODMAP" badges={['FODMAP', 'Monash open data', 'Lab values']} updated={shortDate(FOD_CHECKED)} schema={schema}>
      <P><B>Most fresh mushrooms are high FODMAP because of mannitol, but oyster mushrooms are low FODMAP at a {SERVE} g serve and canned champignons get a green light from Monash University.</B> Monash keeps most serving sizes in its paid app. We read all {MONASH_PAGES} pages of its public site and list only what it states openly, next to mannitol figures from lab papers. Where nothing is public, the table says so.</P>
      <KsFodmapPick />
      <Takeaways>
        <li><B>Fresh button mushrooms:</B> high FODMAP. One lab measured {fx(MANNITOL.fresh)} mg of mannitol per 100 g, so a {SERVE} g serve holds about {fx(inServe, 2)} g.</li>
        <li><B>Oyster mushrooms:</B> low FODMAP at {SERVE} g (2.65 oz), the only fresh mushroom on the Monash shopping list.</li>
        <li><B>Canned champignons in brine:</B> green light. Drain and rinse them.</li>
        <li><B>Microwaving in water:</B> total FODMAPs down 58%, still not low.</li>
        <li><B>Gas:</B> more on days 1 and 2 of a mushroom-heavy diet in a 32-person trial, no difference by day 10.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">FODMAP Rating of Mushrooms by Type and Form</H2>
        <P><B>{FOD_ROWS.filter((r) => r.rating === 'low').length} of {FOD_ROWS.length} rows have an open low FODMAP rating, and only one comes with a serving size.</B> &quot;{NOT_OPEN}&quot; means Monash may have tested it, but the result is not on a public page.</P>
        <Table head={['Mushroom and form', 'Monash, open pages', 'Serve stated openly', 'Lab data', 'Sources']}>{FOD_ROWS.map((r) => (<Row key={r.k}><td className={td} style={{ ...strong, minWidth: 150 }}>{r.l}</td><td className={td} style={{ color: COLOR[r.rating], fontWeight: 600, minWidth: 130 }}>{r.monash}</td><td className={td} style={{ minWidth: 110 }}>{r.serve}</td><td className={td} style={{ minWidth: 200 }}>{r.lab}</td><td className={td} style={{ minWidth: 120 }}>{r.src.map((s, i) => (<span key={s.u + s.t}>{i ? ', ' : ''}<A href={s.u}>{s.t}</A></span>))}</td></Row>))}</Table>
        <P>Of the {MONASH_PAGES} public Monash pages, {MONASH_MUSHROOM_PAGES} mention mushrooms. None names shiitake, portobello, cremini, enoki, porcini or king oyster.</P>
      </Section>
      <Section>
        <H2 id="canned">Why Are Canned Mushrooms Lower in FODMAPs?</H2>
        <P><B>The FODMAPs dissolve into the liquid, and the liquid goes down the drain.</B> <A href={FS.processing}>Monash explains</A> that boiling, straining and canning lower FODMAP content because water-soluble FODMAPs leach into the surrounding liquid, and <A href={FS.faq}>its FAQ</A> says canning and pickling had the most dramatic effect of the methods tested.</P>
        <P>A <A href={FS.jab}>2022 lab study of button mushrooms</A> shows the same thing for mannitol. Fresh mushrooms held {fx(MANNITOL.fresh)} mg per 100 g. After blanching in water they held {fx(MANNITOL.blanched)} mg, {drop}% less. Once in brine, the mannitol in the mushroom and in the brine evened out by day 2. That is why the advice is to drain and rinse. More on labels and sodium in <To slug="/canned-mushrooms">canned mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="gas">Do Mushrooms Cause Gas?</H2>
        <P><B>In one controlled trial they did for the first two days, then the effect faded.</B> <A href={FS.hess}>Hess and colleagues (2018)</A> gave 32 healthy adults {HESS_G} g of roasted white button mushrooms twice a day for 10 days, against meat. On day 1 the flatulence score was 2.95 on the mushroom diet and 0.67 on meat. By day 10 the two diets did not differ, and breath hydrogen never did.</P>
        <P>Those were big portions. By the trial&apos;s own lab analysis the roasted mushrooms were {HESS_PCT}% mannitol, which makes about {fx(hessMannitol, 1)} g of mannitol in each serving. <A href={FS.polyols}>Monash describes</A> the mechanism: polyols such as mannitol are absorbed slowly, pull water into the bowel and are fermented by gut bacteria, which makes gas. The authors also point to fiber: the mushroom cell wall is built from chitin and beta-glucans, which they say human enzymes do not break down. See <To slug="/fiber-in-mushrooms">fiber in mushrooms</To> for amounts by type.</P>
      </Section>
      <Section>
        <H2 id="mannitol">How Much Mannitol Is Too Much?</H2>
        <P><B>The low FODMAP cut-off reported for mannitol is under {fx(CUTOFF_G, 2)} g per serve, and {SERVE} g of fresh button mushrooms holds about {fx(inServe / CUTOFF_G, 1)} times that.</B> The cut-off figure comes from a <A href={FS.cut}>2023 review</A> that cites Monash researchers. Monash&apos;s own public pages describe its cut-offs as the amount most people with IBS tolerate, without printing the numbers. The multiplication is ours, from one lab&apos;s mannitol value.</P>
        <P>Tolerance differs widely. In a <A href={FS.yao}>2014 study by Yao and colleagues</A>, 80% of 20 people with IBS and 43% of 21 healthy people fully absorbed a {YAO_DOSE} g dose of mannitol, the amount in roughly {fx(yaoKg, 1)} kg of fresh button mushrooms. Symptoms rose only in the IBS group, whether or not the mannitol was absorbed. In a <A href={FS.dimidi}>2023 study of a FODMAP app</A> from King&apos;s College London, users failed 154 of 761 mannitol challenges, with mushrooms one of four test foods. So most people who tested mannitol passed.</P>
      </Section>
      <Section>
        <H2 id="trehalose">Could It Be Trehalose and Not Mannitol?</H2>
        <P><B>Rarely.</B> Trehalose is the typical mushroom sugar: the 2022 lab study found {fx(TREHALOSE_FRESH)} mg per 100 g of fresh button mushrooms. People who lack the enzyme trehalase cannot digest it. <A href={FS.murray}>Murray and colleagues (2000)</A> report that deficiency in 8% of Greenlanders and call it rare elsewhere: among 400 UK patients they found one borderline case. In a <A href={FS.arola}>Finnish study</A>, 19 of 64 selected subjects had clear symptoms after a 25 g trehalose load, far more than a plate of mushrooms contains.</P>
        <P>Gut symptoms from mannitol or trehalose are an intolerance, not an allergy. The difference matters: see <To slug="/mushroom-allergy">mushroom allergy</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Monash University, public pages only:</B> <A href={FS.list}>high and low FODMAP foods</A>, <A href={FS.shop}>low FODMAP shopping list</A> (February 3, 2025), <A href={FS.soup}>recipe note on canned champignons</A> (December 2, 2019), <A href={FS.burger}>recipe note on button mushrooms</A>, <A href={FS.micro}>microwaving project</A> (May 29, 2026), <A href={FS.processing}>processing</A>, <A href={FS.polyols}>polyols</A>, <A href={FS.gentle}>gentle diet</A>, <A href={FS.lights}>traffic lights</A>, <A href={FS.faq}>FAQ</A>.</li>
          <li><B>Lab measurements:</B> <A href={FS.jab}>Jablonska-Rys and colleagues 2022</A> (button mushroom, full text), <A href={FS.gao}>Gao and colleagues 2020</A> (shiitake, dry weight), <A href={FS.muir}>Muir and colleagues 2009</A> (abstract: sorbitol and mannitol in 18 vegetables ranged from 0.09 to 2.96 g per 100 g).</li>
          <li><B>Trials:</B> <A href={FS.hess}>Hess 2018</A>, <A href={FS.yao}>Yao 2014</A> (abstract), <A href={FS.dimidi}>Dimidi 2023</A>, <A href={FS.arola}>Arola 1999</A> and <A href={FS.murray}>Murray 2000</A> (abstracts). All read on {longDate(FOD_CHECKED)}.</li>
          <li><B>Limits:</B> we did not use the paid Monash app or sites that repeat it. The cut-off is quoted from a review, not from Monash directly. Mannitol varies with variety, maturity and storage, and each lab figure is one study. USDA FoodData Central lists no mannitol value for mushrooms.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>This page reports published data and is not dietary advice.</B> Monash describes the FODMAP diet as a three-step process, best done with a trained dietitian. For the numbers on the low FODMAP exception, see <To slug="/oyster-mushroom-nutrition-facts">oyster mushroom nutrition facts</To>.</P>
    </ToolShell>
  )
}
