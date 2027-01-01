import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhSellTool, { GhSellRules } from './GhSellTool'
import To from '@/components/tools/g5/To'
import { SE, inGroup, type Ref } from './GhSellData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = SE.read
const N = SE.verified
const idStates = inGroup('id').length; const recStates = inGroup('rec').length; const noStates = inGroup('no')
const days90 = SE.states.filter((s) => /90 days|ninety days/.test(s.rule)).map((s) => s.st)
const va = SE.budgets.va; const fa = SE.budgets.fa; const uvm = SE.budgets.uvm
const money = (v: number) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const R = ({ r }: { r: Ref }) => <A href={r.u}>{r.n}</A>
const DESC = `How to sell mushrooms: wild mushroom sale rules for ${N} states with agency links, the FDA Food Code rule, and a profit tool for weekly margin and break-even pounds.`
const faq: Faq[] = [
  { q: 'Do I need a license to sell mushrooms?', a: 'For fresh, whole cultivated mushrooms, often not: Wisconsin requires no license to wholesale unprocessed mushrooms, and Ohio lets farms under $25,000 a year in produce sales sell raw mushrooms directly to people without a state inspection. Wild mushrooms are different. Most states we checked require a certified, licensed or approved identifier first. Ask your state agency and county health department.' },
  { q: 'Can I sell wild mushrooms at a farmers market?', a: `It depends on the state. Of the ${N} states we checked, ${idStates} require a certified, licensed or approved identifier, and ${noStates.map((s) => s.st).join(' and ')} do not allow wild mushroom sales in general. Indiana names farmers markets in its rule: no wild mushrooms there without inspection by a registered identification expert.` },
  { q: 'Can I sell morels that I picked?', a: 'Only where the state allows it and you meet its identifier rule. Iowa covers morels in its certification workshop, Indiana has a class of identifier for morels only, and Kansas keeps a registry of approved identifiers. Picking for sale on public land can also need a permit.' },
  { q: 'How do I become a certified mushroom identifier?', a: 'Take the course your state accepts. Wisconsin and Minnesota accept identification courses from an accredited college, university or mycological society. Georgia recognizes specific courses. New Hampshire issues a state license after a course. Vermont accepts Mushroom Mountain certification and the New Hampshire license.' },
  { q: 'Can I sell dried or sliced mushrooms?', a: 'Processing changes the rules. Wisconsin requires a license once mushrooms are cut, sliced or dried. Ohio puts slicing, freezing and powdering under its food processing rules, with an inspection. The federal model rule also treats packaged wild mushrooms from a regulated food processing plant as a separate case.' },
  { q: 'What records do I need when I sell wild mushrooms?', a: `The FDA model lists four things for the buyer's file: the scientific and common name, a statement that the mushroom was identified fresh, the name and contact details of the identifier and seller, and the identifier's training. ${days90.join(', ')} set a 90-day period for keeping such records.` },
  { q: 'Is selling mushrooms profitable?', a: `It depends on the price you get and your hours. A Virginia extension budget for ${va.logs} shiitake logs needed ${va.breakEvenLb.toLocaleString('en-US')} lb to break even and expected ${va.lbSold.toLocaleString('en-US')} lb sold over four fruiting years, so the margin was thin. Labor was the largest cost. The tool on this page runs the same math for your own numbers.` },
]
export const sellMushroomsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function SellMushroomsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How to Sell Mushrooms', faq, dataset: { name: 'Wild mushroom sale rules by US state', description: `What ${N} US states ask of people who sell wild mushrooms: identifier certification, licenses, buyer records, the agency in charge and the state or university page the rule was read from.`, variables: ['State', 'What the state asks', 'Rule', 'Agency', 'Source', 'Date of source'], keywords: ['how to sell mushrooms', 'sell mushrooms', 'selling wild mushrooms', 'wild mushroom certification', 'mushroom identification expert'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom profit and break-even calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Sell Mushrooms" badges={['Rules by State', `${N} states checked`, 'Profit Tool']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>To sell wild mushrooms you usually need a certified, licensed or approved identifier: {idStates} of the {N} states we checked require one, and {noStates.length} do not allow wild sales at all.</B> Cultivated mushrooms are simpler. Fresh and whole, they are treated as raw farm produce, and the rules tighten only when you slice, dry or package them. Find your state, then run your numbers in the profit tool below.</P>
      <GhSellRules />
      <Takeaways>
        <li><B>Identifier required:</B> {idStates} of {N} checked states want a certified, licensed or approved identifier for wild mushrooms.</li>
        <li><B>Not allowed:</B> {noStates.map((s) => s.st).join(' and ')} do not allow the sale of wild-picked mushrooms in general.</li>
        <li><B>90 days:</B> the time {days90.join(', ')} give for keeping purchase or identification records.</li>
        <li><B>Why the rules exist:</B> the FDA counts about {SE.fda.deadly} deadly and {SE.fda.toxic} toxic species among more than {SE.fda.species.toLocaleString('en-US')} in North America.</li>
        <li><B>Cultivated:</B> Ohio farms under $25,000 a year in produce sales can sell raw mushrooms directly with no state inspection.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="profit">Mushroom Profit Calculator</H2>
        <P><B>Weekly margin is sales minus supplies, the market fee and your paid hours.</B> The tool also shows how many pounds cover your fixed costs for the week.</P>
        <GhSellTool />
      </Section>
      <Section>
        <H2 id="fda">What Does the FDA Food Code Say About Wild Mushrooms?</H2>
        <P><B>Section 3-201.16 says mushrooms picked in the wild shall not be offered for sale or service by a food establishment unless the establishment has been approved to do so.</B> The Food Code is a model. Each state adopts its own version, which is why the table below differs from state to state.</P>
        <Bullets>
          <li><B>Two exceptions:</B> cultivated kinds of wild mushrooms from a regulated operation, and packaged wild mushrooms from a regulated food processing plant.</li>
          <li><B>Who approves:</B> the state or local regulator. The 2022 text leaves the method to them and notes that approaches differ.</li>
          <li><B>What a program should cover:</B> a list of species, record keeping and traceability, and written buyer specifications.</li>
          <li><B>The buyer&apos;s file:</B> scientific and common name, a statement that the mushroom was identified fresh, name and contact details of the identifier and the seller, and the identifier&apos;s training.</li>
          <li><B>The reason given:</B> about {SE.fda.deadly} species are deadly, another {SE.fda.toxic} are toxic raw or cooked, {SE.fda.suspected} more are suspected, and at least {SE.fda.rawOnly} are poisonous if eaten raw.</li>
        </Bullets>
        <P>Source: <A href={SE.fda.u}>{SE.fda.n}</A>.</P>
      </Section>
      <Section>
        <H2 id="states">Wild Mushroom Sale Rules by State</H2>
        <P><B>We opened a state agency page, the state rule or a state university page for {N - 1} states, and the state-approved course provider&apos;s page for Michigan.</B> {idStates} ask for a certified, licensed or approved identifier, {recStates} rely on records, a license or case-by-case approval, and {noStates.length} do not allow wild sales.</P>
        <Table head={['State', 'What it asks', 'The rule in short', 'Source and its date']}>{SE.states.map((s) => (
          <Row key={s.st}><td className={td} style={strong}>{s.st}</td><td className={td} style={{ minWidth: 120 }}>{s.ask}</td><td className={td} style={{ minWidth: 260 }}>{s.rule}{s.flag ? <span className="block text-xs mt-1">{s.flag}</span> : null}</td><td className={td} style={{ minWidth: 170 }}>{s.src.map((r, i) => (<span key={r.u}>{i ? ', ' : ''}<R r={r} /> ({r.doc})</span>))}</td></Row>))}</Table>
        <P><B>Not checked ({SE.unchecked.length + 1}):</B> {SE.unchecked.join(', ')} and Maine. {SE.maine} For these states, call the state food safety agency before you sell.</P>
        <P>Picking is a separate question from selling. Many public lands need a commercial permit or ban picking for sale: see <To slug="/mushroom-foraging">mushroom foraging rules by state</To>.</P>
      </Section>
      <Section>
        <H2 id="cultivated">Do You Need a License to Sell Cultivated Mushrooms?</H2>
        <P><B>Often not, while the mushrooms are fresh, whole and sold by the grower.</B> Three states spell it out.</P>
        <Table head={['State', 'What the state page says', 'Source and its date']}>{SE.cultivated.map((c) => (<Row key={c.st}><td className={td} style={strong}>{c.st}</td><td className={td} style={{ minWidth: 280 }}>{c.rule}</td><td className={td} style={{ minWidth: 160 }}><R r={c.src} /> ({c.src.doc})</td></Row>))}</Table>
        <P>Two more points apply widely. Mushrooms are covered produce under the federal Produce Safety Rule, as the <R r={SE.extra.ncFact} /> and Illinois Extension both state, with exemptions that depend on your sales. And buyers may ask for proof that a wild-type species was farmed: Illinois Extension tells growers to keep spawn receipts for that reason. Growers of <To slug="/how-to-grow-morels">cultivated morels</To> are the clearest case.</P>
      </Section>
      <Section>
        <H2 id="cottage">Can You Sell Mushrooms Under Cottage Food Laws?</H2>
        <P><B>Fresh mushrooms are not a cottage food. They are raw produce, and drying or slicing them usually moves you into food processing rules.</B> Wisconsin requires a license once mushrooms are cut, sliced or dried. Ohio puts slicing, freezing and powdering under its processing rules with an inspection. Illinois bans wild-harvested mushrooms as an ingredient in cottage food products and asks for proof of source when cultivated mushrooms are used. Cottage food lists differ in every state, so read your own before you sell dried mushrooms or powders.</P>
      </Section>
      <Section>
        <H2 id="prices">What Do Mushrooms Sell For, and What Do They Cost to Grow?</H2>
        <P><B>The profit tool starts from these prices.</B> They are online retail listings from our own price check, so treat them as a ceiling for a new seller, not a promise.</P>
        <Table head={['Mushroom, fresh', 'Median per lb', 'Range', 'Listings', 'Checked', 'Full price check']}>{SE.prices.map((p) => (
          <Row key={p.k}><td className={td} style={strong}>{p.n}</td><td className={td}>{money(p.median)}</td><td className={td}>{p.lo === p.hi ? 'One price' : `${money(p.lo)} to ${money(p.hi)}`}</td><td className={td}>{p.listings} from {p.sellers} {p.sellers === 1 ? 'seller' : 'sellers'}</td><td className={td}>{shortDate(SE.pricesChecked)}</td><td className={td}><To slug={p.page}>{p.n.replace(', wild', '')} prices</To></td></Row>))}</Table>
        <P>Published budgets give the cost side. All three are for small US growers.</P>
        <Table head={['Source and its date', 'What it covers', 'Figures']}>
          <Row><td className={td} style={{ minWidth: 170 }}><R r={va.src} /> ({va.src.doc})</td><td className={td} style={{ minWidth: 150 }}>{va.logs} shiitake logs, years 0 to 4, {va.lbSold.toLocaleString('en-US')} lb sold</td><td className={td} style={{ minWidth: 260 }}>Total cost {money(va.total)}, a break-even price of {money(va.perLbTotal)} per lb against a budget price of {money(va.price)}. Non-labor cost {money(va.noLabor)}, which we divide to {money(va.perLbNoLabor)} per lb. Labor comes to {money(va.perLbLabor)} per lb. Break-even yield {va.breakEvenLb.toLocaleString('en-US')} lb.</td></Row>
          <Row><td className={td}><R r={fa.src} /> ({fa.src.doc})</td><td className={td}>A worked example for a block grower</td><td className={td}>At {money(fa.price)} per lb wholesale with {money(fa.profitLb)} profit per lb, a {money(fa.goal)} weekly profit takes about {fa.lbWeek} lb a week. It also contrasts $6.00 per lb to one buyer of 300 lb with $12.00 per lb to 150 farmers market customers.</td></Row>
          <Row><td className={td}><R r={uvm.src} /> ({uvm.src.doc})</td><td className={td}>Log-grown shiitake in the Northeast</td><td className={td}>About ${uvm.market} per lb at farmers markets and ${uvm.wholesale} per lb in wholesale volume.</td></Row>
        </Table>
        <P>To estimate what you can grow, use the <To slug="/how-to-grow-oyster-mushrooms">oyster yield by substrate tool</To> or the <To slug="/how-to-grow-shiitake">shiitake logs against blocks calculator</To>. To see how others sell, browse <To slug="/mushroom-farms-near-me">mushroom farms near you</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Federal model:</B> <A href={SE.fda.u}>{SE.fda.n}</A>.</li>
          <li><B>States:</B> every link in the state table was opened on {longDate(CHECKED)}. {N} states are checked and {SE.unchecked.length + 1} are not. We counted a state only when a state agency page, the state rule itself or a state university page opened, with Michigan as the one exception noted below.</li>
          <li><B>Weak spots:</B> Michigan rests on the page of the group that runs the state-approved course, and New Hampshire on a university page, because both agency pages refused our request. New York and South Carolina are read from the Cornell Law copy of the rule. Several sheets are years old, as dated in the table.</li>
          <li><B>Grouping:</B> the labels in the &quot;what it asks&quot; column are our reading of each page. Georgia&apos;s health department rule for restaurants (<R r={SE.extra.gaDph} />) follows the FDA wording, while its agriculture department runs the identifier courses.</li>
          <li><B>Prices:</B> our own check of online sellers on {longDate(SE.pricesChecked)}. Budgets: the three sources in the table, with their dates. The per-pound splits of the Virginia budget are our division.</li>
          <li><B>Not legal advice.</B> Counties and cities can add rules, and so can a market&apos;s own manager.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>A photo match is not an approval to sell.</B> The <A href="/">free mushroom identifier</A> can give you a first name for a find, but every state rule above asks for a trained person to inspect each mushroom. When in doubt, do not sell it and do not eat it.</P>
    </ToolShell>
  )
}
