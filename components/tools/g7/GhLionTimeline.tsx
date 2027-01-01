'use client'

import { useEffect, useState } from 'react'
import { Box, Note, Panel, Pick, Num, num, fmt, field } from '@/components/tools/g6/GrowUi'
import { labelCls } from '@/components/tools/ui'
import { LM, method, type Step } from './GhLionData'

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const parse = (s: string) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addD = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
/** Same day of the month n months on, or the last day of that month when it is shorter. */
const addM = (d: Date, n: number) => { const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate(); return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)) }
const md = (d: Date) => `${MON[d.getMonth()]} ${d.getDate()}`
const days = (a: Date, b: Date) => (a.getFullYear() === b.getFullYear() ? `${md(a)} to ${md(b)}, ${b.getFullYear()}` : `${md(a)}, ${a.getFullYear()} to ${md(b)}, ${b.getFullYear()}`)
const my = (d: Date) => `${MON[d.getMonth()]} ${d.getFullYear()}`

/** The date range of one stage, or the plain day count while no start date is set (the server render and the first paint). */
const big = (s: Step, start: Date | null) => {
  if (s.unit === 'none') return s.text
  if (s.unit === 'd') return start ? days(addD(start, s.lo), addD(start, s.hi)) : `Day ${s.lo} to ${s.hi}`
  if (s.unit === 'm') return start ? `${my(addM(start, s.lo))} to ${my(addM(start, s.hi))}` : `Month ${s.lo} to ${s.hi}`
  return start ? `${start.getFullYear() + s.lo} and ${start.getFullYear() + s.hi}` : `Seasons ${s.lo + 1} and ${s.hi + 1}`
}
const small = (s: Step) => (s.unit === 'none' ? s.n : s.unit === 'd' ? `${s.n}, day ${s.lo} to ${s.hi}` : s.unit === 'm' ? `${s.n}, ${s.lo} to ${s.hi} months` : `${s.n}, seasons ${s.lo + 1} and ${s.hi + 1}`)
const link: React.CSSProperties = { color: 'var(--accent)' }

/** Method and start date in, a sourced date range for each stage out. Every range is a supplier sheet, an extension text or a trial; nothing is guessed. */
export default function GhLionTimeline() {
  const [k, setK] = useState('kit'); const [date, setDate] = useState(''); const [lb, setLb] = useState('5')
  useEffect(() => { setDate(iso(new Date())) }, [])
  const m = method(k); const start = parse(date); const w = num(lb); const y = LM.yield
  return (
    <Panel title="Lion's mane timeline calculator">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 mb-4">
        <Pick label="Growing method" value={k} set={setK} opts={LM.methods.map((x) => [x.k, x.n])} />
        <label className="block text-sm">
          <span className={labelCls} style={{ color: 'var(--text-faint)' }}>{m.start}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={{ ...field, minHeight: 44 }} aria-label={m.start} />
        </label>
        {m.weight ? <Num label="Block weight, lb" value={lb} set={setLb} min="0.5" step="0.5" /> : null}
      </div>
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
          {m.steps.map((s) => (<Box key={s.n} big={big(s, start)} small={small(s)} />))}
        </div>
        <div className="grid gap-3 grid-cols-2 mb-4">
          {m.weight ? (
            w > 0 ? (<>
              <Box big={`${fmt((w * y.gKgLo) / 1000, 2)} to ${fmt((w * y.gKgHi) / 1000, 2)} lb`} small={`fresh mushrooms in two flushes at the trial range of ${y.gKgLo} to ${y.gKgHi} g per kg of wet block (${fmt((w * y.gKgLo * 16) / 1000, 0)} to ${fmt((w * y.gKgHi * 16) / 1000, 0)} oz)`} />
              <Box big={`Up to ${fmt(w * y.third, 1)} lb`} small="if the block reaches the one third of its weight that one supplier names as the top" />
            </>) : (<p className="text-sm col-span-2" style={{ color: 'var(--text-muted)' }}>Enter the block weight to see a yield range.</p>)
          ) : (<>
            <Box big={`About ${y.logLb} lb`} small="per log on stacked 1-foot totem logs, as Cornell reported in 2012" />
            <Box big={`${y.logPeakLb} lb or more`} small="per log a year in the two peak seasons of the Cornell trial" />
          </>)}
        </div>
        <ul className="space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          {m.steps.map((s) => (
            <li key={s.n}>
              <strong style={{ color: 'var(--text-primary)' }}>{s.n}:</strong> {s.how} Source: {s.src.map((key, i) => (<span key={key}>{i ? ', ' : ''}<a href={LM.src[key].u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={link}>{LM.src[key].n}</a></span>))}.
            </li>
          ))}
          <li><strong style={{ color: 'var(--text-primary)' }}>After that:</strong> {m.after}</li>
        </ul>
      </div>
      <Note>Each date is your start date plus the range a source prints. Where no single source times the whole chain, ranges are added and the line above says which. Your strain, room and block will shift the dates.</Note>
    </Panel>
  )
}
