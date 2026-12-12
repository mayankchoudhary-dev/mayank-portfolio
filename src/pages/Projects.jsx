import { useState } from 'react'
import { Search, Database } from 'lucide-react'

import {
  projects,
  projectCategories,
} from '../data/projects'

import {
  PageHeader,
  PageCTA,
} from '../components/ProfessionalUI'

import ProjectFlipCard from '../components/projects/ProjectFlipCard'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const query = search.trim().toLowerCase()

  const filteredProjects = projects.filter(project => {

    const matchesCategory =
      category === 'All' || project.category === category

    const searchableText = [
      project.title,
      project.description,
      project.category,
      ...project.technologies,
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
        eyebrow="Portfolio & Practical Work"
        title="Featured"
        accent="Projects"
        description="Explore my work across data analytics, business intelligence, databases and data engineering."
      />

      <section className="section-padding">

        <div className="site-container">

          <div className="relative mx-auto mb-8 max-w-xl">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />

            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-12 pr-5 outline-none focus:border-brand-orange"
            />

          </div>

          <div className="mb-10 flex flex-wrap justify-center gap-3">

            {projectCategories.map(item => (

              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                style={
                  category === item
                    ? { background: 'var(--brand-gradient)' }
                    : undefined
                }
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  category === item
                    ? 'border-transparent text-[#111827] shadow-md'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-brand-orange'
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          <p
            aria-live="polite"
            className="mb-7 text-center text-sm text-[var(--text-muted)]"
          >
            Showing {filteredProjects.length} of {projects.length} projects
          </p>

          {filteredProjects.length > 0 ? (

            <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

              {filteredProjects.map(project => (

                <ProjectFlipCard
                  key={project.id}
                  project={project}
                />

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-14 text-center">

              <Database
                size={45}
                className="mx-auto mb-5 text-brand-orange"
              />

              <h3 className="text-xl font-bold">
                No Projects Found
              </h3>

              <p className="mt-3 text-[var(--text-muted)]">
                Try another search or category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-xl border border-[var(--border)] px-6 py-3 font-semibold hover:border-brand-orange"
              >
                Reset Filters
              </button>

            </div>

          )}

          <div className="mx-auto mt-20 max-w-5xl">

            <PageCTA
              title="Have a Data Analytics Opportunity?"
              description="Let's connect and discuss meaningful projects, professional opportunities and collaborations."
              to="/contact"
              label="Get In Touch"
            />

          </div>

        </div>

      </section>

    </>
  )
}
