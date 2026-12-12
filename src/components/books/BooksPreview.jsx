import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'

import { featuredBooks } from '../../data/books'
import BookCard from './BookCard'
import ReadingStats from './ReadingStats'

export default function BooksPreview() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="knowledge-shelf"
      className="section-padding border-y border-[var(--border)] bg-[var(--background)]"
    >

      <div className="site-container">

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 px-4 py-2 text-xs font-semibold text-brand-orange">

            <BookOpen size={16} aria-hidden="true" />

            Curiosity · Knowledge · Growth

          </div>

          <h2 className="section-title">
            The Knowledge{' '}
            <span className="gradient-text">Shelf</span>
          </h2>

          <p className="section-description mx-auto mt-5">

            Ideas that shape my thinking, broaden my
            perspective and inspire continuous growth.

          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">

            Beyond data and technology, my reading collection
            explores entrepreneurship, psychology, communication,
            strategy and personal development.

          </p>

        </motion.div>

        <ReadingStats />

        <div className="mb-6 mt-14 flex flex-wrap items-center justify-between gap-4">

          <div>

            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-brand-orange">
              Selected Reads
            </p>

            <h3 className="text-2xl font-bold">
              Featured Books
            </h3>

          </div>

          <Link
            to="/books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:underline"
          >

            View Full Collection

            <ArrowRight size={17} aria-hidden="true" />

          </Link>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {featuredBooks.map((book, index) => (
            <BookCard
              key={book.id}
              book={book}
              index={index}
            />
          ))}

        </div>

        <div className="mt-12 text-center">

          <Link
            to="/books"
            className="inline-flex items-center justify-center gap-3 rounded-xl px-7 py-4 font-semibold text-[#111827] transition-transform hover:-translate-y-1"
            style={{ background: 'var(--brand-gradient)' }}
          >

            Explore My Reading Collection

            <ArrowRight size={19} aria-hidden="true" />

          </Link>

        </div>

      </div>

    </section>
  )
}
