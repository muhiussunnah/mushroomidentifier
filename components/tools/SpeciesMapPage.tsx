import ToolShell from '@/components/tools/ToolShell'
import SpeciesMap from '@/components/tools/SpeciesMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { mapData } from '@/lib/species-maps'
import { sum, season, weekLabel, weekMonth } from '@/lib/season-math'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Key = 'chanterelle' | 'chicken' | 'deathcap'
const num = (n: number) => n.toLocaleString('en-US')
const CFG: Record<Key, { what: string; plural: string; latin: string; crumb: string; mode: 'week' | 'total'; guide: { href: string; text: string }[]; danger: string }> = {
  chanterelle: { what: 'chanterelle', plural: 'chanterelles', latin: 'Cantharellus', crumb: 'Chanterelle Season Map', mode: 'week', guide: [{ href: '/cantharellus-cibarius', text: 'chanterelle identification guide' }, { href: '/omphalotus-illudens', text: "jack-o'-lantern guide" }], danger: "Jack-o'-lantern mushrooms are orange, poisonous and out in the same months as chanterelles. They have true, sharp gills and grow in clusters from wood." },
  chicken: { what: 'chicken of the woods', plural: 'chicken of the woods', latin: 'Laetiporus', crumb: 'Chicken of the Woods Season Map', mode: 'week', guide: [{ href: '/laetiporus-sulphureus', text: 'chicken of the woods guide' }, { href: '/omphalotus-illudens', text: "jack-o'-lantern guide" }], danger: "Jack-o'-lantern mushrooms are also orange and also grow at the base of trees, but they have gills under the cap. Chicken of the woods has tiny pores." },
  deathcap: { what: 'death cap', plural: 'death caps', latin: 'Amanita phalloides', crumb: 'Death Cap Map', mode: 'total', guide: [{ href: '/death-cap-mushroom-identification', text: 'death cap identification guide' }, { href: '/death-cap-vs-destroying-angel', text: 'death cap and destroying angel comparison' }], danger: 'The death cap is deadly in small amounts, and cooking does not remove the poison. Never eat a wild mushroom because it looks like one you know from another country.' },
}

function build(key: Key, slug: string) {
  const c = CFG[key]; const m = mapData.maps[key]
  const states = mapData.geo.map((g) => ({ ...g, a: m.states[g.name].a, total: sum(m.states[g.name].a), y: m.states[g.name].y }))
  const ranked = [...states].sort((a, b) => b.total - a.total)
  const total = sum(m.all)
  const us = season(m.all)
  const timed = states.filter((s) => s.total >= 100).map((s) => ({ ...s, se: season(s.a) }))
  const byPeak = [...timed].sort((a, b) => a.se.peak - b.se.peak)
  const none = states.filter((s) => s.total === 0).map((s) => s.name)
  const top3 = Math.round((ranked.slice(0, 3).reduce((n, s) => n + s.total, 0) / total) * 100)
  const range = (from: number, to: number) => `${weekLabel(from).split(' to ')[0]} to ${(() => { const [a, b] = weekLabel(to).split(' to '); return /^\d/.test(b) ? `${a.split(' ')[0]} ${b}` : b })()}`
  const title = TOOL_TITLES[slug]; const checked = longDate(mapData.fetched)
  const years = Object.entries(m.byYear).filter(([y]) => Number(y) >= 2016 && Number(y) <= mapData.year)
  const description = key === 'deathcap'
    ? `Death cap map from ${num(total)} dated photos: which states have Amanita phalloides, how many records each has, and the months it appears. ${ranked[0].name} alone holds ${Math.round((ranked[0].total / total) * 100)}%.`
    : `${c.crumb} from ${num(total)} dated photos: see which states are in season week by week, each state's busiest week, and the look-alikes. Nationwide peak ${weekLabel(us.peak)}.`
  const faq: Faq[] = key === 'deathcap' ? [
    { q: 'Where do death cap mushrooms grow in the United States?', a: `Death caps have been confirmed in ${states.filter((s) => s.total > 0).length} states on iNaturalist. ${ranked.slice(0, 5).map((s) => `${s.name} (${num(s.total)})`).join(', ')} have the most records.` },
    { q: 'Which state has the most death caps?', a: `${ranked[0].name}, with ${num(ranked[0].total)} of ${num(total)} US records. Counts follow how many people look, but the gap is far too wide to be only that.` },
    { q: 'When do death caps appear?', a: `Nationwide the busiest week is ${weekLabel(us.peak)}, and most finds fall from ${range(us.from, us.to)}. ${byPeak.length > 1 ? `In ${byPeak[0].name} the peak comes around ${weekLabel(byPeak[0].se.peak)}, in ${byPeak[byPeak.length - 1].name} around ${weekLabel(byPeak[byPeak.length - 1].se.peak)}.` : ''}` },
    { q: 'What should I do if someone ate a death cap?', a: 'Call Poison Control at 1-800-222-1222 or go to an emergency room at once, even if there are no symptoms yet. Symptoms often start 6 hours or more after the meal, and an early improvement can hide liver damage. Take a photo or a piece of the mushroom with you.' },
    { q: 'Does no record mean there are no death caps?', a: `No. It means nobody has posted one there yet.${none.length ? ` ${none.length} states have none on iNaturalist so far.` : ''} The species spreads with the roots of planted trees, so new places turn up.` },
  ] : [
    { q: `When is ${c.what} season?`, a: `Nationwide the busiest week is ${weekLabel(us.peak)}, and most finds fall from ${range(us.from, us.to)}. It differs by state: ${byPeak[0].name} peaks around ${weekLabel(byPeak[0].se.peak)}, ${byPeak[byPeak.length - 1].name} around ${weekLabel(byPeak[byPeak.length - 1].se.peak)}.` },
    { q: `Which states have the most ${c.plural}?`, a: `By records, ${ranked.slice(0, 5).map((s) => `${s.name} (${num(s.total)})`).join(', ')}. States with more people log more finds, so read this as where they are reported.` },
    { q: `Where do ${c.plural} grow?`, a: key === 'chanterelle' ? 'On the ground in woods, near living trees such as oak, beech, hemlock, Douglas fir and spruce. They live with tree roots and never grow on wood.' : 'On living or dead trees, most often oak, and in the West on conifers and eucalyptus. They grow in overlapping shelves on trunks and logs, or as a rosette at the base.' },
    { q: `What looks like ${key === 'chanterelle' ? 'a chanterelle' : 'chicken of the woods'} but is poisonous?`, a: c.danger },
    { q: 'How is this map made?', a: `It counts dated ${c.latin} photos on iNaturalist by state and week, read on ${checked}. It shows when people find them, not how many grow.` },
  ]
  return { c, m, states, ranked, total, us, timed, byPeak, none, top3, range, title, checked, years, description, faq }
}
export const speciesMapMetadata = (key: Key, slug: string) => { const d = build(key, slug); return toolMetadata(slug, d.title, d.description) }

