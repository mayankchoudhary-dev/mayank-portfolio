import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Database,
  ChartColumn,
  Workflow,
  Code2,
  ArrowRight,
  RotateCw,
} from 'lucide-react'

export default function ProjectFlipCard({ project }) {
  const [flipped, setFlipped] = useState(false)
  const [hovered, setHovered] = useState(false)

  const showBack = flipped || hovered

  const Icon =
    project.category === 'Data Engineering'
      ? Database
      : project.category === 'Business Intelligence'
        ? ChartColumn
        : Workflow

  return (
    <article
      className="project-flip-card"
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') {
          setHovered(true)
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setFlipped(false)
          setHovered(false)
        }
      }}
    >

      <div className={`project-flip-inner ${showBack ? 'is-flipped' : ''}`}>

        <div
          className="project-flip-front"
          aria-hidden={showBack}
          inert={showBack}
        >

          <div className="project-thumbnail">

            {project.image ? (

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />

            ) : (

              <Icon
                size={68}
                strokeWidth={1.4}
                className="text-brand-orange"
              />

            )}

          </div>

          <div className="flex flex-1 flex-col p-6">

            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-brand-orange">
              {project.category}
            </p>

            <h3 className="text-xl font-bold leading-snug">
              {project.title}
            </h3>

            <div className="mt-5 flex flex-wrap gap-2">

              {project.technologies.slice(0, 4).map(technology => (

                <span
                  key={technology}
                  className="rounded-full bg-[var(--surface-secondary)] px-3 py-1.5 text-xs"
                >
                  {technology}
                </span>

              ))}

              {project.technologies.length > 4 && (
                <span className="rounded-full bg-[var(--surface-secondary)] px-3 py-1.5 text-xs">
                  +{project.technologies.length - 4}
                </span>
              )}

            </div>

            <div className="mt-auto pt-6 text-right text-xs text-[var(--text-muted)]">
              Hover or tap to explore
            </div>

          </div>

        </div>

        <div
          className="project-flip-back"
          aria-hidden={!showBack}
          inert={!showBack}
        >

          <Icon size={30} />

          <h3 className="mt-4 text-xl font-bold">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed">
            {project.description}
          </p>

          {project.features?.length > 0 && (

            <div className="mt-5">

              <p className="mb-3 text-xs font-bold uppercase tracking-wider">
                Key Features
              </p>

              <ul className="space-y-2">

                {project.features.slice(0, 3).map((feature, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                    {feature}
                  </li>

                ))}

              </ul>

            </div>

          )}

          <div className="mt-auto flex flex-wrap gap-3 pt-6">

            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2.5 text-xs font-semibold text-[#111827] hover:bg-white"
              >
                <Code2 size={16} />
                Code
              </a>

            )}

            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#111827] project-details-button px-4 py-2.5 text-xs font-semibold text-white"
            >
              View Details
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

      </div>

      <button
        type="button"
        aria-pressed={showBack}
        aria-label={`Flip card for ${project.title}`}
        onClick={() => {
          setFlipped(!showBack)
          setHovered(false)
        }}
        className="project-flip-button"
      >
        <RotateCw size={15} />
        {showBack ? 'Show Front' : 'Show Features'}
      </button>

    </article>
  )
}
