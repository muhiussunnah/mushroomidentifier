import ToolShell from '@/components/tools/ToolShell'
import MonthPicker from '@/components/tools/MonthPicker'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { pickList } from '@/components/tools/StateMushroomsPage'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { stateData, MONTHS, monthSpan, label } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const num = (n: number) => n.toLocaleString('en-US')
const pct = (a: number, b: number) => `${Math.round((a / b) * 100)}%`
const SEASONS: [string, number[]][] = [['Spring', [2, 3, 4]], ['Summer', [5, 6, 7]], ['Fall', [8, 9, 10]], ['Winter', [11, 0, 1]]]

function build(slug: string) {
  const rows = Object.entries(stateData.monthTotals).map(([name, m]) => {
    const total = m.reduce((a, b) => a + b, 0)
    const best = m.indexOf(Math.max(...m))
    const share = SEASONS.map(([, idx]) => idx.reduce((a, i) => a + m[i], 0) / total)
    return { name, m, total, best, share, season: SEASONS[share.indexOf(Math.max(...share))][0] }
  }).sort((a, b) => a.name.localeCompare(b.name))
  const us = stateData.us.months
  const usTotal = us.reduce((a, b) => a + b, 0)
  const usBest = us.indexOf(Math.max(...us))
  const byBest = MONTHS.map((m, i) => ({ m, states: rows.filter((r) => r.best === i).map((r) => r.name) })).filter((x) => x.states.length)
  const topMonth = [...byBest].sort((a, b) => b.states.length - a.states.length)[0]
  const fall = [...rows].sort((a, b) => b.share[2] - a.share[2])
  const winter = [...rows].sort((a, b) => b.share[3] - a.share[3])
  const title = TOOL_TITLES[slug]
  const checked = longDate(stateData.fetched)
  const description = `When is mushroom season? Month-by-month chart for all 50 states and DC from ${(usTotal / 1e6).toFixed(1)} million confirmed records, with the busiest month and the species found most in each.`
  const faq: Faq[] = [
    { q: 'When is mushroom season in the United States?', a: `${MONTHS[usBest]} is the busiest month nationally, with ${pct(us[usBest], usTotal)} of all confirmed records, and ${pct(SEASONS[2][1].reduce((a, i) => a + us[i], 0), usTotal)} of records fall between September and November. The month depends on the state: ${topMonth.m} is the busiest in ${topMonth.states.length} of them.` },
    { q: 'Is it mushroom season right now?', a: 'Pick your state and the current month in the tool on this page. It shows how that month compares with the best one and which species people record then. Some species, such as turkey tail and other brackets, can be found all year.' },
    { q: 'Which states have a winter mushroom season?', a: `${winter.slice(0, 4).map((r) => `${r.name} (${pct(r.share[3], 1)})`).join(', ')} have the largest share of their records between December and February. In most northern states winter is the quietest time.` },
    { q: 'What month do most mushrooms grow?', a: `Counting confirmed records, ${MONTHS[usBest]} leads, followed by ${us.map((n, i) => [n, i]).sort((a, b) => b[0] - a[0]).slice(1, 3).map(([, i]) => MONTHS[i]).join(' and ')}. Rain and soil temperature decide the exact weeks, so a dry fall can move or shrink the season.` },
    { q: 'How is this chart made?', a: `It counts ${num(usTotal)} research grade observations on iNaturalist by the month they were made, read on ${checked}. It measures when people find mushrooms, which also depends on weekends, weather and how many people live there.` },
  ]
  return { rows, us, usTotal, usBest, byBest, topMonth, fall, winter, title, checked, description, faq }
}
export const mushroomSeasonMetadata = (_p: string, slug: string) => { const d = build(slug); return toolMetadata(slug, d.title, d.description) }

const shade = (v: number) => { const a = Math.round(v * 100) / 100; return a >= 0.9 ? '#a83a16' : a >= 0.6 ? '#d9772b' : a >= 0.35 ? '#f0b75e' : a >= 0.15 ? '#f6e3ad' : '#eef2ee' }

