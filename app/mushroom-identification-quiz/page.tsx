import type { Metadata } from 'next'
import Link from 'next/link'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import BlogSidebar from '@/components/blog/BlogSidebar'
import AuthorBlock from '@/components/blog/AuthorBlock'
import ViewTracker from '@/components/blog/ViewTracker'
import QuizClient from './QuizClient'

export const metadata: Metadata = {
  title: 'Mushroom Identification Quiz — 50 Expert Questions',
  description:
    'Take our free mushroom identification quiz with 50 expert questions. Test your knowledge of toxic vs edible species and look-alike dangers. 30-second timer!',
}

export default function MushroomQuizPage() {
  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-10 items-start">
          <article className="min-w-0 flex-1 max-w-4xl">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs mb-8 flex-wrap" style={{ color: 'var(--text-faint)' }}>
              <Link href="/" className="hover:underline" style={{ color: 'var(--accent)' }}>Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:underline" style={{ color: 'var(--accent)' }}>Blog</Link>
              <span>/</span>
              <span>Mushroom Identification Quiz</span>
            </nav>

            {/* Category badges + Title */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>
                  Interactive Quiz
                </span>
                {/* Free for everyone — premium badge removed so the quiz
                    reads as open-access (matches the un-gated content below). */}
              </div>
              <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                Mushroom Identification Quiz — 50 Expert Questions
              </h1>
              <AuthorBlock updatedAt="Apr 4, 2026" slug="/mushroom-identification-quiz" />
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Test your knowledge of mushroom identification with 50 expert-curated questions covering toxic species like <a href="/death-cap-mushroom-identification" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>Amanita phalloides (Death Cap)</a>, edible mushrooms like <a href="/boletus-edulis" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>Boletus edulis</a>, look-alike dangers covered in our <a href="/death-cap-vs-destroying-angel" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>Death Cap vs Destroying Angel</a> guide, and fungal anatomy. Each question has a 30-second timer. We recommend you <a href="/mushroom-parts-explained" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>study mushroom anatomy first</a> and browse a trusted <a href="/mushroom-identifier-book" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>mushroom identification field guide</a> before attempting this quiz. How well do you know your fungi?
              </p>
            </div>

            {/* Free quiz content — premium gate removed so everyone can play. */}
            <QuizClient />

          </article>
          <BlogSidebar />
        </div>
      </div>
    </div>
  )
}
