import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'

export default function Home() {
  return (
    <section className="section-padding">
      <div className="site-container">
        <div className="mx-auto max-w-3xl py-12 text-center">
          <p
            className="
              mb-5 font-mono text-sm
              font-medium uppercase tracking-widest
              text-brand-orange
            "
          >
            Hello, I'm {profile.fullName}
          </p>

          <h1
            className="
              gradient-text text-6xl
              font-bold tracking-tight
              md:text-8xl
            "
          >
            {profile.title}.
          </h1>

          <h2 className="mt-6 text-2xl font-semibold md:text-3xl">
            {profile.tagline}
          </h2>

          <p
            className="
              mx-auto mt-6 max-w-2xl
              text-lg leading-relaxed
              text-[var(--text-secondary)]
            "
          >
            {profile.introduction}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/projects"
              className="
                inline-flex items-center gap-2
                rounded-xl px-7 py-4
                font-semibold text-white
                transition-opacity hover:opacity-90
              "
              style={{
                background: 'var(--brand-gradient)',
              }}
            >
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link
              to="/resume"
              className="
                rounded-xl border border-[var(--border)]
                bg-[var(--surface)] px-7 py-4
                font-semibold
                hover:border-brand-orange
              "
            >
              View Resume
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
