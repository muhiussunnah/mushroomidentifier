'use client'

import { useEffect, useState } from 'react'
import { Box, Note, Panel } from '@/components/tools/g6/GrowUi'

const MONTH = 9 // October, counted from 0
const DAY = 15
const MS = 86_400_000
/** Whole calendar days between two local dates, so daylight saving shifts cannot move the count. */
const daysBetween = (a: Date, b: Date) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / MS)
const weekday = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long' })
const long = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

/** Days to the next October 15 and to September 1, from the visitor's own clock. Nothing is drawn until the page is mounted, so the server and the browser never disagree. */
export default function GhDayCountdown() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  if (!now) {
    return (
      <Panel title="Countdown to National Mushroom Day">
        <p className="text-sm" style={{ color: 'var(--text-muted)', minHeight: 96 }} aria-live="polite">National Mushroom Day is October 15. Counting the days from your clock.</p>
      </Panel>
    )
  }

  const y = now.getFullYear()
  const today = now.getMonth() === MONTH && now.getDate() === DAY
  const passed = now.getMonth() > MONTH || (now.getMonth() === MONTH && now.getDate() > DAY)
  const next = new Date(passed ? y + 1 : y, MONTH, DAY)
  const left = daysBetween(now, next)
  const inMonth = now.getMonth() === 8
  const sept = new Date(now.getMonth() > 8 ? y + 1 : y, 8, 1)
  const toSept = daysBetween(now, sept)
  const weeks = Math.floor(left / 7)
  const rest = left % 7
  const years = [0, 1, 2, 3, 4].map((i) => new Date(next.getFullYear() + i, MONTH, DAY))

  return (
    <Panel title="Countdown to National Mushroom Day">
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
          <Box big={today ? 'Today' : `${left} ${left === 1 ? 'day' : 'days'}`} small={today ? 'is National Mushroom Day' : 'until National Mushroom Day'} />
          <Box big={today ? weekday(now) : `${weeks} wk ${rest} d`} small={today ? 'October 15' : 'the same wait in weeks and days'} />
          <Box big={weekday(next)} small={`October 15, ${next.getFullYear()}`} />
          <Box big={inMonth ? 'Now' : `${toSept} ${toSept === 1 ? 'day' : 'days'}`} small={inMonth ? 'September is National Mushroom Month' : 'until National Mushroom Month starts on September 1'} />
        </div>
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          {today ? <>Today, <strong style={{ color: 'var(--text-primary)' }}>{long(now)}</strong>, is National Mushroom Day.</> : <>The next National Mushroom Day is <strong style={{ color: 'var(--text-primary)' }}>{long(next)}</strong>.</>}
        </p>
        <div className="rounded-xl overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
          <table className="w-full text-sm">
            <thead><tr style={{ background: 'var(--bg-secondary)' }}><th className="text-left p-2 font-semibold" style={{ color: 'var(--accent)' }}>Year</th><th className="text-left p-2 font-semibold" style={{ color: 'var(--accent)' }}>October 15 falls on a</th></tr></thead>
            <tbody>{years.map((d) => (<tr key={d.getFullYear()} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}><td className="p-2" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{d.getFullYear()}</td><td className="p-2">{weekday(d)}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
      <Note>Counted in whole calendar days from the date on your device. The date never moves: it is October 15 every year.</Note>
    </Panel>
  )
}
