import type { Metadata } from 'next'
import { createAdminClient as createClient } from '@/lib/db'
import BlogPageClient from './BlogPageClient'
import { BLOG_HIDDEN_SLUGS } from '@/lib/blog-hidden-slugs'
import { autoMonth } from '@/lib/title-month'

// Revalidate every 60s. Previously this used `force-dynamic` + `revalidate=0`,
// which forced the origin to re-render the page on EVERY request and was the
// dominant contributor to the multi-second TTFB users were seeing as a blank
// gradient. New posts still surface within 60s thanks to CDN edge cache rules
// in next.config.js + revalidatePath('/blog') calls from the admin publish
// API routes.
export const revalidate = 300

export const metadata: Metadata = {
  title: 'Mushroom Blog – ID Guides, Safety & Foraging Tips',
  description: 'Field guides, safety tips, regional foraging insights, and AI-powered mushroom identification knowledge.',
  alternates: { canonical: 'https://mushroomidentifiers.com/blog' },
  openGraph: {
    type: 'website',
    title: 'Mushroom Blog – ID Guides, Safety & Foraging Tips',
    description: 'Field guides, safety tips, regional foraging insights, and AI-powered mushroom identification knowledge.',
    url: 'https://mushroomidentifiers.com/blog',
    images: [{ url: 'https://mushroomidentifiers.com/mushroom-fungi-identifier.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mushroom Identification Blog – Guides & Safety Tips',
    description: 'Field guides, safety tips and regional foraging insights.',
  },
}

// Fetch admin-published posts at request time so the count is correct on first paint
async function getDbPosts() {
  try {
    const supabase = createClient()

    const { data: posts, error } = await supabase
      .from('blog_posts')
      .select('id, title, slug, excerpt, featured_image, category, risk_level, region, is_premium, views, read_time, status, created_at, published_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[blog] Supabase error:', error.message)
      return []
    }

    // Drop policy / meta posts (e.g. Safety Disclaimer, Editorial Policy)
    // from the listing. Their direct URLs still work — they just don't
    // mix in alongside editorial articles here.
    return (posts ?? [])
      .filter(p => !BLOG_HIDDEN_SLUGS.has(p.slug))
      .map(p => {
      // excerpt is backfilled on every post (no need to pull full `content`
      // just to derive it — that was a major source of database egress).
      const excerpt = p.excerpt || ''
      return {
      id: p.id + 1000,
      title: autoMonth(p.title),
      excerpt,
      category: p.category || 'Guide',
      riskLevel: p.risk_level || 'General',
      region: p.region || 'Worldwide',
      date: p.published_at
        ? new Date(p.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : 'Draft',
      readTime: p.read_time ? `${p.read_time} min` : '5 min',
      slug: p.slug,
      image: p.featured_image || '',
      views: p.views || 0,
      is_premium: p.is_premium || false,
    }})
  } catch {
    return []
  }
}

export default async function BlogPage() {
  const dbPosts = await getDbPosts()
  return <BlogPageClient dbPosts={dbPosts} />
}
