import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ExperienceTimeline from '../experience/ExperienceTimeline'

export default function ExperiencePreview() {
  return (
    <section
      id="experience"
      className="section-padding bg-[var(--background)]"
    >

      <div className="site-container">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-brand-orange">
            Career Journey
          </p>

          <h2 className="section-title gradient-text">
            Professional Experience
          </h2>

          <p className="section-description mx-auto mt-5">
            My professional journey in data analytics,
            business intelligence and data-driven
            problem-solving.
          </p>

        </div>

        <ExperienceTimeline compact />

        <div className="mt-14 text-center">

          <Link
            to="/experience"
            className="inline-flex items-center gap-3 rounded-xl px-7 py-4 font-semibold text-[#111827] transition-transform hover:-translate-y-1"
            style={{ background: 'var(--brand-gradient)' }}
          >
            Explore My Experience
            <ArrowRight size={19} />
          </Link>

        </div>

      </div>

    </section>
  )
}
