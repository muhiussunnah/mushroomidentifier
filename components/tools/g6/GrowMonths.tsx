/** Twelve small bars: share of a year's sightings by month. Server component. */
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export default function GrowMonths({ months, label }: { months: number[]; label: string }) {
  const total = months.reduce((a, b) => a + b, 0); const max = Math.max(...months)
  return (
    <figure className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <div className="grid grid-cols-12 gap-1 items-end h-28" role="img" aria-label={`${label}: ${months.map((n, i) => `${M[i]} ${n}`).join(', ')}`}>
        {months.map((n, i) => (<div key={M[i]} className="rounded-t" style={{ height: `${Math.max(2, (n / max) * 100)}%`, background: 'var(--accent)', opacity: n === max ? 1 : 0.6 }} />))}
      </div>
      <div className="grid grid-cols-12 gap-1 mt-1 text-center" aria-hidden="true" style={{ color: 'var(--text-faint)', fontSize: '10px' }}>
        {months.map((n, i) => (<div key={M[i]}><div>{M[i]}</div><div>{n.toLocaleString('en-US')}</div></div>))}
      </div>
      <figcaption className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>{label}, {total.toLocaleString('en-US')} sightings</figcaption>
    </figure>
  )
}
