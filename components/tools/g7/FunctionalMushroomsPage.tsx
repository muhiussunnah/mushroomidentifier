import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SuSpeciesGrid, { type Sp } from './SuSpeciesGrid'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g7-functional.json'
import chagaRaw from '@/lib/data/g7-chaga-benefits.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const d = raw as unknown as { read: string; rows: (Sp & { query: string })[]; sum: Record<string, number>; extra: Record<string, number> }
const rows = d.rows; const x = d.extra; const read = longDate(d.read); const f = (n: number) => n.toLocaleString('en-US')
const sp = (k: string) => rows.find((r) => r.k === k) as Sp
const byTrials = [...rows].sort((a, b) => b.trials - a.trials); const top = byTrials[0]; const none = rows.filter((r) => r.trials === 0); const ten = rows.filter((r) => r.trials >= 10)
const lion = sp('lion'); const chaga = sp('chaga'); const turkey = sp('turkey'); const shiitake = sp('shiitake'); const reishi = sp('reishi'); const maitake = sp('maitake'); const cord = sp('cordyceps')
const per = (s: Sp) => Math.round(s.onMarket / s.trials)
const chagaClean = (chagaRaw as unknown as { overall: { all: { count: number } } }).overall.all.count
const gap = rows.filter((r) => r.trials > 0 && r.onMarket >= 60).sort((a, b) => b.onMarket / b.trials - a.onMarket / a.trials)
const FR = 'https://www.federalregister.gov/documents/2006/10/25/06-8895/conventional-foods-being-marketed-as-functional-foods-public-hearing-request-for-comments'
const NCI = 'https://www.cancer.gov/about-cancer/treatment/cam/hp/mushrooms-pdq'; const DSLD = 'https://dsld.od.nih.gov/'; const CTG = 'https://clinicaltrials.gov/'; const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
const TERM = (q: string) => `${PM}?term=${encodeURIComponent(q)}`
const DESC = `Functional mushrooms compared by human evidence: ${rows.length} species, from ${top.name.toLowerCase()} with ${top.trials} trial papers to chaga with ${chaga.trials}. Sortable PubMed, registry and label counts.`
const faq: Faq[] = [
  { q: 'What are functional mushrooms?', a: `Functional mushrooms is a sales term for mushrooms sold for a health effect beyond food value, such as lion's mane, reishi, cordyceps, chaga and turkey tail. It is not a legal or scientific class. PubMed holds ${x['term-functional']} papers that use the phrase, against ${f(x['term-medicinal'])} that say medicinal mushrooms.` },
  { q: 'Which functional mushroom has the most human research?', a: `By PubMed's clinical trial tags, ${byTrials[0].name.toLowerCase()} leads with ${byTrials[0].trials} papers, then ${byTrials[1].name.toLowerCase()} and ${byTrials[2].name.toLowerCase()} with ${byTrials[1].trials} each, and ${byTrials[3].name.toLowerCase()} with ${byTrials[3].trials}. Most of the shiitake and turkey tail papers are about purified extracts used beside cancer treatment, not about store supplements.` },
  { q: 'Do functional mushrooms work?', a: `It depends on the mushroom and the claim, and for most claims the proof is thin. ${ten.length} of the ${rows.length} mushrooms we counted have 10 or more papers tagged as human trials, and ${none.length} have none. A trial count is not a success count: many of the trials were small or found no benefit.` },
  { q: 'What are adaptogenic mushrooms?', a: `The same mushrooms under another sales name. Adaptogen is a word for substances said to help the body handle stress. PubMed holds ${x['term-adaptogenic']} papers with the phrase adaptogenic mushrooms in the title or summary, so it is a label from marketing, not from research.` },
  { q: 'What are functional mushroom drinks?', a: 'Coffees, teas, cocoa mixes and canned drinks with mushroom powder or extract added. The amount per serving is often small or not printed at all. Check whether the label gives milligrams for each mushroom before you compare products.' },
  { q: 'Are functional mushrooms approved by the FDA?', a: 'No. They are sold as dietary supplements or foods, which the FDA does not approve before sale. The National Cancer Institute states that the FDA has not approved the use of medicinal mushrooms as a treatment for cancer or any other medical condition.' },
  { q: 'Are functional mushrooms safe?', a: 'The kinds sold as food, such as shiitake, oyster and maitake, are eaten widely. Concentrated products are a different matter. Memorial Sloan Kettering lists cautions for chaga with blood thinners and diabetes medicine, chaga is high in oxalate, and other mushrooms have cautions of their own. Ask a pharmacist before you combine any of them with medicine.' },
]
export const functionalMushroomsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FunctionalMushroomsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: 'Functional Mushrooms', faq, dataset: { name: 'Functional mushrooms: human trial, registry and label counts for 15 species', description: DESC, variables: ['Mushroom', 'PubMed papers', 'Papers tagged as clinical trial', 'Randomized controlled trials', 'Registered studies', 'Supplement labels on the market', 'Products per published trial'], keywords: ['functional mushrooms', 'adaptogenic mushrooms', 'functional mushrooms drinks', 'medicinal mushroom trials'], creditTo: PM } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Functional mushroom evidence grid', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Functional Mushrooms" badges={['Evidence Grid', `${rows.length} mushrooms`, 'PubMed and NIH data']} updated={shortDate(d.read)} schema={schema}>
      <P><B>&quot;Functional mushrooms&quot; is a marketing term for mushrooms sold for a health effect beyond their food value, such as lion&apos;s mane, reishi, cordyceps, chaga and turkey tail. It is not a legal or scientific class.</B> Supplement and drink makers use it. Researchers mostly do not: PubMed holds {x['term-functional']} papers with the phrase and {f(x['term-medicinal'])} that say &quot;medicinal mushrooms&quot;. The useful question is how much each one has been tested in people, so we counted. {top.name} has {top.trials} papers tagged as human trials. Chaga has {chaga.trials}.</P>
      <SuSpeciesGrid rows={rows} />
      <Takeaways>
        <li><B>Most tested in people:</B> {byTrials.slice(0, 4).map((r) => `${r.name.toLowerCase()} (${r.trials})`).join(', ')}.</li>
        <li><B>No human trial on PubMed:</B> {none.map((r) => r.name.toLowerCase()).join(' and ')}, out of {f(chaga.all)} and {f(sp('woodear').all)} papers.</li>
        <li><B>Lion&apos;s mane:</B> {lion.trials} trial papers, {lion.rct} of them randomized, and {f(lion.onMarket)} products on the market. That is {per(lion)} products for each trial.</li>
        <li><B>Shiitake by comparison:</B> {f(shiitake.onMarket)} products and {shiitake.trials} trial papers, or {per(shiitake)} products per trial.</li>
        <li><B>The phrase is new.</B> Only {x['term-functional-to-2019']} of the {x['term-functional']} papers that say &quot;functional mushrooms&quot; appeared before 2020.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="which">Which Mushrooms Count as Functional Mushrooms?</H2>
        <P><B>There is no official list, so we took the names printed on US supplement labels.</B> The {rows.length} in our grid are the mushrooms that turn up in multi-mushroom products in the NIH label database, plus tremella, king trumpet, mesima and enoki. Seven of them account for most products: {[reishi, shiitake, cord, maitake, lion, turkey, chaga].map((r) => `${r.name.toLowerCase()} (${f(r.onMarket)})`).join(', ')}.</P>
        <P>The <A href={NCI}>National Cancer Institute</A> uses the older name, medicinal mushrooms, and says more than 100 species are used in Asia. It lists reishi, turkey tail, shiitake and maitake as some of the more common ones. None of the sales names, functional, medicinal or adaptogenic, changes what is in the jar.</P>
      </Section>
      <Section>
        <H2 id="proof">Do Functional Mushrooms Work?</H2>
        <P><B>Some have been tested a fair amount, most have not, and being tested is not the same as working.</B> The counts show three groups.</P>
        <Bullets>
          <li><B>Tested mostly as cancer-care extracts.</B> {x['turkey-trials-psk']} of the {turkey.trials} turkey tail trial papers name the purified extracts PSK or PSP, and {x['turkey-trials-cancer']} mention cancer. {x['shiitake-trials-lentinan']} of the {shiitake.trials} shiitake papers name lentinan or AHCC, and {x['shiitake-trials-cancer']} mention cancer. Those are hospital products, not the powders in stores.</li>
          <li><B>Tested a little.</B> Lion&apos;s mane ({lion.trials}), maitake ({maitake.trials}) and agaricus blazei ({sp('blazei').trials}) each have a handful of trials, most of them small.</li>
          <li><B>Not tested.</B> Chaga and wood ear have no paper tagged as a human trial. Tremella, king trumpet and mesima have 2 each, and enoki has 1.</li>
        </Bullets>
        <P>For what the trials found, see <To slug="/mushroom-coffee-benefits">the human trials table</To>, <To slug="/chaga-benefits">chaga benefits counted</To> and <To slug="/lions-mane-side-effects">lion&apos;s mane side effects</To>. Reishi comes with a label guide at <To slug="/reishi-supplements">reishi supplements</To>.</P>
      </Section>
      <Section>
        <H2 id="gap">Where Is the Gap Between Products and Proof Widest?</H2>
        <P><B>At chaga: {f(chaga.onMarket)} products on the market and no published human trial.</B> Dividing products by trial papers gives a rough measure of how far sales have run ahead of testing.</P>
        <Table head={['Mushroom', 'Products on the market', 'Human trial papers', 'Products per trial']}>{[...rows].filter((r) => r.onMarket >= 60).sort((a, b) => (b.trials ? b.onMarket / b.trials : 1e9) - (a.trials ? a.onMarket / a.trials : 1e9)).map((r) => (<Row key={r.k}><td className={td} style={strong}>{r.name}</td><td className={td}>{f(r.onMarket)}</td><td className={td}>{r.trials}</td><td className={td}>{r.trials ? per(r) : 'No trial to divide by'}</td></Row>))}</Table>
        <P>Among the mushrooms that have trials, {gap[0].name.toLowerCase()} shows the most products per trial ({per(gap[0])}), then {gap[1].name.toLowerCase()} ({per(gap[1])}). A product count is a count of labels, and one product can name ten mushrooms, so treat the ratio as a rough guide.</P>
      </Section>
      <Section>
        <H2 id="legal">Is &quot;Functional Mushroom&quot; a Legal Term?</H2>
        <P><B>No. US law has no such category.</B> The FDA wrote in a <A href={FR}>2006 Federal Register notice</A> that it &quot;has neither a definition nor a specific regulatory rubric for foods being marketed as &apos;functional foods&apos;&quot;. Mushroom products are sold as foods or as dietary supplements. The <A href={NCI}>National Cancer Institute</A> notes that supplements do not need FDA evaluation and approval before sale unless they claim to prevent or treat a disease, and that &quot;the FDA has not approved the use of medicinal mushrooms as a treatment for cancer or any other medical condition&quot;.</P>
        <P>So the word functional on a label is a promise from the seller. Nobody has checked it.</P>
      </Section>
      <Section>
        <H2 id="label">How Do You Read a Functional Mushroom Label?</H2>
        <P><B>Look for three things: the part used, the amount of each mushroom, and a measured compound.</B> Fruiting body and mycelium are different materials, and mycelium is often dried together with the grain it grew on. A blend may print one total for ten mushrooms. A beta-glucan percentage is a measurement, and the word polysaccharides alone is not. Our <To slug="/mushroom-complex">mushroom complex label decoder</To> works through each term with counts from the label database, so we do not repeat it here. For loose powders, see <To slug="/mushroom-powder">the mushroom powder decoder</To>.</P>
        <P><B>Functional mushroom drinks</B> follow the same rules with smaller amounts. Compare them in <To slug="/what-is-mushroom-coffee">what is mushroom coffee</To>, <To slug="/mushroom-tea">mushroom tea by type</To> and <To slug="/mushroom-matcha">mushroom matcha</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Papers:</B> <A href={PM}>PubMed</A>, searched {read}, by common and Latin names in titles and summaries. The exact search for each mushroom opens from its number in the grid. Chaga&apos;s {f(chaga.all)} includes papers on Chagas disease, which PubMed matches to the word. <To slug="/chaga-benefits">Our chaga page</To> removes them and counts {chagaClean}.</li>
          <li><B>Human trials:</B> PubMed&apos;s own tags &quot;clinical trial&quot; and &quot;randomized controlled trial&quot;. Tags miss some trials and include a few lab studies, so read the counts as a scale, not a census. A paper on two mushrooms counts for both.</li>
          <li><B>Registered studies:</B> <A href={CTG}>ClinicalTrials.gov</A>, searched {read} by intervention. We kept entries whose title or intervention names the mushroom, alone or in a mix. The registry&apos;s own result page is wider, and its chaga search also returns Chagas disease.</li>
          <li><B>Products:</B> the <A href={DSLD}>NIH Dietary Supplement Label Database</A>, {read}. A label counts when an ingredient line names the mushroom. &quot;On the market&quot; is the database&apos;s own flag, and package sizes count separately.</li>
          <li><B>Terms:</B> PubMed counts for the phrases <A href={TERM('"functional mushroom"[tiab] OR "functional mushrooms"[tiab]')}>functional mushrooms</A> and <A href={TERM('"medicinal mushroom"[tiab] OR "medicinal mushrooms"[tiab]')}>medicinal mushrooms</A>.</li>
          <li><B>Left out:</B> white button mushrooms, which labels list mostly as a vitamin D source, and agarikon, zhu ling and other names with only a few labels.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="next">Before You Buy</H2><P>A mushroom supplement is not a treatment, and this page is not medical advice. If you take medicine, are pregnant or have surgery planned, show the label to your doctor or pharmacist first. Our <To slug="/mushroom-coffee-side-effects">medicine checker</To> lists the published cautions by mushroom. To learn the fungi themselves, start with <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane</A>, <A href="/trametes-versicolor-turkey-tail">turkey tail</A> and <A href="/inonotus-obliquus-chaga">chaga</A>, or try the <A href="/">free mushroom identifier</A>.</P></Section>
    </ToolShell>
  )
}
