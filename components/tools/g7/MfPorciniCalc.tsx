'use client'

import { useState } from 'react'
import { card, field, labelCls } from '@/components/tools/ui'
import { usd } from '@/lib/money'

export type PorciniRange = { form: 'fresh' | 'frozen' | 'dried'; label: string; n: number; sellers: number; low: number; mid: number; high: number; inStock: number }
type Props = {
  ranges: PorciniRange[]
  /** Pounds of fresh porcini with the same solids as one pound dried: low uses the Codex water limit, high the drier USDA figure. */
  ratio: { low: number; high: number }
  checked: string
}

const UNITS = [{ k: 'oz', l: 'ounces', lb: 1 / 16 }, { k: 'g', l: 'grams', lb: 1 / 453.592 }, { k: 'lb', l: 'pounds', lb: 1 }, { k: 'kg', l: 'kilograms', lb: 2.20462 }]
const num = (s: string) => { const v = Number(String(s).replace(',', '.').replace('$', '')); return Number.isFinite(v) && v > 0 ? v : 0 }
const fx = (n: number, d: number) => n.toLocaleString('en-US', { maximumFractionDigits: d })
const weight = (lb: number) => (lb >= 1 ? `${fx(lb, lb >= 20 ? 0 : 1)} lb` : `${fx(lb * 16, lb * 16 >= 10 ? 0 : 1)} oz`)
const money = (n: number) => usd(Math.round(n * 100) / 100)
const ctl = 'w-full px-3 py-2 rounded-lg text-base font-semibold'
const tall: React.CSSProperties = { ...field, minHeight: 44 }
const muted: React.CSSProperties = { color: 'var(--text-muted)' }
const bold: React.CSSProperties = { color: 'var(--text-primary)' }

const Cap = ({ children }: { children: React.ReactNode }) => <span className={labelCls} style={{ color: 'var(--text-faint)' }}>{children}</span>
const Tile = ({ big, small }: { big: string; small: string }) => (
  <div className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
    <div className="font-playfair text-2xl font-bold" style={bold}>{big}</div>
    <div className="text-xs" style={muted}>{small}</div>
  </div>
)

/** Price range for any weight of fresh, frozen or dried porcini, the fresh weight a dried pack replaces, and a check of a price the reader was quoted. */
export default function MfPorciniCalc({ ranges, ratio, checked }: Props) {
  const [form, setForm] = useState<string>('dried')
  const [amount, setAmount] = useState('4')
  const [unit, setUnit] = useState('oz')
  const [quote, setQuote] = useState('')
  const r = ranges.find((x) => x.form === form) ?? ranges[0]
  const lb = num(amount) * (UNITS.find((u) => u.k === unit) ?? UNITS[0]).lb
  const paid = num(quote)
  const mid = (ratio.low + ratio.high) / 2
  const perLb = lb > 0 ? paid / lb : 0
  const place = perLb < r.low ? 'below the lowest of' : perLb > r.high ? 'above the highest of' : 'inside the range of'
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={bold}>Porcini price and fresh-equivalent calculator</h3>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <label className="block text-sm col-span-2 md:col-span-1"><Cap>Form</Cap>
          <select value={form} onChange={(e) => setForm(e.target.value)} className={ctl} style={tall} aria-label="Fresh, frozen or dried porcini">{ranges.map((x) => (<option key={x.form} value={x.form}>{x.label}</option>))}</select>
        </label>
        <label className="block text-sm"><Cap>How much</Cap>
          <input type="number" min="0" step="any" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={ctl} style={tall} aria-label="Amount of porcini" />
        </label>
        <label className="block text-sm"><Cap>Unit</Cap>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className={ctl} style={tall} aria-label="Unit of weight">{UNITS.map((u) => (<option key={u.k} value={u.k}>{u.l}</option>))}</select>
        </label>
        <label className="block text-sm col-span-2 md:col-span-1"><Cap>Your price, $ (optional)</Cap>
          <input type="number" min="0" step="any" inputMode="decimal" value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="price of the pack" className={ctl} style={tall} aria-label="Price you were quoted for this amount, in dollars" />
        </label>
      </div>
      {lb > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
            <Tile big={money(r.low * lb)} small="at the lowest listed price" />
            <Tile big={money(r.mid * lb)} small="at the middle listing" />
            <Tile big={money(r.high * lb)} small="at the highest listed price" />
          </div>
          <p className="text-sm mt-3 leading-relaxed" style={muted}>Based on {r.n} {r.form} listings at {r.sellers} US sellers, read on {checked}. {r.inStock === 0 ? 'None of them was in stock that day.' : `${r.inStock} of ${r.n} were in stock that day.`}</p>
          {r.form === 'dried' ? (
            <p className="text-sm mt-3 leading-relaxed" style={muted}><strong style={bold}>Fresh equivalent: {weight(lb * ratio.low)} to {weight(lb * ratio.high)} of fresh porcini.</strong> At the middle dried listing that is {money(r.mid / mid)} for each pound of fresh mushroom the pack replaces.</p>
          ) : (
            <p className="text-sm mt-3 leading-relaxed" style={muted}><strong style={bold}>Dried equivalent: about {weight(lb / mid)} of dried porcini</strong> holds the same amount of mushroom solids as {weight(lb)} {r.form}.</p>
          )}
          {paid > 0 && (
            <p className="text-sm mt-3 leading-relaxed" style={muted}><strong style={bold}>Your price is {money(perLb)} a pound,</strong> {place} the {r.form} listings in our check{r.form === 'dried' ? `, or ${money(perLb / mid)} for each pound of fresh mushroom it replaces` : ''}.</p>
          )}
        </div>
      ) : (
        <p className="text-sm" style={muted} aria-live="polite">Enter a weight above zero.</p>
      )}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>The calculator multiplies your weight by the lowest, middle and highest price per pound in our check of {checked}. Shipping is not included. The fresh equivalent compares mushroom solids only, from the water content of fresh and dried mushrooms given in the sources below. It is not an offer or an appraisal.</p>
    </div>
  )
}
