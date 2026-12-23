'use client'

import { useMemo, useState } from 'react'
import { prices, retailRange, reportedRange, isPickerPrice, isLocalSale, usd, span, type Range } from '@/lib/morel-price'

const UNITS: Record<string, { label: string; lb: number }> = {
  lb: { label: 'pounds', lb: 1 },
  oz: { label: 'ounces', lb: 1 / 16 },
  kg: { label: 'kilograms', lb: 2.20462 },
  g: { label: 'grams', lb: 0.00220462 },
}

const CHECKED = new Date(`${prices.checked}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }

function Result({ title, note, range, lb }: { title: string; note: string; range: Range | null; lb: number }) {
  if (!range || range.n < 2) return null
  return (
    <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
      <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>{title}</div>
      <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
        {span({ low: range.low * lb, high: range.high * lb })}
      </div>
      <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
        Middle of the range: <strong style={{ color: 'var(--text-primary)' }}>{usd(range.median * lb)}</strong>. Based on {range.n} {note} at {span(range)} a pound.
      </div>
    </div>
  )
}

export default function MorelPriceClient() {
  const [amount, setAmount] = useState('1')
  const [unit, setUnit] = useState('lb')
  const [form, setForm] = useState<'fresh' | 'dried'>('fresh')

  const lb = useMemo(() => {
    const n = Number(amount.replace(',', '.'))
    return Number.isFinite(n) && n > 0 ? n * UNITS[unit].lb : 0
  }, [amount, unit])

  const retail = retailRange(form)
  const local = reportedRange((r) => isLocalSale(r) && r.form === form)
  const pickers = reportedRange((r) => isPickerPrice(r) && r.form === form)
  const ratio = prices.dryRatio
  const nothing = [retail, local, pickers].every((r) => !r || r.n < 2)

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Morel value calculator</h3>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <label className="block text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>How much</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-base font-semibold"
            style={field}
            aria-label="Amount of morels"
          />
        </label>
        <label className="block text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Unit of weight">
            {Object.entries(UNITS).map(([key, u]) => (
              <option key={key} value={key}>{u.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Fresh or dried</span>
          <select value={form} onChange={(e) => setForm(e.target.value as 'fresh' | 'dried')} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Fresh or dried morels">
            <option value="fresh">Fresh morels</option>
            <option value="dried">Dried morels</option>
          </select>
        </label>
      </div>

      {lb > 0 ? (
        <div className="grid gap-3" aria-live="polite">
          <Result title="At online seller prices" note={`${form} listings`} range={retail} lb={lb} />
          <Result title="At local in-person prices" note="dated reports from stores and festival markets" range={local} lb={lb} />
          <Result title="What buyers paid pickers" note="dated reports" range={pickers} lb={lb} />
          {nothing && (
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              The price check holds too few {form} prices to give a range. See the tables below for every price we recorded.
            </p>
          )}
          {ratio && (
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {form === 'fresh'
                ? `Drying: ${lb.toFixed(2)} lb of fresh morels makes about ${(lb / ratio.high).toFixed(2)} to ${(lb / ratio.low).toFixed(2)} lb dried.`
                : `Fresh weight: ${lb.toFixed(2)} lb of dried morels started as about ${(lb * ratio.low).toFixed(1)} to ${(lb * ratio.high).toFixed(1)} lb fresh.`}{' '}
              Ratio: {ratio.source}.
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter a weight above zero to see the range.</p>
      )}

      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>
        The calculator multiplies your weight by the lowest, middle and highest price per pound in our price check of {CHECKED}. It is not an offer or an appraisal. Selling wild mushrooms is regulated in many states.
      </p>
    </div>
  )
}
