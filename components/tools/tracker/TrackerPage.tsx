import ToolShell from '@/components/tools/ToolShell'
import TrackerMap from '@/components/tools/tracker/TrackerMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import { LAND } from './layers'
import us from '@/lib/data/tracker-us.json'
import photos from '@/lib/data/species-photos.json'
import dangerData from '@/lib/data/tracker-danger.json'

/* 2 = deadly, 1 = poisonous, 0 = genus with deadly species. Built by tools/tracker_danger.py. */
const danger: Record<string, number> = dangerData
const num = (n: number) => n.toLocaleString('en-US')
const pct = (n: number) => Math.round((n / us.total) * 100)
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const top = us.months.indexOf(Math.max(...us.months)); const low = us.months.indexOf(Math.min(...us.months))
const million = (us.total / 1e6).toFixed(1)
const CFR_NPS = 'https://www.law.cornell.edu/cfr/text/36/2.1'
const CFR_FWS = 'https://www.law.cornell.edu/cfr/text/50/27.51'
const BLM = 'https://www.blm.gov/programs/natural-resources/forests-and-woodlands/forest-product-permits'
const GEO = 'https://help.inaturalist.org/en/support/solutions/articles/151000169938-what-is-geoprivacy-what-does-it-mean-for-an-observation-to-be-obscured-'
const WEBKIT = 'https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/'
const DESCRIPTION = 'Free mushroom tracker: a live map of mushroom finds near you with public land and rain layers, plus a private map of your own spots. No account, GPX download.'

const names = ['Morel', 'Chanterelle', 'Chicken of the woods', 'Hen of the woods', 'Oyster mushroom', "Lion's mane", 'Black trumpet', 'Yellowfoot', 'Hedgehog mushroom', 'Porcini', 'Bolete', 'Lobster mushroom', 'Honey mushroom', 'Giant puffball', "Dryad's saddle", 'Shaggy mane', 'Wood ear', 'Matsutake', 'Cauliflower mushroom', 'Turkey tail', 'Reishi', 'Chaga', 'Blewit', 'Wine cap', 'Truffle']

const faq: Faq[] = [
  { q: 'Is there a free mushroom tracker?', a: 'Yes, this page is one. It shows live finds on a map and keeps your own spots, with no account, no app to install and no fee.' },
  { q: 'How do I find mushrooms near me on the map?', a: 'Press "Use my location" or type a county or park. Each pin is a mushroom that someone photographed there. Choose "Last 7 days" to see what is out now, or a month under "Plan ahead" to see what that month brought in past years.' },
  { q: 'Can other people see the spots I save?', a: 'No. Your spots are stored in your own browser. They are not sent to us or to anyone else, so we cannot see them and we cannot restore them if they are deleted.' },
  { q: 'Why are some pins not in the exact place?', a: `The finder can hide the place. iNaturalist then moves the pin to a random point inside a box of 0.2 by 0.2 degrees, roughly 14 by 11 miles in the middle of the country. That was the case for ${pct(us.hiddenByUser)}% of the finds in ${us.year}. The tracker shows those pins, and pins with a large error, as white circles with a dashed edge.` },
  { q: 'Does the tracker work without a phone signal?', a: 'Only in part. The map and the finds need a connection. If the page was loaded before you lost the signal, GPS can still save a spot, but the background may stay blank until you are back online.' },
  { q: 'How do I move my spots to another phone or app?', a: 'Press "Download GPX" on the old phone and "Open a GPX file" on the new one. GPX is the common format for map points, so other outdoor map apps and GPS units that read GPX can open the file too.' },
  { q: 'Can I trust the name on a pin?', a: `Not for eating. Only ${pct(us.research)}% of the ${us.year} finds had a name confirmed by other people when we read the data. A red diamond marks species on our poisonous list, and a brown note marks groups with deadly members. A pin without either can still be poisonous.` },
]
export const trackerMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESCRIPTION)

const color = (label: string) => LAND.key.find((k) => k.label === label)?.color
const Swatch = ({ of }: { of: string }) => <span aria-hidden style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 3, background: color(of), border: '1px solid rgba(0,0,0,0.35)', verticalAlign: '-3px', marginRight: 8 }} />

