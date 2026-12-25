import Link from 'next/link'
import AuthorBlock from '@/components/blog/AuthorBlock'
import BlogSidebar from '@/components/blog/BlogSidebar'
import PrimeBanner from '@/components/blog/PrimeBanner'
import ChartLinks from '@/components/blog/ChartLinks'
import RelatedPosts from '@/components/blog/RelatedPosts'
import BlogComments from '@/components/blog/BlogComments'
import LiveViewCount from '@/components/blog/LiveViewCount'
import ViewTracker from '@/components/blog/ViewTracker'

type Props = {
  slug: string
  h1: string
  crumb: string
  badges: string[]
  /** Short date shown in the author box, e.g. "Dec 25, 2026". */
  updated: string
  schema: object
  children: React.ReactNode
}

/** Frame every tool and data page shares: breadcrumb, badges, title, author box, then the page, then the usual article footer blocks. */
export default function ToolShell({ slug, h1, crumb, badges, updated, schema, children }: Props) {
  const sub = slug.replace(/^\//, '')
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-10 items-start">
            <article className="min-w-0 flex-1 max-w-4xl">
              <nav className="flex items-center gap-2 text-xs mb-8 flex-wrap" style={{ color: 'var(--text-faint)' }}>
                <Link href="/" className="hover:underline" style={{ color: 'var(--accent)' }}>Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:underline" style={{ color: 'var(--accent)' }}>Blog</Link>
                <span>/</span>
                <span>{crumb}</span>
              </nav>
              <div className="flex flex-wrap gap-2 mb-4">
                {badges.map((b) => (
                  <span key={b} className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>{b}</span>
                ))}
              </div>
              <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>{h1}</h1>
              <AuthorBlock updatedAt={updated} />
              <LiveViewCount slug={slug} className="mb-2" />
              {children}
              <ChartLinks slug={slug} />
              <PrimeBanner sub={`end-${sub}`} />
              <RelatedPosts currentSlug={slug} />
              <ViewTracker slug={slug} />
              <BlogComments slug={slug} />
            </article>
            <BlogSidebar />
          </div>
        </div>
      </div>
    </>
  )
}
