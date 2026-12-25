import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-yard-toxic.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const data = raw as unknown as { fetched: string; ids: Record<string, number>; states: Record<string, Record<string, number>>; months: Record<string, number[]> }
const num = (n: number) => n.toLocaleString('en-US')
const PPH = 'https://www.petpoisonhelpline.com/poison/mushrooms/'
const NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'
type S = { t: string; c: string; risk: 'Deadly' | 'Poisonous'; where: string; signs: string; guide?: string }
const SP: S[] = [
  { t: 'Amanita phalloides', c: 'Death cap', risk: 'Deadly', where: 'Lawns and parks under oak and other planted trees', signs: 'Vomiting and diarrhea after 6 to 24 hours, then liver failure', guide: '/death-cap-mushroom-identification' },
  { t: 'Amanita bisporigera', c: 'Eastern destroying angel', risk: 'Deadly', where: 'Yards with oaks, wood edges', signs: 'Same as the death cap', guide: '/amanita-bisporigera-destroying-angel' },
  { t: 'Amanita ocreata', c: 'Western destroying angel', risk: 'Deadly', where: 'Under live oak on the West Coast, winter and spring', signs: 'Same as the death cap', guide: '/amanita-ocreata' },
  { t: 'Galerina marginata', c: 'Deadly galerina', risk: 'Deadly', where: 'Mulch, wood chips and mossy logs', signs: 'Same as the death cap', guide: '/galerina-marginata' },
  { t: 'Lepiota subincarnata', c: 'Deadly parasol', risk: 'Deadly', where: 'Lawns, flower beds, near conifers', signs: 'Same as the death cap' },
  { t: 'Pholiotina rugosa', c: 'Ringed conecap', risk: 'Deadly', where: 'Lawns, compost and wood chips', signs: 'Same as the death cap' },
  { t: 'Chlorophyllum molybdites', c: 'Green-spored parasol', risk: 'Poisonous', where: 'Open lawns, often in rings', signs: 'Heavy vomiting and diarrhea within hours', guide: '/chlorophyllum-molybdites' },
  { t: 'Amanita muscaria', c: 'Fly agaric', risk: 'Poisonous', where: 'Under pine, spruce and birch', signs: 'Wobbling, drooling, tremors, deep sleep', guide: '/amanita-muscaria' },
  { t: 'Omphalotus illudens', c: "Eastern jack-o'-lantern", risk: 'Poisonous', where: 'Stumps and buried roots', signs: 'Vomiting and drooling', guide: '/omphalotus-illudens' },
  { t: 'Omphalotus olivascens', c: "Western jack-o'-lantern", risk: 'Poisonous', where: 'Oak stumps on the West Coast', signs: 'Vomiting and drooling' },
  { t: 'Hypholoma fasciculare', c: 'Sulphur tuft', risk: 'Poisonous', where: 'Stumps and wood chips', signs: 'Vomiting and diarrhea', guide: '/hypholoma-fasciculare' },
  { t: 'Scleroderma citrinum', c: 'Common earthball', risk: 'Poisonous', where: 'Bare soil and lawn edges under trees', signs: 'Vomiting and diarrhea', guide: '/scleroderma-citrinum' },
  { t: 'Leucocoprinus birnbaumii', c: 'Flowerpot parasol', risk: 'Poisonous', where: 'Houseplant pots and greenhouses', signs: 'Vomiting and diarrhea', guide: '/yellow-mushroom-in-potted-plant' },
  { t: 'Gyromitra esculenta', c: 'False morel', risk: 'Poisonous', where: 'Under conifers in spring', signs: 'Vomiting, then liver and nerve signs', guide: '/gyromitra-esculenta' },
  { t: 'Paxillus involutus', c: 'Brown roll-rim', risk: 'Poisonous', where: 'Lawns under birch and conifers', signs: 'Vomiting, damage to blood cells' },
].filter((x) => data.ids[x.t]) as S[]
const tot = (t: string) => data.months[t].reduce((a, b) => a + b, 0)
const states = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const sumOf = (s: string, f: (x: S) => boolean) => SP.filter(f).reduce((n, x) => n + (data.states[s]?.[x.t] ?? 0), 0)
const layer = (f: (x: S) => boolean) => Object.fromEntries(states.map((s) => [s.name, sumOf(s.name, f)]))
const info = Object.fromEntries(states.map((s) => { const l = SP.map((x) => ({ x, n: data.states[s.name]?.[x.t] ?? 0 })).filter((o) => o.n).sort((a, b) => b.n - a.n).slice(0, 6); return [s.name, l.length ? `Recorded most: ${l.map((o) => `${o.x.c} (${num(o.n)}${o.x.risk === 'Deadly' ? ', deadly' : ''})`).join(', ')}.` : 'No confirmed record of these species yet. That does not make a yard safe.'] }))
const dead = SP.filter((x) => x.risk === 'Deadly')
const month = MONTHS.map((m, i) => ({ m, n: SP.reduce((a, x) => a + data.months[x.t][i], 0), d: dead.reduce((a, x) => a + data.months[x.t][i], 0) }))
const best = month.reduce((a, b) => (b.n > a.n ? b : a))
const topDead = states.map((s) => ({ s: s.name, n: sumOf(s.name, (x) => x.risk === 'Deadly') })).sort((a, b) => b.n - a.n)
const deadStates = topDead.filter((x) => x.n > 0).length
const checked = longDate(data.fetched)
const DESC = `Mushrooms toxic to dogs by state: a map of ${SP.length} poisonous yard and park species from ${num(SP.reduce((n, x) => n + tot(x.t), 0))} confirmed finds, the signs each causes, the risky months and who to call.`
const faq: Faq[] = [
  { q: 'What should I do if my dog ate a mushroom?', a: 'Call your vet, ASPCA Poison Control at (888) 426-4435 or Pet Poison Helpline at (855) 764-7661 right away, before any signs start. Both lines are open 24 hours and may charge a fee. Bring a piece of the mushroom in a paper bag, or clear photos of the cap, underside and base. Do not make your dog vomit unless a vet tells you to.' },
  { q: 'Which mushrooms are most dangerous to dogs?', a: 'The ones with amatoxins: death cap, destroying angels, deadly galerina and some small Lepiota species. Pet Poison Helpline says most confirmed fatal mushroom poisonings in pets come from Amanita, Galerina and Lepiota.' },
  { q: 'How fast do signs of mushroom poisoning show in dogs?', a: 'From 15 minutes to 24 hours, according to Pet Poison Helpline. A late start is the bad sign. With amatoxins a dog can look fine for 6 to 24 hours, get sick, seem to recover for a day, and then go into liver failure.' },
  { q: 'Are yard mushrooms toxic to dogs?', a: `Many are harmless, some are deadly, and they can stand side by side in one lawn. Deadly species have been confirmed in ${deadStates} states and DC in the data on this page. Treat every mushroom a dog has eaten as toxic until an expert has named it.` },
  { q: 'Can dogs eat mushrooms from the store?', a: 'Plain white, cremini or portobello mushrooms are not known to be toxic to dogs. The trouble is what comes with them: garlic, onion, butter and salt. Skip mushroom gummies, capsules and coffees, which can contain xylitol, chocolate or other compounds that are dangerous for dogs.' },
  { q: 'How do I keep my dog from eating mushrooms?', a: 'Walk the yard each morning after rain, pick mushrooms with a glove or bag, and put them in a closed bin. Rake up old mulch and stumps where they come back. Teach a firm leave it, and keep dogs on a leash in woods during the peak months.' },
]
export const dogsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function DogsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const max = Math.max(...month.map((x) => x.n))
  const schema = toolSchema({ slug, title, description: DESC, modified: data.fetched, crumb: 'Mushrooms Toxic to Dogs', faq, dataset: { name: 'Poisonous yard mushrooms by state', description: DESC, variables: ['Confirmed records per species and state', 'Records per month'], keywords: ['mushrooms toxic to dogs', 'yard mushrooms toxic to dogs'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushrooms Toxic to Dogs" badges={['Pet Safety Map', `${SP.length} species`]} updated={shortDate(data.fetched)} schema={schema}>
      <div className="rounded-2xl p-5 mb-6" style={{ border: '2px solid #b42318', background: 'var(--bg-card)' }}>
        <p className="font-bold mb-1" style={{ color: '#b42318' }}>Dog ate a mushroom just now?</p>
        <p className="text-sm" style={{ color: 'var(--text-primary)' }}>Call before signs start. ASPCA Poison Control: <a href="tel:+18884264435" className="font-bold underline">(888) 426-4435</a>. Pet Poison Helpline: <a href="tel:+18557647661" className="font-bold underline">(855) 764-7661</a>. Both are open 24 hours and may charge a fee. Save a piece of the mushroom.</p>
      </div>
      <P><B>{SP.length} well-documented poisonous mushrooms grow in American yards and parks, and {dead.length} of them can kill a dog.</B> The map shows which ones have been confirmed in your state, and the table tells you where in the yard each one grows, when, and what it does. {best.m} is the riskiest month nationwide.</P>
      <Takeaways>
        <li><B>Deadly species</B> are confirmed in {deadStates} states and DC, most often in {topDead.slice(0, 4).map((x) => x.s).join(', ')}.</li>
        <li><B>Riskiest months:</B> {[...month].sort((a, b) => b.n - a.n).slice(0, 3).map((x) => x.m).join(', ')}.</li>
        <li><B>Late signs are the worst signs.</B> Amatoxins stay silent for 6 to 24 hours.</li>
        <li><B>Most common on lawns:</B> the green-spored parasol, {num(tot('Chlorophyllum molybdites'))} confirmed finds.</li>
      </Takeaways>
      <Section><H2 id="map">Which Toxic Mushrooms Grow in Your State?</H2><P><B>Tap your state for the species recorded most.</B> Switch the layer to see only the deadly ones.</P>
        <StateMap title="Poisonous yard mushrooms by state" states={states} start={topDead[0].s} info={{ '*': info }} layers={[{ id: 'all', label: `All ${SP.length} toxic species`, unit: 'confirmed finds', values: layer(() => true) }, { id: 'dead', label: 'Deadly species only', unit: 'confirmed finds of deadly species', values: layer((x) => x.risk === 'Deadly') }, ...SP.filter((x) => tot(x.t) > 1500).map((x) => ({ id: x.t, label: x.c, unit: 'confirmed finds', values: Object.fromEntries(states.map((s) => [s.name, data.states[s.name]?.[x.t] ?? 0])) }))]} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="list">Poisonous Yard Mushrooms and Their Signs in Dogs</H2>
        <Table head={['Mushroom', 'Risk', 'Where it grows', 'Main months', 'Typical signs']}>{SP.map((x) => (<Row key={x.t}><td className={td}><span style={strong}>{x.guide ? <A href={x.guide}>{x.c}</A> : x.c}</span><span className="block text-xs italic">{x.t}</span></td><td className={td} style={{ color: '#b42318', fontWeight: 600 }}>{x.risk}</td><td className={td}>{x.where}</td><td className={td}>{monthSpan(data.months[x.t])}</td><td className={td}>{x.signs}</td></Row>))}</Table>
        <P>Small brown Inocybe and white Clitocybe mushrooms on lawns belong on the list too. They hold muscarine, and the North American Mycological Association notes that dogs are especially sensitive to it: drooling, tears, vomiting and a slow heart within two hours. They are hard to name from photos, so the map leaves them out.</P>
      </Section>
      <Section>
        <H2 id="months">When Are Yard Mushrooms Most Dangerous for Dogs?</H2>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {month.map((x) => (<div key={x.m} className="flex items-center gap-3 py-1 text-sm"><span className="w-24" style={{ color: 'var(--text-primary)' }}>{x.m}</span><span className="flex-1 flex" style={{ height: 14 }}><span style={{ width: `${(x.d / max) * 100}%`, background: '#a83a16' }} /><span style={{ width: `${((x.n - x.d) / max) * 100}%`, background: '#f0b75e' }} /></span><span className="w-16 text-right text-xs" style={{ color: 'var(--text-muted)' }}>{num(x.n)}</span></div>))}
          <p className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>Dark: deadly species. Light: the others. All states together; on the West Coast the deadly season runs through winter.</p>
        </div>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Map and months:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A>, read on {checked}.</li>
          <li><B>Signs and timing:</B> <A href={PPH}>Pet Poison Helpline</A> for dogs, and the <A href={NAMA}>NAMA list of poisoning syndromes</A>, which describes people. Dogs are smaller and get no say in the dose.</li>
          <li><B>Not a full list.</B> Many other mushrooms make dogs sick. A state with few records may just have few observers.</li>
          <li><B>This page is not veterinary advice.</B> A phone call beats any chart.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="more">What to Read Next</H2><P>Our guide <A href="/dog-ate-mushroom">my dog ate a mushroom</A> goes through the first hour step by step. To name a mushroom in your yard, start with the <A href="/">free mushroom identifier</A> and the <A href="/backyard-mushroom-identification-guide">backyard mushroom guide</A>. Never wait for an app when a dog has already eaten one.</P></Section>
    </ToolShell>
  )
}
