import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Database, ArrowRight, ArrowUpRight, Search } from 'lucide-react'
import { projects, projectCategories } from '../data/projects'
import { PageHeader, Panel, Tags } from '../components/ProfessionalUI'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = projects.filter(project => {
    const matchesCategory = category === 'All' || project.category === category
    const searchable = [project.title, project.description, ...project.technologies].join(' ').toLowerCase()
    return matchesCategory && searchable.includes(search.trim().toLowerCase())
  })

  return (
    <>
      <PageHeader eyebrow="Selected work" title="My" accent="Projects"
        description="Practical projects in data analytics, data engineering, ETL pipelines and business intelligence."
      />

      <section className="section-padding">
        <div className="site-container">

          <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              {projectCategories.map(item => (
                <button key={item} type="button" onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={'rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ' +
                    (category === item
                      ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                      : 'border-[var(--border)] bg-[var(--surface)]')}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative w-full max-w-sm">
              <Search size={18} className="absolute left-4 top-4 text-[var(--text-muted)]" />
              <input type="search" value={search} onChange={event => setSearch(event.target.value)}
                placeholder="Search projects..."
                aria-label="Search portfolio projects"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3.5 pl-11 pr-4"
              />
            </div>
          </div>

          <p className="mb-6 text-sm text-[var(--text-muted)]" aria-live="polite">
            Showing {filtered.length} of {projects.length} projects
          </p>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(project => (
              <article key={project.id} className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-brand-orange">
                <Link to={'/projects/' + project.slug} aria-label={'View ' + project.title}>
                  {project.image ? (
                    <img src={project.image} alt={project.title} loading="lazy" className="aspect-video w-full object-cover" />
                  ) : (
                    <div className="relative flex aspect-video items-center justify-center bg-[var(--surface-secondary)]">
                      <div aria-hidden="true" className="absolute inset-0 opacity-20"
                        style={{ backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                      <Database size={60} className="relative text-brand-orange" aria-hidden="true" />
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-orange">{project.category}</p>
                  <h2 className="text-xl font-bold">
                    <Link to={'/projects/' + project.slug}>{project.title}</Link>
                  </h2>
                  <p className="my-5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
                  <Tags items={project.technologies} />

                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-5">
                    <Link to={'/projects/' + project.slug} className="inline-flex items-center gap-2 font-semibold text-brand-orange">
                      View Details <ArrowRight size={17} />
                    </Link>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm">
                        GitHub <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <Panel className="text-center">
              <h2 className="text-xl font-bold">No matching projects</h2>
              <button onClick={() => { setCategory('All'); setSearch('') }}
                className="mt-4 text-brand-orange">Reset filters</button>
            </Panel>
          )}
        </div>
      </section>
    </>
  )
}
