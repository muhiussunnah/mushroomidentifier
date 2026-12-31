import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import ColorFinder from '@/components/tools/g6/ColorFinder'
import PhotoCredits from '@/components/tools/g6/PhotoCredits'
import { COLOR_INFO, PART, colorData, best, num } from '@/components/tools/g6/color'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { photo } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const isBad = (e: string) => e === 'Deadly' || e === 'Poisonous'
export const colorMetadata = (color: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], COLOR_INFO[color].desc(colorData.colors[color].length))

export default function ColorPage({ color, slug }: { color: string; slug: string }) {
  const c = COLOR_INFO[color]; const rows = colorData.colors[color]; const title = TOOL_TITLES[slug]; const desc = c.desc(rows.length)
  const total = rows.reduce((a, r) => a + r.t, 0); const months = Array.from({ length: 12 }, (_, i) => rows.reduce((a, r) => a + r.m[i], 0)); const bad = rows.filter((r) => isBad(r.e)); const parts = PART as Record<string, string>
  const quiet = months.indexOf(Math.min(...months)); const busy = best(months)
  const schema = toolSchema({ slug, title, description: desc, modified: colorData.fetched, crumb: c.crumb, faq: c.faq, dataset: { name: `${c.name} mushrooms recorded in the United States`, description: desc, variables: ['Part of the mushroom that shows the color', 'Records per month', 'Records per state', 'Status'], keywords: [`${color} mushrooms`, `${color} mushroom identification`], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb={c.crumb} badges={['Species Finder', `${rows.length} species`]} updated={shortDate(colorData.fetched)} schema={schema}>
      <P><B>{c.intro.slice(0, c.intro.indexOf('.') + 1)}</B>{c.intro.slice(c.intro.indexOf('.') + 1)}</P>
      <Takeaways>
        <li><B>Most recorded:</B> {rows.slice(0, 3).map((r) => `${r.n} (${num(r.t)})`).join(', ')}.</li>
        <li><B>Best month:</B> {busy}. The fewest {color} finds are logged in {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][quiet]}.</li>
        <li><B>Poisonous here:</B> {bad.length ? bad.map((r) => r.n).join(', ') : 'references list none of these as poisonous, but check the ones marked Caution'}.</li>
        <li><B>Tip:</B> {c.tip}</li>
      </Takeaways>
      <Section>
        <H2 id="finder">Find Your {c.name} Mushroom</H2>
        <ColorFinder color={color} states={colorData.states} parts={parts} rows={rows.map((r) => ({ l: r.l, n: r.n, p: r.p, k: r.k, w: r.w, e: r.e, m: r.m, t: r.t, st: r.st, img: r.img ? photo(r.id) : null }))} />
        <P>Photos of a color can mislead, since light and phone cameras shift it. Use the finder to get a short list, then compare gills, stem and base.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="list">All {rows.length} Species With Months and Status</H2>
        <Table head={['Species', `What is ${color}`, 'Peak month', 'US records', 'Status']}>
          {rows.map((r) => (
            <Row key={r.l} mark={isBad(r.e)}>
              <td className={td}><span style={strong}>{r.g ? <A href={r.g}>{r.n}</A> : r.n}</span><span className="block text-xs italic">{r.l}</span></td>
              <td className={td}>{PART[r.p]}: {r.k}</td>
              <td className={td}>{best(r.m)}</td>
              <td className={td}>{num(r.t)}</td>
              <td className={td}><span style={{ fontWeight: 700, color: isBad(r.e) ? '#b42318' : 'var(--text-primary)' }}>{r.e}</span></td>
            </Row>))}
        </Table>
        <P>&quot;Eaten&quot; means that references list it as edible when cooked and named with certainty. It is not advice to eat a wild find. &quot;No good data&quot; means nobody should test it.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      {c.sections.map((s) => (<Section key={s.id}><H2 id={s.id}>{s.h}</H2>{s.p.map((p, i) => (<P key={i}>{i === 0 ? <><B>{p.slice(0, p.indexOf('. ') + 1)}</B>{p.slice(p.indexOf('. ') + 1)}</> : p}</P>))}</Section>))}
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> {num(total)} research grade records on <A href="https://www.inaturalist.org/">iNaturalist</A>, US counts read on {longDate(colorData.fetched)} and state counts on {longDate(colorData.stateFetched)}.</li>
          <li><B>Color:</B> we chose the species and noted which part is {color}, then checked each one against its reference text. The list covers well recorded species, not every {color} fungus.</li>
          <li><B>Status:</B> the edibility line of each species article on <A href="https://en.wikipedia.org/wiki/Mushroom_poisoning">Wikipedia</A> (CC BY-SA) and the poisoning syndromes of the <A href="https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/">North American Mycological Association</A>.{c.also.map((x) => { const [a, b] = x.split('|'); return <span key={b}> Also the <A href={b}>{a}</A>.</span> })}</li>
          <li><B>State filter:</B> for {colorData.states.length} states we hold the 500 most recorded species, so a rare one can grow near you and still be missing.</li>
          <li><B>Month filter:</B> a species shows for a month when at least 3 in 100 of its US records fall in it. Seasons in your state can run earlier or later.</li>
        </Bullets>
        <PhotoCredits ids={rows.filter((r) => r.img).map((r) => r.id)} names={Object.fromEntries(rows.map((r) => [r.id, r.n]))} />
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={c.faq} /></Section>
      <Section><H2 id="next">Where to Go Next</H2><P>Keep reading: {c.links.map(([h, t], i) => (<span key={h}>{i ? (i === c.links.length - 1 ? ' and ' : ', ') : ''}<To slug={h}>{t}</To></span>))}. If someone feels sick after eating a wild mushroom, call Poison Control at <a href="tel:+18002221222" className="font-semibold underline">1-800-222-1222</a>.</P></Section>
    </ToolShell>
  )
}
