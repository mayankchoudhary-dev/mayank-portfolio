import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Database,
} from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-20">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl text-center">

        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-brand-orange/20 bg-brand-orange/10 text-brand-orange">
          <Database size={38} />
        </div>

        <p className="font-mono text-sm font-semibold tracking-widest text-brand-orange">
          ERROR / DATA NOT FOUND
        </p>

        <div className="gradient-text mt-5 text-[100px] font-bold leading-none sm:text-[160px]">
          404
        </div>

        <h1 className="mt-7 text-3xl font-bold sm:text-5xl">
          This Data Point Is Missing.
        </h1>

        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for could not be
          found in this dataset. Return to the homepage
          or explore my professional projects.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold text-white"
            style={{ background: 'var(--brand-gradient)' }}
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4 font-semibold"
          >
            Explore Projects
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  )
}
