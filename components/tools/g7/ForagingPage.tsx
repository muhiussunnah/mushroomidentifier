import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MfForagePicker from '@/components/tools/g7/MfForagePicker'
import { BLM_QUOTE, ECFR, FEDERAL, LAND_LABEL, PARK_LABEL, toneOf, type ForageData, type Land } from '@/components/tools/g7/MfForageData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-foraging.json'

const data = raw as unknown as ForageData
const c = data.counts
const read = longDate(data.read)
const NAMA = 'https://namyco.org/clubs/', MDC = 'https://mdc.mo.gov/discover-nature/activities/mushroom-hunting', FDA = 'https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023'
const list = (x: string[]) => (x.length > 1 ? `${x.slice(0, -1).join(', ')} and ${x[x.length - 1]}` : x[0] ?? '')
const parkOf = (lands: Land[]) => lands.find((x) => x.land === 'State parks')
const yesStates = data.states.filter((s) => { const p = parkOf(s.lands); return p && (p.st === 'yes' || p.st === 'limit') }).map((s) => s.n)
const uncheckedParks = data.states.filter((s) => parkOf(s.lands)?.st === 'unchecked').map((s) => s.n)
const bothYes = data.states.filter((s) => s.lands.length > 1 && s.lands.every((x) => x.st === 'yes' || x.st === 'limit')).map((s) => s.n)
const npsLimit = (name: string) => data.parks.find((p) => p.n === name)?.limit ?? ''
const npsNo = data.parks.filter((p) => p.st === 'no').map((p) => p.n)
const clubTop = [...data.states].sort((a, b) => b.clubs.length - a.clubs.length).slice(0, 4)
const noClub = data.states.filter((s) => s.clubs.length === 0).length
const forestNames = data.forests.map((f) => f.n.replace(' National Forest', ''))
const noPermit = data.forests.filter((f) => f.permit === 'no').length
const sell = (comm: string | null) => (!comm ? 'Not stated in the report' : /prohibited/i.test(comm) ? 'Commercial picking prohibited' : 'Commercial permit needed')
const day = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? shortDate(iso) : iso)

const DESC = `Mushroom foraging rules by state: state park and forest rules for ${c.states} states, ${c.nps} national park limits, federal land rules and ${c.clubs} mushroom clubs, with sources.`
export const foragingMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

const faq: Faq[] = [
  { q: 'Is mushroom foraging legal on public land?', a: `It depends on who manages the land. The Bureau of Land Management says small amounts for personal use are fine in most areas, and national forests set their own free amounts. National parks and wildlife refuges ban it unless a park lists mushrooms or a permit is given. State park rules allow it by name in ${c.parkYes} of the ${c.parkChecked} states whose rule we could read.` },
  { q: 'Do I need a permit to pick mushrooms in a national forest?', a: `Often not for a small amount, but each forest decides. Federal rule 36 CFR 261.6(h) bans removing any forest product without authorization, so forests publish a free personal-use amount, a free permit or a paid permit. In ${noPermit} of ${c.forests} forests with dated 2025 or 2026 reports, personal picking needed no permit up to the stated amount. Call the ranger district before you go.` },
  { q: 'Can you pick mushrooms in national parks?', a: `Only where the park's own compendium lists them. Of ${c.nps} Park Service compendiums we read, ${c.npsYes} list edible mushrooms, most with a daily limit, ${c.npsNo} ban picking in words, and ${c.npsAbsent} do not list mushrooms, which leaves the federal ban in place.` },
  { q: 'Can I pick mushrooms in state parks?', a: `In ${c.parkYes} states the state park rule names mushrooms or fungi and allows picking for personal use: ${list(yesStates)}. In ${c.parkNo} states the rule bans removing plants or natural objects, though only ${c.parkNoNamed} of those rules name mushrooms. The picker on this page shows the wording for your state.` },
  { q: 'Where can I take a mushroom foraging class near me?', a: `Start with a mushroom club. The North American Mycological Association lists ${c.clubs} affiliated clubs in ${c.clubStates} states, and clubs run the guided walks, called forays, and the workshops that the Missouri Department of Conservation recommends for beginners. Pick your state in the tool to see its clubs.` },
  { q: 'Can I sell the mushrooms I forage?', a: 'Not under a personal-use allowance. The BLM rule lets you collect for noncommercial purposes only and requires a contract or permit for sale, and the forest reports we read require a commercial permit or ban commercial picking. States also have rules on selling wild mushrooms to stores and restaurants.' },
  { q: 'Is mushroom hunting the same as mushroom foraging?', a: 'Yes. Both mean looking for wild mushrooms. The rules themselves use other words, mostly gathering, collecting, harvesting and removing, so search an agency page for those terms too.' },
]

