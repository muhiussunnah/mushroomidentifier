import Link from 'next/link'

/* Shared building blocks for the tool and data pages (same look as the article pages). */

export const Section = ({ children }: { children: React.ReactNode }) => <section className="mb-10">{children}</section>

export const H2 = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-playfair text-2xl md:text-3xl font-bold mb-4 mt-2" style={{ color: 'var(--text-primary)' }}>{children}</h2>
)

export const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-playfair text-lg font-bold mb-2 mt-5" style={{ color: 'var(--text-primary)' }}>{children}</h3>
)

export const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{children}</p>
)

export const B = ({ children }: { children: React.ReactNode }) => <strong style={{ color: 'var(--text-primary)' }}>{children}</strong>

export const A = ({ href, children, sponsored }: { href: string; children: React.ReactNode; sponsored?: boolean }) =>
  href.startsWith('/') ? (
    <Link href={href} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel={sponsored ? 'noopener sponsored nofollow' : 'noopener nofollow'} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</a>
  )

export const td = 'p-3 align-top'
export const strong: React.CSSProperties = { color: 'var(--text-primary)', fontWeight: 600 }

export const Table = ({ head, children }: { head: string[]; children: React.ReactNode }) => (
  <div className="rounded-2xl overflow-x-auto mb-4" style={{ border: '1px solid var(--border)' }}>
    <table className="w-full text-sm">
      <thead>
        <tr style={{ background: 'var(--bg-card)' }}>
          {head.map((h) => (
            <th key={h} className="text-left p-3 font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)

export const Row = ({ children, mark }: { children: React.ReactNode; mark?: boolean }) => (
  <tr style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)', background: mark ? 'var(--accent-bg)' : undefined }}>{children}</tr>
)

export const Takeaways = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl p-5 mb-2" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
    <h3 className="font-playfair text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Key Takeaways</h3>
    <ul className="space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>{children}</ul>
  </div>
)

export const Bullets = ({ children }: { children: React.ReactNode }) => (
  <ul className="space-y-2 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{children}</ul>
)

export type Faq = { q: string; a: string }

export const FaqList = ({ items }: { items: Faq[] }) => (
  <div className="space-y-4">
    {items.map((f) => (
      <div key={f.q} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <h3 className="font-playfair font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{f.q}</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.a}</p>
      </div>
    ))}
  </div>
)

/* Styles the interactive widgets share. */
export const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
export const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
export const labelCls = 'block text-xs font-bold uppercase tracking-wide mb-1'
