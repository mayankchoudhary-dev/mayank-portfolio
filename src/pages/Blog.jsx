
import { useState } from 'react'

import {
  BookOpen,
  Search,
  Clock,
  ArrowUpRight,
  Database,
  Code2,
  ChartColumn,
  GraduationCap,
} from 'lucide-react'

import {
  blogCategories,
  blogPosts,
  upcomingTopics,
} from '../data/blog'

import {
  PageHeader,
  Panel,
  PageCTA,
} from '../components/ProfessionalUI'

const categoryIcons = {
  'Data Analytics': ChartColumn,
  Python: Code2,
  SQL: Database,
  'Power BI': ChartColumn,
  'Data Engineering': Database,
  'Business Intelligence': ChartColumn,
  'Career & Learning': GraduationCap,
}

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const matchesFilters = (item) => {
    const matchesCategory =
      category === 'All' || item.category === category

    const query = search.trim().toLowerCase()

    const searchableText = [
      item.title,
      item.description,
      item.category,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return (
      matchesCategory &&
      searchableText.includes(query)
    )
  }

  const filteredPosts = blogPosts.filter(matchesFilters)

  const filteredTopics = upcomingTopics.filter(matchesFilters)

  const resetFilters = () => {
    setCategory('All')
    setSearch('')
  }

  return (
    <>
      <PageHeader
        eyebrow="Knowledge & Insights"
        title="My"
        accent="Blog"
        description="Exploring data analytics, Python, SQL, business intelligence and practical data engineering concepts."
      />

      <section className="section-padding">
        <div className="site-container">

          {/* Search and Filters */}

          <div className="mb-12">

            <div className="relative mx-auto mb-8 max-w-xl">

              <Search
                size={20}
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                type="search"
                aria-label="Search blog articles"
                placeholder="Search articles and topics..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-12 pr-4 outline-none transition-colors focus:border-brand-orange"
              />

            </div>

            <div className="flex flex-wrap justify-center gap-3">

              {blogCategories.map((item) => (

                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                    category === item
                      ? 'border-brand-orange bg-brand-orange text-[#111827]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-brand-orange'
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

          {/* Published Articles */}

          <div className="mb-8">

            <h2 className="section-title">
              Published Articles
            </h2>

            <p
              className="mt-3 text-[var(--text-secondary)]"
              aria-live="polite"
            >
              {filteredPosts.length} published articles
            </p>

          </div>

          {filteredPosts.length > 0 ? (

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredPosts.map((post) => (

                <Panel key={post.id || post.slug}>

                  <BookOpen
                    size={32}
                    className="mb-5 text-brand-orange"
                    aria-hidden="true"
                  />

                  <span className="text-sm font-semibold text-brand-orange">
                    {post.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold">
                    {post.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                    {post.description}
                  </p>

                  {post.url && (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange"
                    >
                      Read Article
                      <ArrowUpRight size={18} />
                    </a>
                  )}

                </Panel>

              ))}

            </div>

          ) : (

            <Panel className="py-14 text-center">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">

                <BookOpen size={38} aria-hidden="true" />

              </div>

              <h3 className="text-2xl font-bold">

                {blogPosts.length === 0
                  ? 'Articles Coming Soon'
                  : 'No Matching Articles'}

              </h3>

              <p className="mx-auto mt-4 max-w-lg leading-relaxed text-[var(--text-secondary)]">

                {blogPosts.length === 0
                  ? 'This space will feature technical articles, practical tutorials and insights from my data analytics journey.'
                  : 'Try a different search term or category.'}

              </p>

            </Panel>

          )}

          {/* Upcoming Topics */}

          <div className="mt-20">

            <div className="mb-8">

              <h2 className="section-title">
                Upcoming Topics
              </h2>

              <p className="mt-3 text-[var(--text-secondary)]">
                Explore planned topics for future articles.
              </p>

            </div>

            {filteredTopics.length > 0 ? (

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {filteredTopics.map((topic) => {

                  const Icon =
                    categoryIcons[topic.category] ||
                    BookOpen

                  return (

                    <Panel
                      key={topic.id}
                      className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange"
                    >

                      <div className="relative mb-6 flex h-40 items-center justify-center overflow-hidden rounded-xl bg-[var(--surface-secondary)]">

                        <div
                          aria-hidden="true"
                          className="absolute h-32 w-32 rounded-full bg-brand-orange/15 blur-3xl"
                        />

                        <Icon
                          size={54}
                          aria-hidden="true"
                          className="relative text-brand-orange"
                        />

                      </div>

                      <span className="text-sm font-semibold text-brand-orange">
                        {topic.category}
                      </span>

                      <h3 className="mt-3 text-xl font-bold leading-snug">
                        {topic.title}
                      </h3>

                      <p className="mb-6 mt-4 leading-relaxed text-[var(--text-secondary)]">
                        {topic.description}
                      </p>

                      <div className="mt-auto flex items-center gap-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--text-muted)]">

                        <Clock size={16} aria-hidden="true" />

                        Coming Soon

                      </div>

                    </Panel>

                  )
                })}

              </div>

            ) : (

              <Panel className="text-center">

                <Search
                  size={36}
                  className="mx-auto mb-4 text-brand-orange"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-bold">
                  No Matching Topics
                </h3>

                <p className="mt-3 text-[var(--text-secondary)]">
                  Try another keyword or reset the filters.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-xl bg-brand-orange px-5 py-3 font-semibold text-[#111827]"
                >
                  Reset Filters
                </button>

              </Panel>

            )}

          </div>

          {/* Projects CTA */}

          <div className="mt-20">

            <PageCTA
              title="Explore My Practical Work"
              description="Discover my data analytics projects, ETL pipelines and practical implementations."
              to="/projects"
              label="View Projects"
            />

          </div>

        </div>
      </section>
    </>
  )
}
