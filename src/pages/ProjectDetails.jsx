import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Database } from 'lucide-react'
import { getProjectBySlug, projects } from '../data/projects'
import { PageHeader, Panel, Tags } from '../components/ProfessionalUI'
import NotFound from './NotFound'

function DetailList({ title, items = [] }) {
  if (!items.length) return null

  return (
    <Panel>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <ul className="space-y-4">
        {items.map(item => (
          <li key={item} className="flex items-start gap-3 text-[var(--text-secondary)]">
            <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-brand-orange" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <NotFound />

  const related = projects.filter(item => item.id !== project.id).slice(0, 3)

  return (
    <>
      <PageHeader eyebrow={project.category} title={project.title} accent=""
        description={project.description}
      />

      <section className="section-padding">
        <div className="site-container">
          <Link to="/projects" className="mb-8 inline-flex items-center gap-2 font-semibold text-brand-orange">
            <ArrowLeft size={18} /> Back to Projects
          </Link>

          <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              <Panel>
                <Database size={36} className="mb-5 text-brand-orange" />
                <h2 className="mb-5 text-2xl font-bold">Project Overview</h2>
                <p className="leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

                {project.businessProblem && (
                  <>
                    <h3 className="mb-4 mt-8 text-xl font-bold">Business Problem</h3>
                    <p className="leading-relaxed text-[var(--text-secondary)]">{project.businessProblem}</p>
                  </>
                )}
              </Panel>

              <DetailList title="Project Objectives" items={project.objectives} />
              <DetailList title="Key Features" items={project.features} />

              {project.workflow.length > 0 && (
                <Panel>
                  <h2 className="mb-8 text-2xl font-bold">Project Workflow</h2>
                  <div className="mx-auto max-w-md">
                    {project.workflow.map((step, index) => (
                      <div key={step}>
                        <div className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 font-mono font-bold text-brand-orange">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-semibold">{step}</span>
                        </div>
                        {index < project.workflow.length - 1 && (
                          <div aria-hidden="true" className="mx-auto h-6 w-px bg-brand-orange" />
                        )}
                      </div>
                    ))}
                  </div>
                </Panel>
              )}

              <DetailList title="Results & Outcomes" items={project.results} />

              {project.screenshots.length > 0 && (
                <Panel>
                  <h2 className="mb-6 text-2xl font-bold">Project Screenshots</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.screenshots.map((image, index) => (
                      <img key={image} src={image} alt={project.title + ' screenshot ' + (index + 1)}
                        loading="lazy" className="w-full rounded-xl" />
                    ))}
                  </div>
                </Panel>
              )}
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <Panel>
                <h2 className="mb-5 text-xl font-bold">Project Information</h2>
                <p className="text-sm text-[var(--text-muted)]">Category</p>
                <p className="mb-6 mt-2 font-semibold">{project.category}</p>

                {project.technologies.length > 0 && (
                  <>
                    <h3 className="mb-4 font-bold">Technology Stack</h3>
                    <Tags items={project.technologies} />
                  </>
                )}

                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 font-semibold hover:border-brand-orange">
                    View Source Code <ArrowUpRight size={18} />
                  </a>
                )}

                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold"
                    style={{ background: 'var(--brand-gradient)', color: '#111827' }}>
                    {project.slug === 'fhotic-website-analytics' ? 'Visit Company Website' : 'Visit Project Website'}
                    <ArrowUpRight size={18} />
                  </a>
                )}
              </Panel>
            </aside>
          </div>

          <h2 className="mb-8 mt-20 text-3xl font-bold">Explore More Projects</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {related.map(item => (
              <Panel key={item.id}>
                <p className="mb-3 text-xs text-brand-orange">{item.category}</p>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <Link to={'/projects/' + item.slug}
                  className="mt-5 inline-flex items-center gap-2 text-brand-orange">
                  View Project <ArrowRight size={16} />
                </Link>
              </Panel>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
