import ToolShell from '@/components/tools/ToolShell'
import RecallList, { type Recall } from '@/components/tools/g5/RecallList'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-recalls.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const data = raw as unknown as { checked: string; rows: (Recall & { e: string })[] }
const rows = data.rows
const count = (f: (r: Recall) => boolean) => rows.filter(f).length
const pct = (n: number) => `${Math.round((n / rows.length) * 100)}%`
const day = (d: string) => longDate(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`)
const listeria = count((r) => r.w === 'Listeria')
const enoki = rows.filter((r) => r.k === 'Enoki')
const enokiList = enoki.filter((r) => r.w === 'Listeria').length
const reasons = Array.from(new Set(rows.map((r) => r.w))).map((w) => ({ w, n: count((r) => r.w === w) })).sort((a, b) => b.n - a.n)
const kinds = Array.from(new Set(rows.map((r) => r.k))).map((k) => ({ k, n: count((r) => r.k === k), l: count((r) => r.k === k && r.w === 'Listeria') })).sort((a, b) => b.n - a.n)
const years = Array.from(new Set(rows.map((r) => r.d.slice(0, 4)))).sort()
const firstYear = years[0]
const checked = longDate(data.checked)
const latest = enoki[0]
const DESC = `Mushroom recall tracker: ${rows.length} FDA recalls since ${firstYear}, searchable by brand and reason, with newer ones loaded live. ${pct(listeria)} were for Listeria, and enoki leads the fresh mushroom recalls.`
const faq: Faq[] = [
  { q: 'Is there a mushroom recall right now?', a: `The search tool asks the FDA database for new recalls each time you open this page. In our own check of ${checked}, the newest enoki recall was started on ${day(latest.d)} by ${latest.f}, and its status was ${latest.s.toLowerCase()}.` },
  { q: 'Why are enoki mushrooms recalled so often?', a: `Because of Listeria. ${enokiList} of the ${enoki.length} enoki recalls in the FDA data name it. Listeria can grow in the fridge, and enoki is often eaten barely cooked.` },
  { q: 'What does Class I mean?', a: 'It is the most serious class. The FDA uses it when there is a reasonable chance that eating the product could cause serious health problems or death. Class II means a temporary or unlikely problem, and Class III means the product breaks a rule but is not likely to cause harm.' },
  { q: 'What should I do with a recalled mushroom?', a: 'Do not eat it, even cooked. Put it in a sealed bag in the trash or take it back to the store, then clean the shelf, drawer and anything it touched. Listeria survives in the fridge.' },
  { q: 'Does cooking kill Listeria in mushrooms?', a: 'Thorough heating kills Listeria, and the CDC advises cooking enoki and never eating it raw. That advice is for normal mushrooms. A recalled pack should still be thrown away.' },
  { q: 'Do these recalls include organic and imported mushrooms?', a: 'Yes. The list covers every food recall in the FDA database whose product description mentions mushrooms, wherever they were grown.' },
]
export const recallMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RecallPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const max = Math.max(...years.map((y) => count((r) => r.d.startsWith(y))))
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'Mushroom Recall Tracker', faq, dataset: { name: 'FDA mushroom recalls', description: DESC, variables: ['Recall date', 'Recalling firm', 'Reason', 'Class'], keywords: ['mushroom recall', 'enoki mushroom recall', 'listeria mushroom recall'], creditTo: 'https://open.fda.gov/apis/food/enforcement/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Recall Tracker" badges={['Live Tracker', 'FDA data']} updated={shortDate(data.checked)} schema={schema}>
      <P><B>The FDA database holds {rows.length} recalls of mushrooms and foods made with them since {firstYear}, and {listeria} of them ({pct(listeria)}) were for Listeria.</B> The search below loads anything newer straight from the FDA when you open the page, so you can check a brand before you cook.</P>
      <Takeaways>
        <li><B>Top reason:</B> Listeria, {listeria} of {rows.length} recalls.</li>
        <li><B>Enoki stands out:</B> {enoki.length} recalls, {enokiList} of them for Listeria.</li>
        <li><B>Latest enoki recall in our check:</B> {latest.f}, {day(latest.d)}.</li>
        <li><B>Allergens come second:</B> {count((r) => r.w === 'Undeclared allergen')} recalls for milk, soy, wheat or nuts missing from the label, almost all in prepared foods.</li>
      </Takeaways>
      <Section><H2 id="search">Search the Mushroom Recall List</H2><RecallList rows={rows.map(({ e: _e, ...r }) => r)} checked={checked} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="reasons">Why Are Mushrooms Recalled?</H2>
        <P><B>Listeria causes more mushroom recalls than all allergen, Salmonella and foreign material recalls {listeria > count((r) => ['Undeclared allergen', 'Salmonella', 'Foreign material'].includes(r.w)) ? 'put together' : 'taken one by one'}.</B> We sorted each record by the reason the FDA gives.</P>
        <Table head={['Reason', 'Recalls', 'Share']}>{reasons.map((r) => (<Row key={r.w}><td className={td} style={strong}>{r.w}</td><td className={td}>{r.n}</td><td className={td}>{pct(r.n)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="kinds">Which Mushroom Products Are Recalled Most?</H2>
        <Table head={['Product', 'Recalls', 'For Listeria']}>{kinds.map((r) => (<Row key={r.k}><td className={td} style={strong}>{r.k}</td><td className={td}>{r.n}</td><td className={td}>{r.l}</td></Row>))}</Table>
        <P>One event can hold several records, because the FDA lists each product and pack size on its own line. The {rows.length} records come from {new Set(rows.map((r) => r.e)).size} separate recall events.</P>
      </Section>
      <Section>
        <H2 id="years">Mushroom Recalls by Year</H2>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {years.map((y) => { const n = count((r) => r.d.startsWith(y)); const l = count((r) => r.d.startsWith(y) && r.w === 'Listeria'); return (
            <div key={y} className="flex items-center gap-3 py-1 text-sm"><span className="w-12 font-semibold" style={{ color: 'var(--text-primary)' }}>{y}</span><span className="flex-1 flex" style={{ height: 14 }}><span style={{ width: `${(l / max) * 100}%`, background: '#a83a16' }} /><span style={{ width: `${((n - l) / max) * 100}%`, background: '#f0b75e' }} /></span><span className="w-24 text-right text-xs" style={{ color: 'var(--text-muted)' }}>{n}, {l} Listeria</span></div>) })}
          <p className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>Dark: Listeria. Light: every other reason. By the date the recall started.</p>
        </div>
      </Section>
      <Section>
        <H2 id="do">What to Do if You Have a Recalled Pack</H2>
        <Bullets>
          <li><B>Match the details:</B> brand, weight, UPC and lot code must fit the notice. The recall number helps the store find it.</li>
          <li><B>Do not taste or cook it.</B> Bag it and bin it, or return it.</li>
          <li><B>Clean the fridge:</B> wash the drawer and shelf with hot soapy water, then wipe them with diluted bleach.</li>
          <li><B>Know who is at risk:</B> pregnant women, newborns, people over 65 and people with weak immune systems can get very ill from Listeria. Call a doctor for fever, muscle aches or a stiff neck after eating a recalled product.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">How This Tracker Works</H2>
        <Bullets>
          <li><B>Source:</B> the <A href="https://open.fda.gov/apis/food/enforcement/">openFDA food enforcement reports</A>, every record whose product description contains a word starting with &quot;mushroom&quot;. Read on {checked}.</li>
          <li><B>Live part:</B> your browser asks the same database for recalls that are newer than our list.</li>
          <li><B>Delay:</B> the FDA adds a recall to this database after it has classified it, which can take weeks. For the first hours of a recall, check the <A href="https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts">FDA recall page</A>.</li>
          <li><B>Not included:</B> meat and poultry products, which the USDA handles.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}
