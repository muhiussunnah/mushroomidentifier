import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-glow.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const data = raw as unknown as { fetched: string; ids: Record<string, number>; states: Record<string, Record<string, number>>; months: Record<string, number[]> }
const num = (n: number) => n.toLocaleString('en-US')
/* Which part of each species glows, in plain words. */
const SP: { t: string; c: string; part: string; how: string; safe: string; guide?: string }[] = [
  { t: 'Panellus stipticus', c: 'Bitter oyster', part: 'Whole small fan, gills brightest', how: 'Brightest and easiest to see. Eastern North American strains glow; most others do not.', safe: 'Not edible' },
  { t: 'Omphalotus illudens', c: "Eastern jack-o'-lantern", part: 'Fresh gills', how: 'Faint green. Needs full darkness and a very fresh cap.', safe: 'Poisonous', guide: '/omphalotus-illudens' },
  { t: 'Omphalotus olivascens', c: "Western jack-o'-lantern", part: 'Fresh gills', how: 'Faint, on the West Coast.', safe: 'Poisonous' },
  { t: 'Omphalotus subilludens', c: "Southern jack-o'-lantern", part: 'Fresh gills', how: 'Faint, on the Gulf Coast.', safe: 'Poisonous' },
  { t: 'Armillaria mellea', c: 'Honey mushroom', part: 'Threads inside rotten wood, not the mushroom', how: 'The classic foxfire: break open damp, stringy wood at night.', safe: 'Threads are not food', guide: '/honey-mushroom-identification-guide' },
  { t: 'Armillaria gallica', c: 'Bulbous honey fungus', part: 'Threads inside rotten wood', how: 'Same foxfire glow as the honey mushroom.', safe: 'Threads are not food' },
  { t: 'Mycena haematopus', c: 'Bleeding fairy helmet', part: 'Young caps and threads', how: 'Very faint. Most people never see it.', safe: 'Not for eating' },
]
const total = (t: string) => data.months[t].reduce((a, b) => a + b, 0)
const states = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const val = (t: string) => Object.fromEntries(states.map((s) => [s.name, data.states[s.name]?.[t] ?? 0]))
const all = Object.fromEntries(states.map((s) => [s.name, SP.reduce((n, x) => n + (data.states[s.name]?.[x.t] ?? 0), 0)]))
const info = Object.fromEntries(states.map((s) => { const l = SP.map((x) => ({ c: x.c, n: data.states[s.name]?.[x.t] ?? 0 })).filter((x) => x.n).sort((a, b) => b.n - a.n); return [s.name, l.length ? `Recorded here: ${l.map((x) => `${x.c.toLowerCase()} (${num(x.n)})`).join(', ')}.` : 'No confirmed record yet.'] }))
const rank = states.map((s) => ({ s: s.name, n: all[s.name] })).sort((a, b) => b.n - a.n)
const pan = states.map((s) => ({ s: s.name, n: val('Panellus stipticus')[s.name] })).filter((x) => x.n).sort((a, b) => b.n - a.n)
const panM = data.months['Panellus stipticus']
const checked = longDate(data.fetched)
const DESC = `Bioluminescent mushrooms in the United States: a map of ${SP.length} glowing species from ${num(SP.reduce((n, x) => n + total(x.t), 0))} confirmed finds, what part glows, the best months and how to see foxfire.`
const faq: Faq[] = [
  { q: 'Where can you find bioluminescent mushrooms in the US?', a: `In every region. The bitter oyster (Panellus stipticus), the brightest, has been confirmed in ${pan.length} states, most often in ${pan.slice(0, 4).map((x) => x.s).join(', ')}. The West Coast has the western jack-o'-lantern, and foxfire from honey fungus turns up in damp dead wood across the country.` },
  { q: 'What is the brightest glowing mushroom in North America?', a: 'Panellus stipticus, the bitter oyster. It is a tan fan the size of a fingernail that grows in rows on dead hardwood. Its eastern North American strains glow green all over, and people see it with the naked eye after some minutes in the dark.' },
  { q: 'What is foxfire?', a: 'Foxfire is the glow of rotting wood. It comes from the threads of fungi inside the wood, usually honey fungus (Armillaria). The honey mushrooms themselves do not glow.' },
  { q: 'When is the best time to see glowing mushrooms?', a: `Bitter oyster records run ${monthSpan(panM).toLowerCase() === 'all year' ? 'all year' : `mainly ${monthSpan(panM)}`}, with a high in ${MONTHS[panM.indexOf(Math.max(...panM))]}. Pick a new moon night a day or two after rain, stay away from lights and give your eyes 15 to 20 minutes to adjust.` },
  { q: 'Are bioluminescent mushrooms poisonous?', a: "Some are. The jack-o'-lanterns cause severe vomiting. The bitter oyster is too bitter and tough to eat. Glowing tells you nothing about safety, so look and photograph, and leave them in place." },
  { q: 'Why do some mushrooms glow?', a: 'An enzyme called luciferase makes a compound react with oxygen, and the reaction gives off cold green light. One study in Brazil found that a glowing mushroom attracted more night insects than a dark one, which may help spread spores. Nobody has shown that it works the same way in every species.' },
]
export const glowMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GlowPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.fetched, crumb: 'Bioluminescent Mushroom Map', faq, dataset: { name: 'Glowing mushroom records by state', description: DESC, variables: ['Records per species and state', 'Records per month'], keywords: ['bioluminescent mushrooms', 'glowing mushrooms', 'foxfire'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Bioluminescent Mushroom Map" badges={['Interactive Map', `${num(SP.reduce((n, x) => n + total(x.t), 0))} records`]} updated={shortDate(data.fetched)} schema={schema}>
      <P><B>Glowing mushrooms grow all over the United States, and the brightest one, the bitter oyster, is confirmed in {pan.length} states.</B> The map shows where {SP.length} species with a known glow have been found, from confirmed iNaturalist photos. The glow is green and faint, so the second half of this page explains how to actually see it.</P>
      <Takeaways>
        <li><B>Brightest:</B> bitter oyster (<i>Panellus stipticus</i>), {num(total('Panellus stipticus'))} confirmed finds, mostly in the East.</li>
        <li><B>Most finds:</B> {rank.slice(0, 4).map((x) => `${x.s} (${num(x.n)})`).join(', ')} for all {SP.length} species together.</li>
        <li><B>Foxfire</B> is glowing wood, lit by honey fungus threads. The honey mushroom itself stays dark.</li>
        <li><B>What you need:</B> a moonless night, damp wood, no phone screen, and 15 to 20 minutes of patience.</li>
      </Takeaways>
      <Section><H2 id="map">Where Do Bioluminescent Mushrooms Grow?</H2><P><B>Choose a species or see them all together.</B> Tap your state for the list of glowing species recorded there.</P>
        <StateMap title="Glowing mushrooms by state" states={states} start={rank[0].s} info={{ '*': info }} layers={[{ id: 'all', label: 'All glowing species', unit: 'confirmed finds', values: all }, ...SP.map((x) => ({ id: x.t, label: `${x.c} (${x.t})`, unit: 'confirmed finds', values: val(x.t) }))]} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="species">Which Mushrooms Glow, and Which Part?</H2>
        <P><B>In most species only one part glows, and for honey fungus it is not the mushroom at all.</B></P>
        <Table head={['Species', 'What glows', 'How it looks', 'US finds', 'Main months', 'Safety']}>{SP.map((x) => (<Row key={x.t}><td className={td}><span style={strong}>{x.guide ? <A href={x.guide}>{x.c}</A> : x.c}</span><span className="block text-xs italic">{x.t}</span></td><td className={td}>{x.part}</td><td className={td}>{x.how}</td><td className={td}>{num(total(x.t))}</td><td className={td}>{monthSpan(data.months[x.t])}</td><td className={td} style={x.safe === 'Poisonous' ? { color: '#b42318', fontWeight: 600 } : undefined}>{x.safe}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="how">How to See Glowing Mushrooms</H2>
        <Bullets>
          <li><B>1. Find them by day.</B> Look for rows of tiny tan fans on dead oak, beech or birch, or clusters of orange jack-o&apos;-lanterns at the base of old hardwoods. Mark the spot.</li>
          <li><B>2. Go back on a dark night.</B> New moon or thick cloud, away from houses. Two days after rain is good, because dry caps do not glow.</li>
          <li><B>3. Switch everything off.</B> Your eyes need 15 to 20 minutes. One look at a phone starts the clock again. A dim red light is the least harmful.</li>
          <li><B>4. Look slightly to the side.</B> The edge of your eye sees faint light better than the center.</li>
          <li><B>5. For a photo,</B> use a tripod, a wide aperture and an exposure of 30 seconds to several minutes. Photos always look greener and brighter than the real thing.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="states">Best States for Glowing Mushrooms</H2>
        <Table head={['State', 'Bitter oyster', "Jack-o'-lanterns", 'Honey fungus', 'All']}>{rank.slice(0, 15).map((x) => (<Row key={x.s}><td className={td} style={strong}>{x.s}</td><td className={td}>{num(val('Panellus stipticus')[x.s])}</td><td className={td}>{num(['Omphalotus illudens', 'Omphalotus olivascens', 'Omphalotus subilludens'].reduce((n, t) => n + (data.states[x.s]?.[t] ?? 0), 0))}</td><td className={td}>{num(['Armillaria mellea', 'Armillaria gallica'].reduce((n, t) => n + (data.states[x.s]?.[t] ?? 0), 0))}</td><td className={td} style={strong}>{num(x.n)}</td></Row>))}</Table>
        <P>Counts follow the number of people who take photos, so a big state ranks high partly for that reason.</P>
      </Section>
      <Section>
        <H2 id="method">How Was This Map Made?</H2>
        <Bullets>
          <li><B>Source:</B> research grade observations on <A href={`https://www.inaturalist.org/taxa/${data.ids['Panellus stipticus']}`}>iNaturalist</A> for each species, read on {checked}.</li>
          <li><B>A record means the species was there,</B> not that someone saw it glow. Strains differ, above all in the bitter oyster.</li>
          <li><B>Left out:</B> species with only a disputed or single report of a glow in North America.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Final Safety Reminder</H2><P>A jack-o&apos;-lantern in the dark looks like dinner to some people and has sent many to the hospital. Never eat a mushroom because it glows, or because it does not. Check finds with the <A href="/">free mushroom identifier</A> and a local expert.</P></Section>
    </ToolShell>
  )
}