export default function MushroomSeasonPage({ slug }: { slug: string }) {
  const d = build(slug)
  const places = [{ name: 'the United States', months: d.us, top: stateData.us.monthTop.map(pickList) }, ...d.rows.map((r) => ({ name: r.name, months: r.m, top: stateData.states[r.name] ? stateData.states[r.name].monthTop.map(pickList) : null }))]
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: stateData.fetched, crumb: 'Mushroom Season', faq: d.faq,
    dataset: { name: 'Mushroom season by state and month', description: d.description, variables: ['Confirmed mushroom records per month', 'Busiest month', 'Share of records per season'], keywords: ['mushroom season', 'mushroom season chart', 'when is mushroom season'], creditTo: 'https://www.inaturalist.org/' },
  })
  return (
    <ToolShell slug={slug} h1={d.title} crumb="Mushroom Season" badges={['Season Chart', `${(d.usTotal / 1e6).toFixed(1)} million records`]} updated={shortDate(stateData.fetched)} schema={schema}>
      <P><B>Mushroom season peaks in {MONTHS[d.usBest]} for the United States as a whole, but it depends on your state: {d.topMonth.m} is the busiest month in {d.topMonth.states.length} states, and others peak as early as {MONTHS[Math.min(...d.rows.map((r) => r.best).filter((m) => m > 1))]} or as late as winter.</B> The chart counts {num(d.usTotal)} confirmed mushroom finds by month. Pick your state to see its year and what people find in each month.</P>
      <Takeaways>
        <li><B>Nationwide:</B> {MONTHS[d.usBest]} has {pct(d.us[d.usBest], d.usTotal)} of all records. Fall as a whole has {pct(SEASONS[2][1].reduce((a, i) => a + d.us[i], 0), d.usTotal)}.</li>
        <li><B>Most fall-heavy:</B> {d.fall.slice(0, 3).map((r) => `${r.name} (${pct(r.share[2], 1)})`).join(', ')}.</li>
        <li><B>Most winter-heavy:</B> {d.winter.slice(0, 3).map((r) => `${r.name} (${pct(r.share[3], 1)})`).join(', ')}.</li>
        <li><B>All year:</B> brackets such as turkey tail stay up for months, so there is something to find in any season.</li>
      </Takeaways>
      <Section>
        <H2 id="tool">Is It Mushroom Season in Your State?</H2>
        <P><B>Choose a state and a month.</B> The bars show the state&apos;s whole year. For {Object.keys(stateData.states).length} states you also get the species recorded most that month.</P>
        <MonthPicker title="Mushroom season by state and month" startMonth={d.usBest} places={places} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Mushroom Season Chart for All 50 States</H2>
        <P><B>Dark cells are the peak months.</B> Each cell compares the month with that state&apos;s own best month, so a small state and a large one can be read side by side.</P>
        <div className="rounded-2xl overflow-x-auto mb-4" style={{ border: '1px solid var(--border)' }}>
          <table className="w-full text-sm">
            <thead><tr style={{ background: 'var(--bg-card)' }}><th className="text-left p-2 font-semibold" style={{ color: 'var(--accent)' }}>State</th>{MONTHS.map((m) => (<th key={m} className="p-1 font-semibold text-xs" style={{ color: 'var(--accent)' }}>{m.slice(0, 3)}</th>))}<th className="text-left p-2 font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>Main season</th></tr></thead>
            <tbody>
              {d.rows.map((r) => { const page = `/mushrooms-in-${r.name.toLowerCase().replace(/ /g, '-')}`; return (
                <tr key={r.name} style={{ borderTop: '1px solid var(--border)' }}>
                  <td className="p-2 whitespace-nowrap" style={strong}>{liveToolTitle(page) ? <A href={page}>{r.name}</A> : r.name}</td>
                  {r.m.map((n, i) => (<td key={i} className="p-0" title={`${r.name}, ${MONTHS[i]}: ${num(n)} records`}><div style={{ background: shade(n / Math.max(...r.m)), height: 26, minWidth: 26 }} /></td>))}
                  <td className="p-2 whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>{monthSpan(r.m)}</td>
                </tr>) })}
            </tbody>
          </table>
        </div>
        <P>&quot;Main season&quot; lists the months with at least half as many records as the best month.</P>
      </Section>
      <Section>
        <H2 id="peak">Which States Peak in Which Month?</H2>
        <Table head={['Busiest month', 'States', 'Where']}>
          {d.byBest.map((x) => (<Row key={x.m}><td className={td} style={strong}>{x.m}</td><td className={td}>{x.states.length}</td><td className={td}>{x.states.join(', ')}</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="species">What Can You Find in Each Month?</H2>
        <P><B>Nationwide, these four species are recorded most in each month.</B> For spring morels, the <A href="/morel-mushroom-map">morel mushroom map</A> goes week by week.</P>
        <Table head={['Month', 'Recorded most nationwide']}>
          {MONTHS.map((m, i) => (<Row key={m}><td className={td} style={strong}>{m}</td><td className={td}>{stateData.us.monthTop[i].slice(0, 4).map(([id]) => label(stateData.species[id])).join(', ')}</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="method">How to Read This Chart</H2>
        <Bullets>
          <li><B>Source:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A>, read on {d.checked}. Lichens, molds and slime molds are not counted.</li>
          <li><B>It counts finds, not mushrooms:</B> more people outdoors means more records. The City Nature Challenge adds a bump in late April in many cities.</li>
          <li><B>Weather decides the week:</B> the chart is an average of many years. Rain in the last two weeks matters more than the date.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>A season chart tells you when to look, not what you found. Poisonous species peak in the same months. Run your photos through the <A href="/">free mushroom identifier</A> and have a local expert confirm any wild mushroom before anyone eats it.</P>
      </Section>
    </ToolShell>
  )
}
