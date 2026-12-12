import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { featuredProjects } from '../../data/projects'
import ProjectFlipCard from '../projects/ProjectFlipCard'

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="section-padding bg-[var(--background)]"
    >

      <div className="site-container">

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-brand-orange">
            Practical Work
          </p>

          <h2 className="section-title gradient-text">
            Featured Projects
          </h2>

          <p className="section-description mx-auto mt-5">
            Exploring real-world problems through data analytics,
            business intelligence and data engineering.
          </p>

        </div>

        <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {featuredProjects.map(project => (

            <ProjectFlipCard
              key={project.id}
              project={project}
            />

          ))}

        </div>

        <div className="mt-14 text-center">

          <Link
            to="/projects"
            className="inline-flex items-center gap-3 rounded-xl px-7 py-4 font-semibold text-[#111827] transition-transform hover:-translate-y-1"
            style={{ background: 'var(--brand-gradient)' }}
          >
            Explore All Projects
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  )
}
