'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  morel,
  FIRST_WEEK,
  LAST_WEEK,
  LEVEL_NAMES,
  seasonStats,
  weekLevel,
  weekLabel,
  weekStart,
  isoWeek,
  sum,
} from '@/lib/morel-map'

const API = 'https://api.inaturalist.org'
/** Quiet, a few records, active, peak. Fixed colors so the map reads the same in light and dark mode. */
const FILL = ['#dfe6df', '#f3d57a', '#e8913a', '#a83a16']
const NO_DATA = '#f4f6f4'
const LINE = '#7a2a10'
/** Too small to label on the map; the state list covers them. */
const TINY = new Set(['RI', 'DE', 'DC', 'CT', 'NJ', 'MD', 'MA', 'NH', 'VT', 'HI'])
const levelName = (lvl: number) => (lvl < 0 ? 'too few records' : LEVEL_NAMES[lvl as 0 | 1 | 2 | 3])
const WEEKS = Array.from({ length: LAST_WEEK - FIRST_WEEK + 1 }, (_, i) => FIRST_WEEK + i)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

type Latest = { uri: string; observed_on: string; place_guess: string | null; quality_grade: string; taxon?: { name: string; preferred_common_name?: string } }

async function weekHistogram(placeId: number, year: number, signal: AbortSignal): Promise<number[]> {
  const url = `${API}/v1/observations/histogram?taxon_id=${morel.taxonId}&place_id=${placeId}&verifiable=true&date_field=observed&interval=week_of_year&year=${year}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(String(res.status))
  const json = await res.json()
  const byWeek = json?.results?.week_of_year ?? {}
  return Array.from({ length: 53 }, (_, i) => Number(byWeek[String(i + 1)] ?? 0))
}

function prettyDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

/** Town, state and country only: a street name helps nobody and is not ours to repeat. */
function coarsePlace(place: string | null): string {
  if (!place) return 'Place hidden by the observer'
  return place.split(',').map((x) => x.trim()).filter(Boolean).slice(-3).join(', ')
}

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: '1px solid var(--accent)' }
const ghost: React.CSSProperties = { background: 'transparent', color: 'var(--accent)', border: '1px solid var(--border-hover)' }

export default function MorelMapClient() {
  const [week, setWeek] = useState(16)
  const [picked, setPicked] = useState('Michigan')
  const [playing, setPlaying] = useState(false)
  const [labelYear, setLabelYear] = useState(morel.year + 1)
  const [liveYear, setLiveYear] = useState<number | null>(null)
  const [usLive, setUsLive] = useState<number[] | null>(null)
  const [stateLive, setStateLive] = useState<Record<string, number[]>>({})
  const [latest, setLatest] = useState<Latest[] | null>(null)
  const [feedDown, setFeedDown] = useState(false)
  const asked = useRef(new Set<string>())

  // Start on the current week when the page is opened in season.
  useEffect(() => {
    const now = new Date()
    const w = isoWeek(now)
    if (w >= FIRST_WEEK && w <= LAST_WEEK) setWeek(w)
    setLabelYear(Math.max(morel.year + 1, now.getFullYear()))
    setLiveYear(now.getFullYear())
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setWeek((w) => (w >= LAST_WEEK ? FIRST_WEEK : w + 1)), 900)
    return () => clearInterval(timer)
  }, [playing])

  // Live national count for the running year, and the newest records.
  useEffect(() => {
    if (liveYear === null) return
    const ctrl = new AbortController()
    if (liveYear > morel.year) {
      weekHistogram(1, liveYear, ctrl.signal).then(setUsLive).catch(() => undefined)
    }
    const fields = '(observed_on:!t,place_guess:!t,quality_grade:!t,uri:!t,taxon:(name:!t,preferred_common_name:!t))'
    fetch(`${API}/v2/observations?taxon_id=${morel.taxonId}&place_id=1&verifiable=true&order_by=observed_on&order=desc&per_page=12&fields=${fields}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => setLatest(((j?.results ?? []) as Latest[]).filter((o) => o.observed_on && o.uri)))
      .catch((e) => {
        if (e?.name !== 'AbortError') setFeedDown(true)
      })
    return () => ctrl.abort()
  }, [liveYear])

  const state = useMemo(() => morel.states.find((s) => s.name === picked) ?? morel.states[0], [picked])

  // Live count for the picked state, once per state per visit.
  useEffect(() => {
    if (liveYear === null || liveYear <= morel.year || asked.current.has(state.name)) return
    asked.current.add(state.name)
    const ctrl = new AbortController()
    weekHistogram(state.placeId, liveYear, ctrl.signal)
      .then((weeks) => setStateLive((prev) => ({ ...prev, [state.name]: weeks })))
      .catch(() => asked.current.delete(state.name))
    return () => ctrl.abort()
  }, [state, liveYear])

  const levels = useMemo(() => Object.fromEntries(morel.states.map((s) => [s.name, weekLevel(s.all, week)])), [week])
  const stats = useMemo(() => seasonStats(state.all), [state])
  const lastSeason = useMemo(() => seasonStats(state.y, 15), [state])
  const atPeak = morel.states.filter((s) => levels[s.name] === 3).map((s) => s.abbr)
  const active = morel.states.filter((s) => levels[s.name] === 2).map((s) => s.abbr)

  // Chart: share of the state's spring records in each week.
  const win = WEEKS.map((w) => state.all[w - 1])
  const winTotal = sum(win) || 1
  const winY = WEEKS.map((w) => state.y[w - 1])
  const winYTotal = sum(winY)
  const top = Math.max(...win.map((n) => n / winTotal), ...(winYTotal >= 15 ? winY.map((n) => n / winYTotal) : [0]), 0.01)
  const BAR = 15
  const CH = 96
  const monthTicks = WEEKS.map((w, i) => ({ i, m: weekStart(w, labelYear).getUTCMonth(), d: weekStart(w, labelYear).getUTCDate() })).filter((t) => t.d <= 7)

  const usNow = usLive ? sum(usLive) : null
  const nowWeek = liveYear ? isoWeek(new Date()) : 0
  const lastYearByNow = sum(morel.usY.slice(0, Math.max(nowWeek, 0)))
  const stateNow = stateLive[state.name]

  return (
    <div className="my-8">
      <div className="rounded-2xl p-4 md:p-6" style={card}>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-faint)' }}>Showing the week of</div>
            <div className="font-playfair text-2xl md:text-3xl font-bold" style={{ color: 'var(--text-primary)' }} aria-live="polite">
              {weekLabel(week, labelYear)}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap" style={ghost} onClick={() => setWeek((w) => Math.max(FIRST_WEEK, w - 1))} aria-label="Previous week">
              ← Week
            </button>
            <button type="button" className="px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap" style={btn} onClick={() => setPlaying((p) => !p)}>
              {playing ? 'Pause' : 'Play the season'}
            </button>
            <button type="button" className="px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap" style={ghost} onClick={() => setWeek((w) => Math.min(LAST_WEEK, w + 1))} aria-label="Next week">
              Week →
            </button>
          </div>
        </div>

        <input
          type="range"
          min={FIRST_WEEK}
          max={LAST_WEEK}
          step={1}
          value={week}
          onChange={(e) => setWeek(Number(e.target.value))}
          className="w-full"
          style={{ accentColor: 'var(--accent)' }}
          aria-label="Week of the season"
          aria-valuetext={weekLabel(week, labelYear)}
        />
        <div className="flex justify-between text-xs mb-3" style={{ color: 'var(--text-faint)' }}>
          <span>{weekLabel(FIRST_WEEK, labelYear)}</span>
          <span>{weekLabel(LAST_WEEK, labelYear)}</span>
        </div>

        <svg viewBox="0 0 975 610" role="group" aria-label="Map of the United States colored by morel activity in the chosen week" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {morel.states.map((s) => {
            const lvl = levels[s.name]
            const on = s.name === picked
            return (
              <path
                key={s.abbr}
                d={s.d}
                fill={lvl < 0 ? NO_DATA : FILL[lvl]}
                stroke={on ? '#0b3d17' : '#7f8f82'}
                strokeWidth={on ? 3 : 0.8}
                strokeDasharray={lvl < 0 ? '4 3' : undefined}
                style={{ cursor: 'pointer', transition: 'fill 300ms' }}
                role="button"
                tabIndex={0}
                aria-label={`${s.name}: ${levelName(lvl)}`}
                aria-pressed={on}
                onClick={() => setPicked(s.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setPicked(s.name)
                  }
                }}
              >
                <title>{`${s.name}: ${levelName(lvl)}`}</title>
              </path>
            )
          })}
          {morel.states.filter((s) => !TINY.has(s.abbr)).map((s) => (
            <text
              key={s.abbr}
              x={s.cx}
              y={s.cy + 5}
              textAnchor="middle"
              className="hidden md:inline"
              style={{ fontSize: 13, fontWeight: 700, fill: levels[s.name] === 3 ? '#fff' : '#1c2b1f', pointerEvents: 'none' }}
            >
              {s.abbr}
            </text>
          ))}
        </svg>

        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          {LEVEL_NAMES.map((name, i) => (
            <span key={name} className="inline-flex items-center gap-1.5">
              <span style={{ width: 14, height: 14, borderRadius: 3, background: FILL[i], border: '1px solid #7f8f82', display: 'inline-block' }} />
              {name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5">
            <span style={{ width: 14, height: 14, borderRadius: 3, background: NO_DATA, border: '1px dashed #7f8f82', display: 'inline-block' }} />
            Too few records
          </span>
        </div>
        <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Peak weeks in:</strong> {atPeak.length ? atPeak.join(', ') : 'no state'}.{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Active in:</strong> {active.length ? active.join(', ') : 'no state'}.
        </p>
      </div>

      {/* State detail */}
      <div className="rounded-2xl p-4 md:p-6 mt-4" style={card}>
        <label className="block text-xs font-bold uppercase tracking-wide mb-1" htmlFor="morel-state" style={{ color: 'var(--text-faint)' }}>
          Pick your state (or tap the map)
        </label>
        <select
          id="morel-state"
          value={picked}
          onChange={(e) => setPicked(e.target.value)}
          className="w-full md:w-auto px-3 py-2 rounded-lg text-base font-semibold mb-4"
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}
        >
          {morel.states.map((s) => (
            <option key={s.abbr} value={s.name}>{s.name}</option>
          ))}
        </select>

        <h3 className="font-playfair text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Morel season in {state.name}</h3>
        {stats.enough ? (
          <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
            {state.name} has <strong style={{ color: 'var(--text-primary)' }}>{stats.total.toLocaleString('en-US')}</strong> morel records.
            In past years the first 10% were in by the week of <strong style={{ color: 'var(--text-primary)' }}>{weekLabel(stats.start, labelYear)}</strong>,
            the busiest week was <strong style={{ color: 'var(--text-primary)' }}>{weekLabel(stats.peak, labelYear)}</strong>,
            and 90% were in by the week of <strong style={{ color: 'var(--text-primary)' }}>{weekLabel(stats.end, labelYear)}</strong>.
            {lastSeason.enough ? ` In ${morel.year} the busiest week was ${weekLabel(lastSeason.peak, morel.year)} (${sum(state.y).toLocaleString('en-US')} records that year).` : ''}
          </p>
        ) : (
          <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
            {state.name} has only {stats.inWindow} spring morel records, too few to read a season from. Use the nearest state with data as a rough guide.
          </p>
        )}

        {stats.inWindow > 0 && (
          <figure className="my-3">
            <svg viewBox={`0 0 ${WEEKS.length * BAR} ${CH + 18}`} role="img" aria-label={`Share of ${state.name} morel records in each week`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {WEEKS.map((w, i) => {
                const h = Math.round((win[i] / winTotal / top) * CH)
                return (
                  <rect key={w} x={i * BAR + 1.5} y={CH - h} width={BAR - 3} height={h} rx={2} fill="var(--accent)" opacity={w === week ? 1 : 0.38} style={{ cursor: 'pointer' }} onClick={() => setWeek(w)}>
                    <title>{`${weekLabel(w, labelYear)}: ${win[i]} records in all years`}</title>
                  </rect>
                )
              })}
              {winYTotal >= 15 && (
                <polyline
                  fill="none"
                  stroke={LINE}
                  strokeWidth={1.6}
                  points={WEEKS.map((_, i) => `${i * BAR + BAR / 2},${CH - (winY[i] / winYTotal / top) * CH}`).join(' ')}
                />
              )}
              <line x1={0} y1={CH + 0.5} x2={WEEKS.length * BAR} y2={CH + 0.5} stroke="var(--border-hover)" />
              {monthTicks.map((t) => (
                <text key={t.i} x={t.i * BAR + 2} y={CH + 13} style={{ fontSize: 9, fill: 'var(--text-faint)' }}>{MONTHS[t.m]}</text>
              ))}
            </svg>
            <figcaption className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>
              Bars: share of the state&apos;s spring records in each week, all years. {winYTotal >= 15 ? `Line: ${morel.year} only. ` : ''}Tap a bar to move the map to that week.
            </figcaption>
          </figure>
        )}

        {stateNow && (
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{liveYear} so far:</strong> {sum(stateNow).toLocaleString('en-US')} records in {state.name} (live count from iNaturalist).
          </p>
        )}
        {state.guide && (
          <p className="text-sm mt-2">
            <a href={state.guide} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>
              Edible mushrooms in {state.name}: identification chart
            </a>
          </p>
        )}
      </div>

      {/* Live feed */}
      <div className="rounded-2xl p-4 md:p-6 mt-4" style={card}>
        <h3 className="font-playfair text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Latest morel records in the United States</h3>
        {liveYear !== null && liveYear > morel.year && usNow !== null && (
          <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{liveYear} so far: {usNow.toLocaleString('en-US')} records.</strong>{' '}
            By the same week of {morel.year} there were {lastYearByNow.toLocaleString('en-US')}.
          </p>
        )}
        {liveYear !== null && liveYear <= morel.year && (
          <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{morel.year} season: {sum(morel.usY).toLocaleString('en-US')} records.</strong>{' '}
            The {morel.year + 1} count starts here on January 1.
          </p>
        )}
        {latest === null && !feedDown && <p className="text-sm" style={{ color: 'var(--text-faint)' }}>Loading the newest records from iNaturalist…</p>}
        {feedDown && <p className="text-sm" style={{ color: 'var(--text-faint)' }}>The live feed from iNaturalist is not answering right now. The map above does not depend on it.</p>}
        {latest && latest.length > 0 && (
          <ul className="space-y-2">
            {latest.map((o) => (
              <li key={o.uri} className="text-sm flex flex-wrap gap-x-2" style={{ color: 'var(--text-muted)' }}>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{prettyDate(o.observed_on)}</span>
                <span>{coarsePlace(o.place_guess)}</span>
                <span style={{ color: 'var(--text-faint)' }}>
                  {o.taxon?.name ?? 'Morchella'} · {o.quality_grade === 'research' ? 'confirmed' : 'awaiting a second ID'}
                </span>
                <a href={o.uri} target="_blank" rel="noopener nofollow" className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>record</a>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs mt-3" style={{ color: 'var(--text-faint)' }}>
          Places are shortened to town and state. Many observers hide the exact spot, and nobody should expect a record to lead to a patch.
        </p>
      </div>
    </div>
  )
}
