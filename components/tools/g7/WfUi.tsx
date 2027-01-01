'use client'

/* Small parts shared by the "wild finder" widgets (edible finder, fall and spring pickers, red cap checker, ghost pipe, chanterelle checkers). */
import { card, field, labelCls } from '@/components/tools/ui'

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming']
export const RED = '#b42318'
export const AMBER = '#8a5a00'
export const num = (n: number) => n.toLocaleString('en-US')
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

export type Opt = { k: string; l: string }

export const Box = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
    <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
    {children}
  </div>
)

export const Pick = ({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: Opt[] }) => (
  <label className="block text-sm">
    <span className={labelCls} style={{ color: 'var(--text-faint)' }}>{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={{ ...field, minHeight: 44 }} aria-label={label}>
      {opts.map((o) => (<option key={o.k} value={o.k}>{o.l}</option>))}
    </select>
  </label>
)

/** Twelve bars for a year of monthly counts. `on` marks the chosen months. */
export const Bars = ({ m, on, height = 40, label }: { m: number[]; on?: number[]; height?: number; label: string }) => {
  const max = Math.max(...m, 1)
  return (
    <div role="img" aria-label={label}>
      <div className="flex items-end" style={{ height, gap: 2 }}>
        {m.map((n, i) => (<span key={i} title={`${MONTHS[i]}: ${num(n)}`} style={{ flex: 1, height: `${n ? Math.max(6, (n / max) * 100) : 2}%`, background: on?.includes(i) ? 'var(--accent)' : 'var(--border-hover)', borderRadius: 2 }} />))}
      </div>
      <div className="flex text-xs" style={{ gap: 2, color: 'var(--text-faint)' }}>{MONTHS.map((x, i) => (<span key={x} className="flex-1 text-center" style={{ fontWeight: on?.includes(i) ? 700 : 400 }}>{x[0]}</span>))}</div>
    </div>
  )
}

export const Note = ({ children }: { children: React.ReactNode }) => <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>{children}</p>

export const Tag = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span className="inline-block px-2 py-0.5 rounded text-xs font-bold" style={{ border: `1px solid ${color ?? 'var(--border-hover)'}`, color: color ?? 'var(--text-muted)' }}>{children}</span>
)

export const More = ({ open, onClick, children }: { open: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} aria-expanded={open} className="mt-4 px-4 rounded-lg text-sm font-semibold" style={{ minHeight: 44, border: '1px solid var(--border-hover)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{children}</button>
)

/** Yes / no / not sure buttons for the checkers. */
export const Choice = ({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: Opt[] }) => (
  <fieldset className="text-sm" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
    <legend className={labelCls} style={{ color: 'var(--text-faint)' }}>{label}</legend>
    <div className="flex flex-wrap gap-2">
      {opts.map((o) => (
        <button key={o.k} type="button" aria-pressed={value === o.k} onClick={() => onChange(o.k)} className="px-3 rounded-lg text-sm font-semibold" style={{ minHeight: 44, border: `1px solid ${value === o.k ? 'var(--accent)' : 'var(--border-hover)'}`, background: value === o.k ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{o.l}</button>
      ))}
    </div>
  </fieldset>
)