export default function TrackerPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({
    slug, title, description: DESCRIPTION, modified: us.fetched, crumb: 'Mushroom Tracker', faq,
    dataset: { name: `Mushroom finds in the United States, ${us.year}`, description: `Finds per month, share of confirmed names, share of hidden places and the most recorded species among ${num(us.total)} iNaturalist records from ${us.year}.`, variables: ['finds per month', 'confirmed share', 'hidden share', 'finds per species'], keywords: ['mushroom map', 'mushroom tracker', 'mushroom sightings'], creditTo: 'https://www.inaturalist.org/' },
  })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom Tracker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Tracker" badges={['Live Map', 'Free, no account']} updated={shortDate(us.fetched)} schema={schema}>
      <P><B>This mushroom tracker does two jobs: it shows where people are finding mushrooms right now, and it keeps a private map of your own spots.</B> The finds come live from iNaturalist. Your spots stay in your browser, and the tracker tells you which weeks to go back.</P>
      <TrackerMap danger={danger} names={names} photos={photos} />
      <Takeaways>
        <li><B>{million} million finds in one year.</B> People logged {num(us.total)} mushroom finds in the United States in {us.year}, of {num(us.speciesTotal)} species.</li>
        <li><B>{LONG[top]} is the busiest month.</B> It had {num(us.months[top])} finds. {LONG[low]} was the quietest, with {num(us.months[low])}.</li>
        <li><B>Most pins are close to the real place.</B> In {pct(us.acc30)}% of finds the place was recorded to within about 100 feet. In {pct(us.hiddenByUser)}% the finder hid it.</li>
        <li><B>Only 1 find in {Math.round(us.total / us.research)} has a confirmed name.</B> Use the pins to choose where to walk, never to decide what to eat.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="use">How to Use the Mushroom Tracker</H2>
        <Bullets>
          <li><B>1. Find your area.</B> Use your location, or type a county or park. Close up you see single pins. Far out you see squares that get darker with more finds.</li>
          <li><B>2. Choose the mushroom and the time.</B> &quot;Last 7 days&quot; shows what is out now. A month under &quot;Plan ahead&quot; shows that month in all past years, which helps in the off season.</li>
          <li><B>3. Switch on public land and rain.</B> Look for woods where you may walk and where it rained in the last three days.</li>
          <li><B>4. Save your own spot.</B> Stand there and press &quot;I am at the spot&quot;, or tap the map at home. Add the tree and a note.</li>
          <li><B>5. Come back next season.</B> The pin turns orange from 10 days before to 14 days after the date of your find.</li>
          <li><B>6. Download the GPX file.</B> It is your only backup, and it moves your spots to another phone or map app.</li>
        </Bullets>
        <P>Not sure what you found? Run your photos through the <A href="/">free mushroom identifier</A>, then save the spot under that name with a question mark until someone has confirmed it.</P>
      </Section>
      <Section>
        <H2 id="land">Who Do You Ask Before You Pick on Public Land?</H2>
        <P><B>The color on the map tells you who manages the land, and that tells you whom to ask.</B> The colors come from the Bureau of Land Management. Rules below were read on {longDate(us.fetched)}.</P>
        <Table head={['Map color', 'What to know']}>
          <Row><td className={td} style={strong}><Swatch of="National forest" />National forest</td><td className={td}>Each forest sets its own limits and permits. Call the ranger district.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="BLM" />BLM land</td><td className={td}>The BLM counts mushrooms as a forest product and says visitors can take <A href={BLM}>reasonable amounts for personal use</A> without a permit. More than small amounts needs one. Ask the field office about local limits.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="National park" />National park</td><td className={td}>Taking plants or their parts is banned by default under <A href={CFR_NPS}>36 CFR 2.1</A>. Some parks allow a few things to be gathered by hand, so check the park&apos;s own list.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="Wildlife refuge" />Wildlife refuge</td><td className={td}>Collecting any plant is banned without a special permit, unless the refuge rules allow it: <A href={CFR_FWS}>50 CFR 27.51</A>.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="State" />State land</td><td className={td}>Every state has its own rule, and parks and forests can differ. Check the agency&apos;s website.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="Tribal" />Tribal land</td><td className={td}>Only with permission from the tribe.</td></Row>
          <Row><td className={td} style={strong}><Swatch of="Military" />Military land</td><td className={td}>Stay out unless the base gives access.</td></Row>
          <Row><td className={td} style={strong}>No color</td><td className={td}>Mostly private land. You need the owner&apos;s permission.</td></Row>
        </Table>
        <P>The layer is a guide, not a legal map. Small state and county parcels can be missing from it, and borders change.</P>
      </Section>
      <Section>
        <H2 id="months">When Are the Most Mushrooms Found?</H2>
        <P><B>August to October hold {Math.round(((us.months[7] + us.months[8] + us.months[9]) / us.total) * 100)}% of the year&apos;s finds.</B> The bars show finds per month in the United States in {us.year}. More people outdoors also means more finds, so a low bar is not proof that nothing grows.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }} role="img" aria-label={us.months.map((n, i) => `${LONG[i]} ${num(n)}`).join(', ')}>
          <div className="flex items-end gap-1 md:gap-2" style={{ height: 180 }}>
            {us.months.map((n, i) => (
              <div key={MONTH[i]} className="flex-1 flex flex-col items-center justify-end h-full" aria-hidden>
                <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{Math.round(n / 1000)}k</span>
                <span style={{ width: '100%', height: `${(n / us.months[top]) * 130}px`, background: i === top ? 'var(--accent)' : 'var(--accent-glow)', opacity: i === top ? 1 : 0.55, borderRadius: '4px 4px 0 0' }} />
                <span style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 4 }}>{MONTH[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section>
        <H2 id="species">Which Mushrooms Are Tracked Most in the US?</H2>
        <P><B>{us.species[0].c} leads with {num(us.species[0].n)} finds in {us.year}.</B> The list shows what people notice, not what is most common. Shelf fungi score high because they stay on the log for months.</P>
        <Table head={['Mushroom', 'Latin name', `Finds in ${us.year}`, 'Note']}>
          {us.species.slice(0, 15).map((s, i) => { const d = danger[s.id]; return (<Row key={s.id} mark={d > 0}><td className={td} style={strong}>{i + 1}. {s.c ?? s.t}</td><td className={td}><em>{s.t}</em></td><td className={td}>{num(s.n)}</td><td className={td}>{d === 2 ? 'Deadly' : d === 1 ? 'Poisonous' : ''}</td></Row>) })}
        </Table>
        <P>An empty note does not mean edible. It only means the species is not on our poisonous list.</P>
      </Section>
      <Section>
        <H2 id="which">Which of Our Mushroom Maps Should You Use?</H2>
        <Table head={['You want to', 'Use']}>
          <Row><td className={td} style={strong}>See single finds and save spots</td><td className={td}>This tracker</td></Row>
          <Row><td className={td} style={strong}>Get a quick list of species near you</td><td className={td}><A href="/mushroom-hunting-near-me">Mushrooms found near me</A></td></Row>
          <Row><td className={td} style={strong}>Know which week morels start in your state</td><td className={td}><A href="/morel-mushroom-map">Morel mushroom map by week</A></td></Row>
          <Row><td className={td} style={strong}>Know which woods and trees to look under</td><td className={td}><A href="/mushroom-habitat">Mushroom habitat guide</A></td></Row>
          <Row><td className={td} style={strong}>See where the deadliest species grows</td><td className={td}><To slug="/death-cap-map">Death cap map by state</To></td></Row>
        </Table>
      </Section>
      <Section>
        <H2 id="privacy">What Happens to Your Location and Your Spots?</H2>
        <Bullets>
          <li><B>Your spots</B> stay in this browser. We never receive them. Only if you press &quot;Directions&quot; does that one place open in Google Maps.</li>
          <li><B>Your position</B> is used on your screen only. iNaturalist gets the edges of the map you are looking at, so that it can send the finds.</li>
          <li><B>Map pictures</B> come from the US Geological Survey and, when you switch the layers on, from the Bureau of Land Management and Iowa State University. They see which part of the map you load.</li>
          <li><B>Safari can delete spots.</B> It removes data stored by a site after <A href={WEBKIT}>seven days of browser use without a visit</A> to that site. Download the GPX file after each trip.</li>
        </Bullets>
        <P>If you post your own finds on iNaturalist, you can <A href={GEO}>hide the exact place</A> there too.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Finds:</B> <A href="https://www.inaturalist.org/">iNaturalist</A>, live. The {us.year} numbers were read on {longDate(us.fetched)} and will rise a little as people upload older photos.</li>
          <li><B>Maps:</B> <A href="https://www.usgs.gov/programs/national-geospatial-program/national-map">USGS The National Map</A>. <B>Public land:</B> BLM Surface Management Agency layer. <B>Rain:</B> NOAA&apos;s MRMS radar and gauge totals, drawn by the <A href="https://mesonet.agron.iastate.edu/">Iowa Environmental Mesonet</A>.</li>
          <li><B>Red diamonds:</B> species from the <A href="https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/">North American Mycological Association list of poisoning types</A> and from our own state poison tables. The list is not complete.</li>
          <li><B>Left out:</B> lichens, molds and the genus <em>Psilocybe</em>.</li>
          <li><B>Limits:</B> pins gather where people walk, near cities and trails. An empty map can mean that nobody looked. The map shows at most 200 finds at once, the newest first.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>A name on a map is not an identification. Have a local expert look at the actual mushroom before anyone eats it. In the United States, Poison Control answers day and night at 1-800-222-1222.</P>
      </Section>
    </ToolShell>
  )
}
