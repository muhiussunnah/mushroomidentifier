'use client'

/* Small form and result pieces shared by the growing calculators (masters mix, substrate, wine cap, grain spawn, fairy ring). */
export const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
export const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

export const num = (s: string) => { const n = Number(s.replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0 }
export const fmt = (n: number, d = 1) => n.toLocaleString('en-US', { maximumFractionDigits: n >= 100 ? 0 : d })

export function Num({ label, value, set, min = '0', max, step = '1' }: { label: string; value: string; set: (s: string) => void; min?: string; max?: string; step?: string }) {
  return (
    <label className="block text-sm">
      <span className={cap} style={{ color: 'var(--text-faint)' }}>{label}</span>
      <input type="number" min={min} max={max} step={step} inputMode="decimal" value={value} onChange={(e) => set(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label} />
    </label>
  )
}

export function Pick({ label, value, set, opts }: { label: string; value: string; set: (s: string) => void; opts: [string, string][] }) {
  return (
    <label className="block text-sm">
      <span className={cap} style={{ color: 'var(--text-faint)' }}>{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label}>
        {opts.map(([v, l]) => (<option key={v} value={v}>{l}</option>))}
      </select>
    </label>
  )
}

export function Box({ big, small }: { big: string; small: string }) {
  return (
    <div className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
      <div className="font-playfair text-xl md:text-2xl font-bold break-words" style={{ color: 'var(--text-primary)' }}>{big}</div>
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{small}</div>
    </div>
  )
}

export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      {children}
    </div>
  )
}

export const Note = ({ children }: { children: React.ReactNode }) => <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>{children}</p>
