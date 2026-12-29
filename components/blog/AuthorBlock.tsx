import Link from 'next/link'
import LiveViewCount from './LiveViewCount'

interface AuthorBlockProps {
  updatedAt?: string
  name?: string
  /** Page path. When given, the live view count shows before the author. */
  slug?: string
}

/** One small line under the title: updated date, views, author. */
export default function AuthorBlock({
  updatedAt,
  name = 'Mushroom Identifiers Editorial Team',
  slug,
}: AuthorBlockProps = {}) {
  const dot = <span aria-hidden="true" className="mx-1.5">·</span>
  return (
    <p className="text-sm leading-6 mb-5" style={{ color: 'var(--text-muted)' }}>
      {updatedAt && (
        <>
          <span className="whitespace-nowrap">
            Updated on <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>{updatedAt}</strong>
          </span>
          {dot}
        </>
      )}
      {slug && (
        <>
          <LiveViewCount slug={slug} className="align-middle whitespace-nowrap" />
          {dot}
        </>
      )}
      {/team$/i.test(name) ? 'By the ' : 'By '}
      <Link href="/editorial-policy" className="underline underline-offset-2 hover:no-underline" style={{ color: 'var(--text-primary)' }}>
        {name}
      </Link>
    </p>
  )
}
