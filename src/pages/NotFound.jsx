import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="site-container py-16 text-center">
        <p
          className="
            gradient-text font-display
            text-8xl font-bold md:text-9xl
          "
        >
          404
        </p>

        <h1 className="mt-6 text-3xl font-bold">
          Page Not Found
        </h1>

        <p className="mt-4 text-[var(--text-secondary)]">
          The page you are looking for does not exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="
            mt-8 inline-flex items-center gap-2
            rounded-xl px-6 py-3
            font-semibold text-white
          "
          style={{
            background: 'var(--brand-gradient)',
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
