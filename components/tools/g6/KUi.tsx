'use client'

/* Small form parts shared by the kitchen widgets (soup, swaps, freezing, soaking, cook times, gout, cats). */
import { card, field, labelCls } from '@/components/tools/ui'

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
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label}>
      {opts.map((o) => (<option key={o.k} value={o.k}>{o.l}</option>))}
    </select>
  </label>
)

export const Num = ({ label, value, onChange, step = 'any' }: { label: string; value: string; onChange: (v: string) => void; step?: string }) => (
  <label className="block text-sm">
    <span className={labelCls} style={{ color: 'var(--text-faint)' }}>{label}</span>
    <input type="number" min="0" step={step} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label} />
  </label>
)

export const Check = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <label className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold cursor-pointer" style={{ border: '1px solid var(--border-hover)', background: on ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
    <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /> {label}
  </label>
)

export const Tile = ({ big, small }: { big: string; small: string }) => (
  <div className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
    <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{big}</div>
    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{small}</div>
  </div>
)

export const Note = ({ children }: { children: React.ReactNode }) => <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>{children}</p>
export const Line = ({ children }: { children: React.ReactNode }) => <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{children}</p>
export const Em = ({ children }: { children: React.ReactNode }) => <strong style={{ color: 'var(--text-primary)' }}>{children}</strong>