const Cell = ({ x }: { x: Land }) => (
  <div className="mb-1">
    <span style={{ color: toneOf(x.st), fontWeight: 700 }}>{LAND_LABEL[x.st]}</span>
    {x.limit ? <span>: {x.limit}</span> : null}
    {x.st !== 'unchecked' && !x.named && x.st !== 'unclear' ? <span> (mushrooms not named)</span> : null}
    {x.u && x.src ? <span className="block text-xs"><A href={x.u}>{x.src}</A></span> : null}
  </div>
)

export default function ForagingPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const crumb = 'Mushroom Foraging Rules'
  const schema = toolSchema({
    slug, title, description: DESC, modified: data.read, crumb, faq,
    dataset: { name: 'Mushroom foraging rules on public land by state', description: `Rules on picking wild mushrooms for personal use: ${c.rows} state-land rules in ${c.states} states, ${c.nps} National Park Service compendiums and ${c.clubs} mushroom clubs, each with the source read on ${read}.`, variables: ['Land type', 'Rule status', 'Daily or personal-use limit', 'Whether the rule names mushrooms', 'Source'], keywords: ['mushroom foraging', 'mushroom hunting', 'mushroom picking permit', 'mushroom foraging class near me'], creditTo: ECFR.nps },
  })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom foraging rules and clubs by state', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })

  return (
    <ToolShell slug={slug} h1={title} crumb={crumb} badges={['Rules by State', `${c.rowsChecked + c.npsChecked} rules read`]} updated={shortDate(data.read)} schema={schema}>
      <P><B>Mushroom foraging for your own use is allowed by name in the state parks of {c.parkYes} of the {c.parkChecked} states whose rules we could read, {c.parkNo} states ban removing plants from their parks, and on federal land the answer changes with the agency.</B> National forests and Bureau of Land Management land mostly allow a small personal amount. National parks and wildlife refuges ban picking unless a park lists mushrooms. Pick your state to see the wording of each rule, its source and the mushroom clubs near you.</P>

      <MfForagePicker states={data.states} parks={data.parks} forests={data.forests} regional={data.regional} read={read} pick="Michigan" />

      <Takeaways>
        <li><B>State parks:</B> {c.parkYes} states allow picking and name mushrooms, {c.parkNo} ban removing plants, {c.parkPermit} {c.parkPermit === 1 ? 'asks' : 'ask'} for written permission and {c.parkOther} are unclear or vary by park.</li>
        <li><B>National parks:</B> {c.npsYes} of {c.nps} compendiums we read list edible mushrooms. Daily limits run from {npsLimit('Yosemite National Park')} in Yosemite to {npsLimit('New River Gorge National Park and Preserve')} in New River Gorge.</li>
        <li><B>National forests:</B> each forest sets its own free amount. Their website refused our reader, so {c.forestsOwnPage} forest pages were read and {c.forests} forests rest on dated news reports.</li>
        <li><B>BLM land:</B> small amounts for personal use in most areas. <B>Wildlife refuges:</B> banned without a special permit.</li>
        <li><B>Clubs:</B> the North American Mycological Association lists {c.clubs} affiliated clubs in {c.clubStates} states.</li>
      </Takeaways>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="land">Is Mushroom Foraging Legal on Public Land?</H2>
        <P><B>Yes on some public land and no on other, and the manager of the land decides, not the state you are in.</B> Four federal rules set the starting point in every state. The words in the last column are copied from the rule.</P>
        <Table head={['Land', 'Starting point', 'What the rule says', 'Legal source']}>
          {FEDERAL.map((f) => (
            <Row key={f.land}>
              <td className={td} style={{ ...strong, minWidth: 120 }}>{f.land}</td>
              <td className={td} style={{ minWidth: 150 }}>{f.short}</td>
              <td className={td} style={{ minWidth: 260 }}>{f.rule} <span className="block text-xs mt-1">&quot;{f.quote}&quot;</span></td>
              <td className={td} style={{ whiteSpace: 'nowrap' }}><A href={f.url}>{f.cite}</A></td>
            </Row>
          ))}
          <Row><td className={td} style={strong}>State parks and state forests</td><td className={td}>Different in every state</td><td className={td}>See the table below and the picker above.</td><td className={td}>State code or agency page</td></Row>
          <Row><td className={td} style={strong}>Private land</td><td className={td}>Owner&apos;s permission</td><td className={td}>Not covered by the rules on this page.</td><td className={td}>State trespass law</td></Row>
        </Table>
        <P>On BLM land the agency&apos;s own visitor page is plainer than the rule: &quot;{BLM_QUOTE}&quot; That comes from <A href={ECFR.blmPage}>the BLM&apos;s guide to what you can keep</A>. To see who manages a piece of ground, turn on the public-land layer in the <To slug="/mushroom-tracker">mushroom tracker map</To>.</P>
      </Section>

      <Section>
        <H2 id="states">Which States Allow Mushroom Picking in State Parks and Forests?</H2>
        <P><B>{c.parkYes} states allow it in state parks in words that name mushrooms or fungi: {list(yesStates)}.</B> We looked for two rules in every state, the state park rule and the rule for state forests or the main other state land. {c.rowsChecked} of {c.rows} rules could be read, and each cell links the page. &quot;Mushrooms not named&quot; means the rule speaks of plants or natural objects in general, so ask the agency how it reads it.</P>
        <Table head={['State', 'State parks', 'State forests or other state land']}>
          {data.states.map((s) => { const p = parkOf(s.lands); const rest = s.lands.filter((x) => x !== p); return (
            <Row key={s.n}>
              <td className={td} style={strong}>{s.n}</td>
              <td className={td} style={{ minWidth: 190 }}>{p ? <Cell x={p} /> : 'Not checked'}</td>
              <td className={td} style={{ minWidth: 220 }}>{rest.map((x) => (<div key={x.k}>{x.land !== 'State forests' ? <span className="text-xs block" style={{ color: 'var(--text-faint)' }}>{x.land}</span> : null}<Cell x={x} /></div>))}</td>
            </Row>
          ) })}
        </Table>
        <P>{bothYes.length} states allow picking on both kinds of land we checked: {list(bothYes)}. State park rules we could not open: {list(uncheckedParks)}. Many of the bans carry the words &quot;without written permission&quot; or &quot;except by permit&quot;. In the rules we read, those clauses do not describe a permit for personal picking.</P>
      </Section>

      <Section>
        <H2 id="parks">Which National Parks Allow Mushroom Picking?</H2>
        <P><B>{c.npsYes} of the {c.nps} Park Service sites we read list edible mushrooms in the superintendent&apos;s compendium, {c.npsNo} ban picking in words, and {c.npsAbsent} leave mushrooms off the list.</B> Off the list means the ban in <A href={ECFR.nps}>36 CFR 2.1</A> applies. The rule itself names only fruits, berries, nuts and seashells, and one park, Cuyahoga Valley, writes that it therefore cannot allow fungi at all.</P>
        <Table head={['Park', 'State', 'Mushrooms', 'Limit in the compendium', 'Compendium']}>
          {data.parks.map((p) => (
            <Row key={p.n}>
              <td className={td} style={{ ...strong, minWidth: 170 }}>{p.n}</td>
              <td className={td}>{p.s.join(', ')}</td>
              <td className={td} style={{ color: toneOf(p.st), fontWeight: 700, minWidth: 110 }}>{PARK_LABEL[p.st]}</td>
              <td className={td} style={{ minWidth: 180 }}>{p.limit ?? (p.st === 'yes' ? 'No amount given' : '')}</td>
              <td className={td} style={{ minWidth: 110 }}>{p.u ? <A href={p.u}>{p.date ?? 'Undated'}</A> : 'Not checked'}</td>
            </Row>
          ))}
        </Table>
        <P>Limits are written in many ways: per day, per week in the Apostle Islands, per family in Big South Fork. Parks that spell out a ban: {list(npsNo)}. Compendiums are revised, and the last column shows the date on each, so read the current one before a trip.</P>
      </Section>

      <Section>
        <H2 id="forests">Do You Need a Permit to Pick Mushrooms in a National Forest?</H2>
        <P><B>For a small personal amount, usually not, but every forest sets its own figure and we could not read the forests&apos; own pages.</B> The Forest Service website refused our reader on {read}, so no forest is marked as checked. The table holds {c.forests} forests whose rule was reported in 2025 or 2026 by a news outlet that names the Forest Service as its source. Treat it as a pointer and confirm with the ranger district.</P>
        <Table head={['National forest', 'State', 'Personal use, as reported', 'To sell', 'Source and date']}>
          {data.forests.map((f) => (
            <Row key={f.n}>
              <td className={td} style={{ ...strong, minWidth: 130 }}>{f.n.replace(' National Forest', '')}</td>
              <td className={td}>{f.s.join(', ')}</td>
              <td className={td} style={{ minWidth: 240 }}>{f.use}</td>
              <td className={td} style={{ minWidth: 130 }}>{sell(f.comm)}</td>
              <td className={td} style={{ minWidth: 140 }}><A href={f.u}>{f.src}</A>, {day(f.date)}</td>
            </Row>
          ))}
        </Table>
        <P>The legal reason a figure is needed at all is <A href={ECFR.usfs}>36 CFR 261.6(h)</A>, which bans removing any forest product without authorization. Burned areas can have their own rules. The <To slug="/burn-morels">burn morel map</To> has examples.</P>
      </Section>

      <Section>
        <H2 id="classes">Where Can You Find a Mushroom Foraging Class Near You?</H2>
        <P><B>A local mushroom club is the usual answer: the North American Mycological Association lists {c.clubs} affiliated clubs in {c.clubStates} states, plus {data.dc.length} in Washington, DC.</B> Clubs run guided walks, called forays, and identification workshops, and the <A href={MDC}>Missouri Department of Conservation</A> puts both at the top of its advice for people who want to eat what they find. {list(clubTop.map((s) => `${s.n} (${s.clubs.length})`))} have the most clubs on the list. {noClub} states have none, and {data.regional.length} regional groups cover some of the gap.</P>
        <P>The picker above lists every club by state, with its website where the link opened for us. The full list is on the <A href={NAMA}>NAMA club page</A>. Mushroom festivals are another place to meet local pickers. See our <To slug="/mushroom-festivals">festival calendar</To>.</P>
      </Section>

      <Section>
        <H2 id="beginners">How Do Beginners Start Foraging Safely?</H2>
        <P><B>Learn a few species well with other people before you eat anything, because no home test tells an edible mushroom from a poisonous one.</B> The <A href={MDC}>Missouri Department of Conservation</A> calls the silver spoon and blue bruising tests folk myths and lists these steps.</P>
        <Bullets>
          <li><B>Go to workshops and forays, and join a club.</B> Experts there answer questions and recommend field guides.</li>
          <li><B>Collect and identify the same species again and again.</B> Some mushrooms change a great deal as they age or with the season.</li>
          <li><B>Show your finds to experts,</B> and use more than one field guide. One picture is not enough.</li>
          <li><B>Do not trust smell or taste.</B> Mushrooms that smell or taste good can be poisonous.</li>
          <li><B>&quot;When in doubt, throw it out.&quot;</B> If you are not 100 percent sure of the name, do not eat it.</li>
        </Bullets>
        <P>The <A href={FDA}>FDA</A> adds that poisonous species are known to grow near edible ones, so check each mushroom and not just the first of a patch. A photo tool helps you narrow the field: try the <A href="/">free mushroom identifier</A>, then read <A href="/how-to-identify-a-mushroom-you-found">how to identify a mushroom you found</A>. To see what people are finding near you this week, use <To slug="/mushroom-hunting-near-me">mushroom hunting near me</To>, and for spring, the <To slug="/morel-mushrooms">morel guide</To>. What to carry is in the <A href="/mushroom-foraging-kit">foraging kit list</A>.</P>
      </Section>

      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Federal rules:</B> <A href={ECFR.nps}>36 CFR 2.1</A>, <A href={ECFR.usfs}>36 CFR 261.6</A>, <A href={ECFR.blm}>43 CFR 8365.1-5</A> and <A href={ECFR.fws}>50 CFR 27.51</A> in the Electronic Code of Federal Regulations, and the <A href={ECFR.blmPage}>BLM visitor page</A>, read on {read}.</li>
          <li><B>State rules:</B> {c.rowsChecked} rules in {c.statesAny} states, read in the state&apos;s administrative code or statute (mostly the copies at Cornell&apos;s Legal Information Institute, which can lag behind the official text) or on the agency&apos;s own page. A script found {c.recheck} of the {c.rowsChecked} quotes again in the linked page on {read}. The other {c.rowsChecked - c.recheck}, both from Maine&apos;s agency page, were read that day before the page began to show a bot check. {c.rows - c.rowsChecked} rules are marked not checked.</li>
          <li><B>National parks:</B> {c.npsChecked} superintendent&apos;s compendiums on nps.gov, each linked in the table. A Park Service site that is not in the table was not read.</li>
          <li><B>National forests:</B> {c.forestsOwnPage} verified from a forest&apos;s own page, because fs.usda.gov refused automated readers. {c.forests} forests ({list(forestNames)}) come from dated news reports.</li>
          <li><B>Clubs:</B> the <A href={NAMA}>North American Mycological Association list of affiliated clubs</A>, read on {read}. {c.clubLinks} of the {c.clubs} club websites opened for us that day and are linked. Clubs that are not NAMA members are missing.</li>
          <li><B>Beginner advice:</B> <A href={MDC}>Missouri Department of Conservation</A> and the <A href={FDA}>FDA</A>.</li>
          <li><B>Limits:</B> this is a reading of published rules, not legal advice. We did not check local closures, posted signs, wilderness rules, tribal land, county and city parks, or which California state parks post a mushroom authorization. Where a rule does not name mushrooms, the agency decides how it applies.</li>
        </Bullets>
      </Section>

      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>

      <P><B>Permission to pick is not a sign that a mushroom can be eaten.</B> Have a local expert confirm every wild mushroom before anyone eats it, and call Poison Help at 1-800-222-1222 if someone may have eaten a poisonous one. Selling rules for wild mushrooms are in our <To slug="/morel-mushroom-price">morel price check</To>.</P>
    </ToolShell>
  )
}