export default function SpeciesMapPage({ map, slug }: { map: Key; slug: string }) {
  const d = build(map, slug)
  const { c, us } = d
  const dead = map === 'deathcap'
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: mapData.fetched, crumb: c.crumb, faq: d.faq,
    dataset: { name: `${c.latin} records in the United States by state and week`, description: d.description, variables: ['Records per state', 'Records per week'], keywords: [c.crumb.toLowerCase(), `${c.what} season`], creditTo: `https://www.inaturalist.org/taxa/${d.m.taxonId}` },
  })
  const maxY = Math.max(...d.years.map(([, n]) => n))
  return (
    <ToolShell slug={slug} h1={d.title} crumb={c.crumb} badges={[dead ? 'Safety Map' : 'Interactive Map', `${num(d.total)} records`]} updated={shortDate(mapData.fetched)} schema={schema}>
      <P>
        {dead
          ? <><B>Death caps have been confirmed in {d.states.filter((s) => s.total > 0).length} states on iNaturalist, and {d.ranked[0].name} holds {Math.round((d.ranked[0].total / d.total) * 100)}% of the {num(d.total)} records.</B> {d.ranked.slice(1, 4).map((s) => s.name).join(', ')} follow. The map shows every state with a confirmed find, and the weeks they appear.</>
          : <><B>{c.what.charAt(0).toUpperCase() + c.what.slice(1)} season peaks around {weekLabel(us.peak)} nationwide, and most finds fall from {d.range(us.from, us.to)}.</B> Your state can be months earlier or later. The map is built from {num(d.total)} dated photos; drag the slider to see where the season is in any week.</>}
      </P>
      <Takeaways>
        <li><B>Most records:</B> {d.ranked.slice(0, 5).map((s) => `${s.name} (${num(s.total)})`).join(', ')}. The top three hold {d.top3}%.</li>
        <li><B>Busiest week nationwide:</B> {weekLabel(us.peak)}.</li>
        {d.byPeak.length > 3 && <li><B>Earliest and latest peaks:</B> {d.byPeak[0].name} ({weekLabel(d.byPeak[0].se.peak)}) and {d.byPeak[d.byPeak.length - 1].name} ({weekLabel(d.byPeak[d.byPeak.length - 1].se.peak)}), among states with 100 or more records.</li>}
        <li><B>In {mapData.year}:</B> {num(sum(d.m.y))} records so far.</li>
        <li><B>Take care:</B> {c.danger}</li>
      </Takeaways>
      <Section>
        <H2 id="map">{dead ? 'Where Are Death Caps Found?' : `Where Is ${c.what === 'chanterelle' ? 'the Chanterelle' : 'the Chicken of the Woods'} Season Right Now?`}</H2>
        <P><B>{dead ? 'Darker states have more records. Switch to "By week" to see the season.' : 'Colors compare each week with that state’s own best weeks.'}</B> Click a state for its count and season.</P>
        <SpeciesMap what={c.what} mode={c.mode} startWeek={us.peak} startState={d.ranked[0].name} states={d.states.map((s) => ({ name: s.name, d: s.d, cx: s.cx, cy: s.cy, a: s.a, total: s.total }))} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="states">{dead ? 'Death Cap Records by State' : `${c.what === 'chanterelle' ? 'Chanterelle' : 'Chicken of the Woods'} Season by State`}</H2>
        <P><B>{dead ? `The table lists every state with a record.` : `The table lists the states with at least 100 records, sorted by peak.`}</B> The main season is the stretch of weeks with at least a quarter of the peak level.</P>
        <Table head={['State', 'Records', 'Busiest week', 'Main season', `Found in ${mapData.year}`]}>
          {(dead ? d.ranked.filter((s) => s.total > 0).map((s) => ({ ...s, se: season(s.a) })) : d.byPeak).map((s) => (
            <Row key={s.name}>
              <td className={td} style={strong}>{s.name}</td><td className={td}>{num(s.total)}</td>
              <td className={`${td} whitespace-nowrap`}>{s.se.enough ? weekLabel(s.se.peak) : 'Too few records'}</td>
              <td className={td}>{s.se.enough ? `${weekMonth(s.se.from)} to ${weekMonth(s.se.to)}` : ''}</td><td className={td}>{num(s.y)}</td>
            </Row>
          ))}
        </Table>
        {dead && d.none.length > 0 && <P>No records yet on iNaturalist: {d.none.join(', ')}. That does not prove the species is absent.</P>}
      </Section>
      {!dead && d.m.species.length > 2 && (
        <Section>
          <H2 id="species">Which Species Are Behind These Records?</H2>
          <P><B>&quot;{c.what.charAt(0).toUpperCase() + c.what.slice(1)}&quot; is a group of species, not one.</B> These are the {c.latin} species identified most in the United States.</P>
          <Table head={['Species', 'Common name', 'US records']}>{d.m.species.slice(0, 8).map((x) => (<Row key={x.name}><td className={td} style={strong}><i>{x.name}</i></td><td className={td}>{x.common ?? 'None listed'}</td><td className={td}>{num(x.count)}</td></Row>))}</Table>
        </Section>
      )}
      {dead && (
        <Section>
          <H2 id="years">Are Death Caps Being Found More Often?</H2>
          <P><B>Reports went from {num(d.years[0][1])} in {d.years[0][0]} to {num(d.years[d.years.length - 1][1])} in {d.years[d.years.length - 1][0]}.</B> iNaturalist itself grew a lot in those years, so rising counts show more people looking as well as any spread.</P>
          <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            {d.years.map(([y, n]) => (<div key={y} className="flex items-center gap-3 py-1 text-sm"><span className="w-12 font-semibold" style={{ color: 'var(--text-primary)' }}>{y}</span><span className="flex-1"><span style={{ display: 'block', height: 14, width: `${(n / maxY) * 100}%`, background: '#a83a16', borderRadius: 4 }} /></span><span className="w-16 text-right" style={{ color: 'var(--text-muted)' }}>{num(n)}</span></div>))}
          </div>
        </Section>
      )}
      <Section>
        <H2 id="method">How Was This Map Made?</H2>
        <Bullets>
          <li><B>Source:</B> {num(d.total)} {c.latin} observations with a photo, date and place on <A href={`https://www.inaturalist.org/taxa/${d.m.taxonId}`}>iNaturalist</A>, read on {d.checked}. {dead ? 'Only research grade records count here, which means other users confirmed the name.' : `${num(d.m.research)} of them are research grade, which means other users confirmed the name.`}</li>
          <li><B>By week:</B> three-week averages, compared with each state&apos;s own best weeks. States with fewer than 40 records stay blank.</li>
          <li><B>Bias:</B> records follow people. A quiet state may just have fewer observers.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>{c.danger} Read the {c.guide.map((g, i) => (<span key={g.href}>{i ? ' and the ' : ''}<A href={g.href}>{g.text}</A></span>))}, run photos through the <A href="/">free mushroom identifier</A>, and have a local expert confirm any wild mushroom before anyone eats it.</P>
      </Section>
    </ToolShell>
  )
}
