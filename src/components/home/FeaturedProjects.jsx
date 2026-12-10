import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Database,
  ArrowRight,
  ArrowUpRight,
  Code2,
} from 'lucide-react'

import { featuredProjects } from '../../data/projects'

export default function FeaturedProjects() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="section-padding border-y border-[var(--border)] bg-[var(--surface)]"
      aria-labelledby="projects-heading"
    >
      <div className="site-container">

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Selected Work
          </p>

          <h2 id="projects-heading" className="section-title">
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </h2>

          <p className="section-description mx-auto mt-5">
            Explore my practical work in data analytics,
            data engineering, database management,
            and business intelligence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="
                group flex flex-col overflow-hidden
                rounded-2xl border border-[var(--border)]
                bg-[var(--background)]
                transition-colors hover:border-brand-orange
              "
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >

              {/* Project visual */}

              <div className="
                relative flex h-48 items-center
                justify-center overflow-hidden
                border-b border-[var(--border)]
                bg-brand-orange/5
              ">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          'radial-gradient(var(--text-muted) 0.7px, transparent 0.7px)',
                        backgroundSize: '18px 18px',
                      }}
                    />

                    <Database
                      size={72}
                      strokeWidth={1}
                      className="relative text-brand-orange"
                      aria-hidden="true"
                    />
                  </>
                )}

                <span className="
                  absolute left-4 top-4 rounded-lg
                  border border-[var(--border)]
                  bg-[var(--surface)] px-3 py-1.5
                  font-mono text-xs
                ">
                  Project {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Project information */}

              <div className="flex flex-1 flex-col p-6">

                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-brand-orange">
                  {project.category}
                </p>

                <h3 className="mb-3 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="
                  mb-5 text-sm leading-relaxed
                  text-[var(--text-secondary)]
                ">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        rounded-md border border-[var(--border)]
                        bg-[var(--surface)] px-2.5 py-1.5
                        font-mono text-xs
                        text-[var(--text-secondary)]
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="
                  mt-auto flex flex-wrap items-center
                  justify-between gap-3
                  border-t border-[var(--border)] pt-5
                ">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="
                      inline-flex items-center gap-2
                      text-sm font-semibold
                      hover:text-brand-orange
                    "
                  >
                    View Details
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center gap-1
                        text-sm text-[var(--text-secondary)]
                        hover:text-brand-orange
                      "
                    >
                      <Code2 size={16} aria-hidden="true" />
                      GitHub
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}

        </div>

        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="
              inline-flex items-center gap-2
              rounded-xl px-6 py-3 font-semibold
            "
            style={{
              background: 'var(--brand-gradient)',
              color: '#111827',
            }}
          >
            Explore All Projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  )
}