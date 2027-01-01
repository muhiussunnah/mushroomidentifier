import ToolShell from '@/components/tools/ToolShell'
import NearMe from '@/components/tools/NearMe'
import PrimeBanner from '@/components/blog/PrimeBanner'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { stateData, MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const num = (n: number) => n.toLocaleString('en-US')
const DESCRIPTION = 'Mushroom hunting near me: a free live tool that shows which mushrooms people found near you in the last 7 to 90 days, plus the best months in every state and where picking is allowed.'
const NPS = 'https://www.law.cornell.edu/cfr/text/36/2.1'
const CLUBS = 'https://namyco.org/clubs/'
const rows = Object.entries(stateData.monthTotals).map(([name, m]) => ({ name, m, total: m.reduce((a, b) => a + b, 0), best: m.indexOf(Math.max(...m)) })).sort((a, b) => b.total - a.total)
const checked = longDate(stateData.fetched)
const faq: Faq[] = [
  { q: 'Where can I go mushroom hunting near me?', a: 'Start with land where you know picking is allowed: your own woods, private land with permission, or public land whose manager says yes. Use the tool on this page to see which species people found nearby in the last weeks, then look for the same kind of woods.' },
  { q: 'Is mushroom hunting allowed in national parks?', a: 'Not by default. Federal rule 36 CFR 2.1 bans removing plants and their parts from national parks, and lets each park superintendent name products that may be gathered by hand for personal use. Ask the park before you pick.' },
  { q: 'Does this tool show exact spots?', a: 'No. It lists the species recorded in your area and how often. It does not show coordinates or private spots.' },
  { q: 'What happens to my location?', a: 'Your browser rounds it to one decimal place, about 7 miles, and sends it to iNaturalist to get the list. It is not sent to us and we do not store it. You can type a county or city instead.' },
  { q: 'How do I find people to go mushroom hunting with?', a: 'Join a local mushroom club. The North American Mycological Association keeps a map of affiliated clubs, and most clubs run guided walks where experienced members check what you find.' },
  { q: 'When is the best time to go mushroom hunting?', a: `A few days to two weeks after good rain, in your state's main months. ${rows[0].name}, the state with the most records, is busiest in ${MONTHS[rows[0].best]}. The table on this page lists every state.` },
]
export const nearMeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESCRIPTION)

export default function NearMePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESCRIPTION, modified: stateData.fetched, crumb: 'Mushroom Hunting Near Me', faq })
  const app = { '@type': 'WebApplication', name: 'Mushrooms found near me', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } }
  ;(schema['@graph'] as object[]).push(app)
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Hunting Near Me" badges={['Live Tool', 'Free']} updated={shortDate(stateData.fetched)} schema={schema}>
      <P><B>Share your location or type a county, and the tool lists the mushrooms people photographed near you in the last 7 to 90 days.</B> The list comes live from iNaturalist, so it changes with the season and the weather. It tells you what is out right now, which is the best clue to what you can find on your next walk.</P>
      <NearMe />
      <P>Want to see each find on a map, or save your own spots? Use the <To slug="/mushroom-tracker">mushroom tracker map</To>.</P>
      <Takeaways>
        <li><B>Look at the last 30 days first.</B> If the list is short, the season is quiet or few people were out. Widen the distance.</li>
        <li><B>Same woods, same mushrooms.</B> Note which species come up, then look for the trees they grow with.</li>
        <li><B>Ask before you pick.</B> National parks ban it by default, and state rules differ.</li>
        <li><B>Poisonous species are on the list too.</B> It shows finds, not food.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="use">How to Use the List on Your Next Walk</H2>
        <Bullets>
          <li><B>1. Check the period.</B> &quot;Last 7 days&quot; shows what is fruiting now. &quot;Last 12 months&quot; shows what your area can offer in a year.</li>
          <li><B>2. Open a species.</B> Each card leads to iNaturalist, where the map tab shows the general area and the photos show the habitat.</li>
          <li><B>3. Match the trees.</B> Many mushrooms live with certain trees. Our <A href="/mushroom-habitat">mushroom habitat guide</A> explains which.</li>
          <li><B>4. Photograph before you touch.</B> Take the cap, the underside, the stem base and the surroundings, then run the photos through the <A href="/">free mushroom identifier</A>.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="where">Where Are You Allowed to Pick Mushrooms?</H2>
        <P><B>It depends on who manages the land, so find that out first.</B> These are the usual cases.</P>
        <Table head={['Land', 'What to know']}>
          <Row><td className={td} style={strong}>National parks</td><td className={td}>Removing plants or their parts is banned under <A href={NPS}>36 CFR 2.1</A>. A superintendent may allow some products to be gathered by hand for personal use, so each park has its own list.</td></Row>
          <Row><td className={td} style={strong}>National forests</td><td className={td}>Rules and permits are set by each forest. Call the ranger district before you go.</td></Row>
          <Row><td className={td} style={strong}>State parks and forests</td><td className={td}>Every state has its own rule, and it can differ between parks and forests in the same state. Check the agency&apos;s website.</td></Row>
          <Row><td className={td} style={strong}>Private land</td><td className={td}>Only with the owner&apos;s permission.</td></Row>
        </Table>
      </Section>
      <Section>
        <H2 id="months">Best Months for Mushroom Hunting in Every State</H2>
        <P><B>The table comes from {num(rows.reduce((a, r) => a + r.total, 0))} confirmed finds, read on {checked}.</B> &quot;Main months&quot; hold at least half as many finds as the best month.</P>
        <Table head={['State', 'Confirmed finds', 'Busiest month', 'Main months']}>
          {rows.map((r) => { const page = `/mushrooms-in-${r.name.toLowerCase().replace(/ /g, '-')}`; return (<Row key={r.name}><td className={td} style={strong}>{liveToolTitle(page) ? <A href={page}>{r.name}</A> : r.name}</td><td className={td}>{num(r.total)}</td><td className={td}>{MONTHS[r.best]}</td><td className={td}>{monthSpan(r.m)}</td></Row>) })}
        </Table>
      </Section>
      <Section>
        <H2 id="clubs">Find a Mushroom Club Near You</H2>
        <P><B>The fastest way to learn is to walk with people who already know.</B> The <A href={CLUBS}>North American Mycological Association club map</A> lists affiliated clubs by state. Mushroom festivals also run guided walks{liveToolTitle('/mushroom-festivals') ? <>; see our <A href="/mushroom-festivals">festival calendar</A></> : null}.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>A species recorded near you may be deadly, and a name from an app is a starting point. Have a local expert look at the actual mushroom before anyone eats it. In the United States, Poison Control answers day and night at 1-800-222-1222.</P>
      </Section>
    </ToolShell>
  )
}
