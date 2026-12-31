import raw from '@/lib/data/g6-credits.json'
const credits = raw as unknown as Record<string, string>
/** Credit line for the openly licensed species photos on a page. */
export default function PhotoCredits({ ids, names }: { ids: string[]; names: Record<string, string> }) {
  const rows = Array.from(new Set(ids)).filter((i) => credits[i])
  return rows.length ? (
    <details className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}><summary style={{ cursor: 'pointer' }}>Photo credits (iNaturalist, open licenses)</summary><p className="mt-2 leading-relaxed">{rows.map((i) => `${names[i]}: ${credits[i]}`).join('; ')}.</p></details>
  ) : null
}
