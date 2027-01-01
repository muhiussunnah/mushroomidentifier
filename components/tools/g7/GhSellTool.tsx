'use client'

import { useState } from 'react'
import { Box, Note, Panel, Pick, Num, num } from '@/components/tools/g6/GrowUi'
import { SE, GROUPS, inGroup } from './GhSellData'

const link: React.CSSProperties = { color: 'var(--accent)' }
const usd = (v: number) => `${v < 0 ? '-' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Math.abs(v) < 100 ? 2 : 0, maximumFractionDigits: Math.abs(v) < 100 ? 2 : 0 })}`
const one = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 1 })
const zero = (s: string) => { const n = Number(s.replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : 0 }
const short = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** State filter for the wild mushroom rules. Picking a state shows its rule, the agency and the source. */
export function GhSellRules() {
  const [g, setG] = useState('all'); const [st, setSt] = useState('')
  const rows = inGroup(g)
  const one1 = SE.states.find((s) => s.st === st)
  const shown = one1 ? [one1] : g === 'all' ? [] : rows
  const count = (k: string) => inGroup(k).length
  const missing = st && !one1
  return (
    <Panel title="Wild mushroom sale rules: find your state">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Your state" value={st} set={setSt} opts={[['', 'Choose a state'], ...[...SE.states.map((s) => s.st), ...SE.unchecked, 'Maine'].sort().map((s): [string, string] => [s, s])]} />
        <Pick label="What the state asks" value={g} set={(v) => { setG(v); setSt('') }} opts={GROUPS.map((x) => [x.k, x.asks.length ? `${x.n} (${inGroup(x.k).length})` : `${x.n} (${SE.verified})`])} />
      </div>
      <div aria-live="polite">
        {missing ? (
          <p className="text-sm rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{st}: not checked.</strong> {st === 'Maine' ? SE.maine : 'We did not find and open a state page for this state. The FDA model rule below is the usual starting point, so ask the state food safety agency or your county health department before you sell.'}</p>
        ) : (
          <div className="space-y-3">
            {shown.length ? (<p className="text-xs" style={{ color: 'var(--text-faint)' }}>{shown.length} of {SE.verified} checked states shown.</p>) : (
              <p className="text-sm rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{SE.verified} states checked.</strong> {count('id')} ask for a certified, licensed or approved identifier, {count('rec')} rely on records, a license or case-by-case approval, and {count('no')} do not allow wild mushroom sales. Pick your state, or pick a group to list its states. The full table is further down.</p>
            )}
            {shown.map((s) => (
              <div key={s.st} className="rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1"><strong className="font-playfair text-lg" style={{ color: 'var(--text-primary)' }}>{s.st}</strong><span className="text-xs font-bold uppercase tracking-wide" style={link}>{s.ask}</span></div>
                <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>{s.rule}</p>
                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{s.agency}. Source: {s.src.map((r, i) => (<span key={r.u}>{i ? ', ' : ''}<a href={r.u} target="_blank" rel="noopener nofollow" className="underline underline-offset-2" style={link}>{r.n}</a> ({r.doc})</span>))}.{s.flag ? ` ${s.flag}` : ''}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Note>Read {short(SE.read)}. Rules change and counties can be stricter. This is a summary of public pages, not legal advice.</Note>
    </Panel>
  )
}

/** Weekly margin and break-even pounds. Price starts at the median fresh price in our own price check, the cost per pound at the figure worked out from the Virginia extension budget; every field can be changed. */
export default function GhSellTool() {
  const va = SE.budgets.va
  const [k, setK] = useState('oyster'); const [price, setPrice] = useState(String(SE.prices[0].median)); const [lb, setLb] = useState(String(SE.budgets.fa.lbWeek))
  const [cost, setCost] = useState(String(va.perLbNoLabor)); const [fee, setFee] = useState('0'); const [hours, setHours] = useState('0'); const [wage, setWage] = useState('0')
  const pick = (key: string) => { setK(key); const p = SE.prices.find((x) => x.k === key); if (p) setPrice(String(p.median)) }
  const P = num(price); const Q = num(lb); const C = zero(cost); const F = zero(fee); const H = zero(hours); const W = zero(wage)
  const revenue = Q * P; const materials = Q * C; const labor = H * W; const margin = revenue - materials - F - labor
  const unit = P - C; const fixed = F + labor
  const breakEven = unit > 0 ? fixed / unit : null
  const perHour = H > 0 ? (revenue - materials - F) / H : null
  const cur = SE.prices.find((x) => x.k === k) ?? SE.prices[0]
  return (
    <Panel title="Mushroom profit tool: weekly margin and break-even">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
        <div className="col-span-2"><Pick label="Mushroom (sets the price)" value={k} set={pick} opts={SE.prices.map((p) => [p.k, p.n])} /></div>
        <Num label="Price per lb, $" value={price} set={setPrice} step="0.5" />
        <Num label="Pounds sold a week" value={lb} set={setLb} />
        <Num label="Substrate, spawn, supplies per lb, $" value={cost} set={setCost} step="0.25" />
        <Num label="Market fee a week, $" value={fee} set={setFee} />
        <Num label="Your hours a week" value={hours} set={setHours} />
        <Num label="Pay per hour, $" value={wage} set={setWage} />
      </div>
      {P > 0 && Q > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={usd(revenue)} small="sales a week" />
            <Box big={usd(margin)} small={`margin a week, ${Math.round((margin / revenue) * 100)}% of sales`} />
            <Box big={breakEven === null ? 'Never' : fixed === 0 ? '0 lb' : `${one(breakEven)} lb`} small={breakEven === null ? 'break-even: the price does not cover the cost per pound' : 'a week to break even'} />
            <Box big={perHour === null ? usd(unit) : usd(perHour)} small={perHour === null ? 'left per pound after supplies' : 'earned per hour before your pay'} />
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Margin = (pounds × price) minus (pounds × cost per pound) minus the market fee minus (hours × pay). Break-even pounds = (market fee + hours × pay) ÷ (price minus cost per pound).</p>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }} aria-live="polite">Enter a price and the pounds you sell in a week.</p>)}
      <Note>Starting values: the price is the median of {cur.listings} fresh {cur.listings === 1 ? 'listing' : 'listings'} from {cur.sellers} online {cur.sellers === 1 ? 'seller' : 'sellers'} in our price check of {short(SE.pricesChecked)}, and a market stall may pay more or less. Cost per pound is the non-labor cost in the Virginia extension budget for {va.logs} shiitake logs. {SE.budgets.fa.lbWeek} lb a week is the example in a 2019 SARE grower booklet. Fee, hours and pay start at zero: enter your own.</Note>
    </Panel>
  )
}
