import { useState } from 'react'
import { Search, BookOpen, X } from 'lucide-react'

import {
  books,
  bookCategories,
} from '../data/books'

import {
  PageHeader,
  PageCTA,
} from '../components/ProfessionalUI'

import BookCard from '../components/books/BookCard'
import ReadingStats from '../components/books/ReadingStats'

export default function Books() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const query = search.trim().toLowerCase()

  const filteredBooks = books.filter(book => {
    const matchesCategory =
      category === 'All' || book.category === category

    const searchableText = [
      book.title,
      book.author,
      book.category,
      book.description,
    ].join(' ').toLowerCase()

    return matchesCategory && searchableText.includes(query)
  })

  function resetFilters() {
    setCategory('All')
    setSearch('')
  }

  return (
    <>

      <PageHeader
        eyebrow="Curiosity · Knowledge · Growth"
        title="The Knowledge"
        accent="Shelf"
        description="A personal reading collection exploring ideas, human behavior, communication, entrepreneurship and continuous growth."
      />

      <section className="section-padding">

        <div className="site-container">

          <ReadingStats />

          <div className="mt-16">

            <div className="mb-8">

              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-brand-orange">
                My Reading Journey
              </p>

              <h2 className="text-3xl font-bold">
                The Reading Collection
              </h2>

              <p className="mt-3 text-[var(--text-secondary)]">
                Explore the books I have read across different subjects.
              </p>

            </div>

            <div className="relative mb-7 max-w-xl">

              <Search
                size={20}
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search books, authors or topics..."
                aria-label="Search reading collection"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-12 pr-12 text-[var(--text-primary)] outline-none transition-colors focus:border-brand-orange"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-brand-orange"
                >
                  <X size={18} />
                </button>
              )}

            </div>

            <div className="mb-8 flex flex-wrap gap-3">

              {bookCategories.map(item => (

                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    category === item
                      ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-brand-orange'
                  }`}
                >

                  {item}

                </button>

              ))}

            </div>

            <p
              className="mb-6 text-sm text-[var(--text-muted)]"
              aria-live="polite"
            >

              Showing {filteredBooks.length} of {books.length} books

            </p>

            {filteredBooks.length > 0 ? (

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {filteredBooks.map((book, index) => (

                  <BookCard
                    key={book.id}
                    book={book}
                    index={index}
                  />

                ))}

              </div>

            ) : (

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">

                <BookOpen
                  size={48}
                  className="mx-auto mb-5 text-brand-orange"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-bold">
                  No Books Found
                </h3>

                <p className="mt-3 text-[var(--text-muted)]">
                  Try a different search or reading category.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-xl border border-[var(--border)] px-5 py-3 font-semibold hover:border-brand-orange"
                >

                  Reset Filters

                </button>

              </div>

            )}

          </div>

          <div className="mt-20">

            <PageCTA
              title="Learning Beyond the Pages"
              description="Discover how I apply analytical thinking, technical skills and problem-solving through practical projects."
              to="/projects"
              label="Explore My Projects"
            />

          </div>

        </div>

      </section>

    </>
  )
}
